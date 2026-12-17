#!/usr/bin/env python3
"""
One-time setup: create the AWS IAM OIDC provider + scoped deploy role for
GitHub Actions, so the CI/CD workflow can assume the role without storing
any AWS access keys in GitHub secrets.

Run once (with admin credentials), then add the printed values as GitHub secrets.

Usage:
  python setup-github-deploy.py
  # or, if you need to specify a profile:
  AWS_PROFILE=admin python setup-github-deploy.py
"""
import sys, json, time
import boto3
from botocore.exceptions import ClientError

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

# ── Config ─────────────────────────────────────────────────────────────────────
REGION      = "us-east-1"
GITHUB_ORG  = "united100"
GITHUB_REPO = "cyberguard-compass"

# AWS resource names / IDs already provisioned
LAMBDA_FN      = "bxim-website-ssr"
DEPLOY_BUCKET  = "bxim-website-deploy-571937"
STATIC_BUCKET  = "bxim-website-static-571937"
CF_DIST_ID     = "E1CUY5BY8AQUOU"
ROLE_NAME      = "bxim-github-deploy"

OIDC_PROVIDER  = "token.actions.githubusercontent.com"
OIDC_THUMBPRINT = "6938fd4d98bab03faadb97b34396831e3780aea1"  # GitHub's OIDC thumbprint

session    = boto3.Session(region_name=REGION)
iam        = session.client("iam")
sts        = session.client("sts")

def ok(m):   print(f"  [OK]  {m}")
def info(m): print(f"  ...   {m}")
def step(m): print(f"\n=== {m} ===")

account_id = sts.get_caller_identity()["Account"]
oidc_arn   = f"arn:aws:iam::{account_id}:oidc-provider/{OIDC_PROVIDER}"

# ── OIDC provider ──────────────────────────────────────────────────────────────
step("GitHub OIDC provider")
try:
    iam.get_open_id_connect_provider(OpenIDConnectProviderArn=oidc_arn)
    ok(f"Provider already exists: {oidc_arn}")
except ClientError:
    iam.create_open_id_connect_provider(
        Url=f"https://{OIDC_PROVIDER}",
        ClientIDList=["sts.amazonaws.com"],
        ThumbprintList=[OIDC_THUMBPRINT],
    )
    ok(f"OIDC provider created: {oidc_arn}")

# ── IAM role ───────────────────────────────────────────────────────────────────
step("IAM deploy role")

trust_policy = {
    "Version": "2012-10-17",
    "Statement": [{
        "Effect": "Allow",
        "Principal": {"Federated": oidc_arn},
        "Action": "sts:AssumeRoleWithWebIdentity",
        "Condition": {
            "StringEquals": {
                "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
            },
            # Restrict to pushes on the main branch of this repo only
            "StringLike": {
                "token.actions.githubusercontent.com:sub":
                    f"repo:{GITHUB_ORG}/{GITHUB_REPO}:ref:refs/heads/main",
            },
        },
    }],
}

try:
    role_arn = iam.get_role(RoleName=ROLE_NAME)["Role"]["Arn"]
    # Update trust policy in case repo details changed
    iam.update_assume_role_policy(
        RoleName=ROLE_NAME,
        PolicyDocument=json.dumps(trust_policy),
    )
    ok(f"Role exists and trust policy updated: {ROLE_NAME}")
except ClientError:
    role_arn = iam.create_role(
        RoleName=ROLE_NAME,
        AssumeRolePolicyDocument=json.dumps(trust_policy),
        Description="GitHub Actions OIDC deploy role for BXIM website",
        MaxSessionDuration=3600,
    )["Role"]["Arn"]
    ok(f"Role created: {role_arn}")
    time.sleep(10)

# ── Scoped permissions (least privilege) ──────────────────────────────────────
deploy_policy = {
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "LambdaDeploy",
            "Effect": "Allow",
            "Action": [
                "lambda:GetFunction",
                "lambda:GetFunctionConfiguration",
                "lambda:UpdateFunctionCode",
                "lambda:UpdateFunctionConfiguration",
                "lambda:GetAlias",
            ],
            "Resource": f"arn:aws:lambda:{REGION}:{account_id}:function:{LAMBDA_FN}",
        },
        {
            "Sid": "S3DeployBucket",
            "Effect": "Allow",
            "Action": ["s3:PutObject", "s3:GetObject"],
            "Resource": f"arn:aws:s3:::{DEPLOY_BUCKET}/*",
        },
        {
            "Sid": "S3StaticBucket",
            "Effect": "Allow",
            "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject", "s3:ListBucket"],
            "Resource": [
                f"arn:aws:s3:::{STATIC_BUCKET}",
                f"arn:aws:s3:::{STATIC_BUCKET}/*",
            ],
        },
        {
            "Sid": "CloudFrontInvalidate",
            "Effect": "Allow",
            "Action": "cloudfront:CreateInvalidation",
            "Resource": f"arn:aws:cloudfront::{account_id}:distribution/{CF_DIST_ID}",
        },
        {
            "Sid": "LambdaWaiter",
            "Effect": "Allow",
            "Action": "lambda:GetFunctionConfiguration",
            "Resource": f"arn:aws:lambda:{REGION}:{account_id}:function:{LAMBDA_FN}",
        },
    ],
}

iam.put_role_policy(
    RoleName=ROLE_NAME,
    PolicyName="BximGitHubDeploy",
    PolicyDocument=json.dumps(deploy_policy),
)
ok("Scoped deploy policy attached")

# ── Print GitHub secrets ───────────────────────────────────────────────────────
print(f"""
=====================================================
  Setup complete. Add these to your GitHub repo:
  Settings -> Secrets and variables -> Actions -> Secrets
=====================================================

  AWS_DEPLOY_ROLE_ARN          {role_arn}
  VITE_AWS_COGNITO_CLIENT_ID   (from your .env file)

=====================================================
  These are NOT secrets — set as repository Variables:
  Settings -> Secrets and variables -> Actions -> Variables
=====================================================

  (none required — non-sensitive values are hardcoded in deploy.yml)

=====================================================
  Push to main to trigger your first automated deploy.
=====================================================
""")
