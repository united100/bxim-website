#!/usr/bin/env python3
"""
BXIM Website — Initial infrastructure setup (run ONCE).

Creates / verifies all AWS resources:
  Lambda function, API Gateway, S3 buckets, CloudFront distribution, IAM role.

After first run, all subsequent deployments are handled automatically by
GitHub Actions (.github/workflows/deploy.yml) on every push to main.
To set up GitHub Actions, run setup-github-deploy.py once.

Credentials: standard AWS credential chain — no keys in code.
  aws configure          # or
  AWS_PROFILE=myprofile python deploy-aws.py
"""
import os, sys, io, json, time, zipfile, shutil, subprocess, tempfile
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

try:
    import boto3
    from botocore.exceptions import ClientError
except ImportError:
    sys.exit("ERROR: pip install boto3")

# ── Config (non-secret) ────────────────────────────────────────────────────────
project_dir = Path(__file__).parent

# Read non-secret config from env or .env file
def _read_env_file(path):
    result = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                result[k.strip()] = v.strip()
    return result

_env = {**_read_env_file(project_dir / ".env"), **os.environ}

REGION     = _env.get("AWS_REGION", "us-east-1")
TABLE      = _env.get("DYNAMODB_TABLE", "blog_posts")
COGNITO_ID = _env.get("VITE_AWS_COGNITO_CLIENT_ID", "")
APP        = "bxim-website"

# boto3 uses the default credential chain (IAM role / profile / env vars)
session = boto3.Session(region_name=REGION)
lam   = session.client("lambda")
s3    = session.client("s3")
iam   = session.client("iam")
cf    = session.client("cloudfront")
sts   = session.client("sts")
apigw = session.client("apigatewayv2")

def ok(m):   print(f"  [OK]  {m}")
def info(m): print(f"  ...   {m}")
def step(m): print(f"\n=== {m} ===")

# ── Helpers ────────────────────────────────────────────────────────────────────
def npm(args, cwd=None):
    import platform
    return subprocess.run(
        ["npm"] + args,
        cwd=str(cwd or project_dir),
        capture_output=True, text=True,
        shell=(platform.system() == "Windows"),
    )

def rmtree_force(path):
    import platform
    if platform.system() == "Windows":
        subprocess.run(["cmd", "/c", "rd", "/s", "/q", str(path)], capture_output=True)
    else:
        shutil.rmtree(path, ignore_errors=True)

def get_account_id():
    return sts.get_caller_identity()["Account"]

def ensure_bucket(name):
    try:
        s3.head_bucket(Bucket=name)
    except ClientError:
        if REGION == "us-east-1":
            s3.create_bucket(Bucket=name)
        else:
            s3.create_bucket(Bucket=name, CreateBucketConfiguration={"LocationConstraint": REGION})
        ok(f"S3 bucket created: {name}")
    return name

# ── Build ──────────────────────────────────────────────────────────────────────
def build():
    step("Build")
    info("npm run build ...")
    r = npm(["run", "build"])
    if r.returncode != 0:
        print(r.stdout[-3000:])
        print(r.stderr[-2000:])
        sys.exit("BUILD FAILED")
    ok("dist/server/ + dist/client/ ready")

# ── Lambda zip ─────────────────────────────────────────────────────────────────
def make_lambda_zip():
    step("Lambda package")

    tmp_root = Path(tempfile.gettempdir()) / "bxim-deploy"
    tmp_root.mkdir(exist_ok=True)

    deps_dir = tmp_root / "lambda-deps"
    if deps_dir.exists():
        rmtree_force(deps_dir)
    deps_dir.mkdir()
    shutil.copy(project_dir / "package.json", deps_dir / "package.json")
    if (project_dir / "package-lock.json").exists():
        shutil.copy(project_dir / "package-lock.json", deps_dir / "package-lock.json")

    info("Installing production node_modules ...")
    r = npm(["ci", "--omit=dev", "--prefer-offline"], cwd=deps_dir)
    if r.returncode != 0:
        r = npm(["install", "--omit=dev"], cwd=deps_dir)
        if r.returncode != 0:
            sys.exit(f"npm install failed:\n{r.stderr}")
    ok("node_modules installed")

    pkg = tmp_root / "lambda-pkg"
    if pkg.exists():
        rmtree_force(pkg)
    pkg.mkdir()

    shutil.copytree(project_dir / "dist" / "server", pkg, dirs_exist_ok=True)
    shutil.copytree(deps_dir / "node_modules", pkg / "node_modules", dirs_exist_ok=True)
    shutil.copy(project_dir / "lambda.mjs", pkg / "lambda.mjs")
    (pkg / "package.json").write_text('{"type":"module","name":"bxim-lambda"}')

    # Strip files not needed at runtime to stay under Lambda's 262 MB unzipped limit
    SKIP_NM_PKGS = {
        "@cloudflare", "wrangler", "miniflare", "workerd",
        "typescript", "vite", "@vitejs", "prettier", "@babel",
        "esbuild", "@esbuild", "rollup", "@rollup",
        "lightningcss-win32-x64-msvc", "lightningcss-darwin-x64",
        "lightningcss-darwin-arm64", "lightningcss-linux-arm64-gnu",
        "lightningcss-linux-arm-gnueabihf",
    }
    SKIP_FILE_NAMES = {
        "README.md", "readme.md", "CHANGELOG.md", "changelog.md",
        "HISTORY.md", "CONTRIBUTING.md", "LICENSE", "LICENSE.md",
        "LICENSE.txt", "COPYING", ".eslintrc", ".eslintrc.json",
        ".eslintrc.js", ".prettierrc", "jest.config.js",
    }
    nm_dir = pkg / "node_modules"

    def should_skip(f: Path) -> bool:
        name = f.name
        if name.endswith(".d.ts") or name.endswith(".d.ts.map") or name.endswith(".js.map"):
            return True
        if name in SKIP_FILE_NAMES:
            return True
        try:
            top = f.relative_to(nm_dir).parts[0]
            if top in SKIP_NM_PKGS:
                return True
        except ValueError:
            pass
        return False

    zip_path = tmp_root / "lambda-package.zip"
    info("Zipping ...")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for f in pkg.rglob("*"):
            if f.is_file() and not should_skip(f):
                zf.write(f, f.relative_to(pkg))

    mb = zip_path.stat().st_size / 1024 / 1024
    ok(f"lambda-package.zip  ({mb:.1f} MB)")
    return zip_path

# ── IAM role ───────────────────────────────────────────────────────────────────
def ensure_lambda_role(account_id):
    role_name = f"{APP}-lambda-role"
    trust = {
        "Version": "2012-10-17",
        "Statement": [{"Effect": "Allow", "Principal": {"Service": "lambda.amazonaws.com"}, "Action": "sts:AssumeRole"}],
    }
    try:
        arn = iam.get_role(RoleName=role_name)["Role"]["Arn"]
        ok(f"Lambda role: {role_name}")
    except ClientError:
        arn = iam.create_role(RoleName=role_name, AssumeRolePolicyDocument=json.dumps(trust))["Role"]["Arn"]
        ok(f"Lambda role created: {arn}")
        time.sleep(12)

    for policy_arn in ["arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"]:
        try:
            iam.attach_role_policy(RoleName=role_name, PolicyArn=policy_arn)
        except ClientError:
            pass

    dynamo_policy = {
        "Version": "2012-10-17",
        "Statement": [{
            "Effect": "Allow",
            "Action": ["dynamodb:PutItem","dynamodb:GetItem","dynamodb:UpdateItem",
                       "dynamodb:DeleteItem","dynamodb:Scan","dynamodb:Query","dynamodb:DescribeTable"],
            "Resource": [
                f"arn:aws:dynamodb:{REGION}:{account_id}:table/{TABLE}",
                f"arn:aws:dynamodb:{REGION}:{account_id}:table/{TABLE}/index/*",
                f"arn:aws:dynamodb:{REGION}:{account_id}:table/contact_submissions",
                f"arn:aws:dynamodb:{REGION}:{account_id}:table/contact_submissions/index/*",
            ],
        }],
    }
    iam.put_role_policy(RoleName=role_name, PolicyName="BximDynamo", PolicyDocument=json.dumps(dynamo_policy))
    return arn

# ── Lambda function ────────────────────────────────────────────────────────────
def deploy_lambda(role_arn, zip_bucket, zip_key):
    step("Lambda function")
    fn = f"{APP}-ssr"
    # Lambda execution role provides DynamoDB credentials — no keys needed here.
    # AWS_REGION is reserved by Lambda; use DYNAMODB_REGION as a fallback alias.
    env = {
        "DYNAMODB_TABLE":             TABLE,
        "CONTACTS_TABLE":             "contact_submissions",
        "VITE_AWS_REGION":            REGION,
        "VITE_AWS_COGNITO_CLIENT_ID": COGNITO_ID,
        "NODE_ENV":                   "production",
    }

    try:
        lam.get_function(FunctionName=fn)
        lam.update_function_code(FunctionName=fn, S3Bucket=zip_bucket, S3Key=zip_key)
        info("Waiting for code update ...")
        lam.get_waiter("function_updated_v2").wait(FunctionName=fn)
        lam.update_function_configuration(
            FunctionName=fn, Handler="lambda.handler",
            Environment={"Variables": env}, Timeout=30, MemorySize=1024,
        )
        ok(f"Lambda updated: {fn}")
    except ClientError:
        lam.create_function(
            FunctionName=fn, Runtime="nodejs20.x", Role=role_arn,
            Handler="lambda.handler",
            Code={"S3Bucket": zip_bucket, "S3Key": zip_key},
            Timeout=30, MemorySize=1024,
            Environment={"Variables": env},
        )
        info("Waiting for Lambda to be active ...")
        lam.get_waiter("function_active_v2").wait(FunctionName=fn)
        ok(f"Lambda created: {fn}")

    return fn

# ── API Gateway ────────────────────────────────────────────────────────────────
def ensure_api_gateway(fn_name, account_id):
    step("API Gateway")
    api_name = f"{APP}-api"
    fn_arn   = f"arn:aws:lambda:{REGION}:{account_id}:function:{fn_name}"

    apis = apigw.get_apis()["Items"]
    existing = next((a for a in apis if a["Name"] == api_name), None)
    if existing:
        api_id   = existing["ApiId"]
        endpoint = existing["ApiEndpoint"]
        ok(f"API exists: {api_id}")
    else:
        resp     = apigw.create_api(Name=api_name, ProtocolType="HTTP")
        api_id   = resp["ApiId"]
        endpoint = resp["ApiEndpoint"]
        ok(f"API created: {api_id}")

    integs = apigw.get_integrations(ApiId=api_id)["Items"]
    lam_integ = next((i for i in integs if fn_arn in i.get("IntegrationUri", "")), None)
    if lam_integ:
        integ_id = lam_integ["IntegrationId"]
    else:
        integ_id = apigw.create_integration(
            ApiId=api_id, IntegrationType="AWS_PROXY",
            IntegrationUri=fn_arn, PayloadFormatVersion="2.0",
        )["IntegrationId"]
        ok(f"Integration created: {integ_id}")

    routes = apigw.get_routes(ApiId=api_id)["Items"]
    if not any(r["RouteKey"] == "$default" for r in routes):
        apigw.create_route(ApiId=api_id, RouteKey="$default", Target=f"integrations/{integ_id}")
        ok("Default route created")

    stages = apigw.get_stages(ApiId=api_id)["Items"]
    if not any(s["StageName"] == "$default" for s in stages):
        apigw.create_stage(ApiId=api_id, StageName="$default", AutoDeploy=True)
        ok("Stage created")

    # Grant API Gateway permission to invoke the Lambda
    try:
        lam.add_permission(
            FunctionName=fn_name, StatementId="AllowAPIGateway",
            Action="lambda:InvokeFunction", Principal="apigateway.amazonaws.com",
            SourceArn=f"arn:aws:execute-api:{REGION}:{account_id}:{api_id}/*",
        )
        ok("Lambda invoke permission granted to API Gateway")
    except ClientError as e:
        if "ResourceConflictException" in type(e).__name__ or "already exists" in str(e).lower():
            ok("Lambda invoke permission already exists")
        else:
            raise

    api_host = endpoint.replace("https://", "").rstrip("/")
    ok(f"API endpoint: {endpoint}")
    return endpoint, api_host

# ── Static assets ──────────────────────────────────────────────────────────────
def upload_static(bucket):
    step("Static assets -> S3")
    TYPES = {
        ".js": "application/javascript", ".css": "text/css", ".html": "text/html",
        ".json": "application/json", ".txt": "text/plain", ".ico": "image/x-icon",
        ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
        ".woff2": "font/woff2", ".woff": "font/woff", ".webp": "image/webp",
    }
    n = 0
    for f in (project_dir / "dist" / "client").rglob("*"):
        if not f.is_file():
            continue
        key = f.relative_to(project_dir / "dist" / "client").as_posix()
        ct = TYPES.get(f.suffix.lower(), "application/octet-stream")
        is_hashed = key.startswith("assets/") and "-" in f.stem and len(f.stem.split("-")[-1]) >= 6
        cc = "max-age=31536000, immutable" if is_hashed else "max-age=60, must-revalidate"
        s3.upload_file(str(f), bucket, key, ExtraArgs={"ContentType": ct, "CacheControl": cc})
        n += 1
    ok(f"Uploaded {n} files to s3://{bucket}/")

# ── CloudFront ─────────────────────────────────────────────────────────────────
def ensure_cloudfront(api_host, static_bucket, account_id):
    step("CloudFront distribution")
    comment  = f"{APP}-cf"
    oac_name = f"{APP}-oac"

    # OAC for private S3 access
    items = cf.list_origin_access_controls(MaxItems="100")["OriginAccessControlList"].get("Items", [])
    oac_match = next((o for o in items if o["Name"] == oac_name), None)
    if oac_match:
        oac_id = oac_match["Id"]
        ok(f"OAC: {oac_id}")
    else:
        oac_id = cf.create_origin_access_control(OriginAccessControlConfig={
            "Name": oac_name, "Description": "BXIM static assets OAC",
            "OriginAccessControlOriginType": "s3",
            "SigningBehavior": "always", "SigningProtocol": "sigv4",
        })["OriginAccessControl"]["Id"]
        ok(f"OAC created: {oac_id}")

    # Check for existing distribution
    existing = None
    for page in cf.get_paginator("list_distributions").paginate():
        for d in page.get("DistributionList", {}).get("Items", []):
            if d.get("Comment") == comment:
                existing = d
                break

    if existing:
        dist_id = existing["Id"]
        domain  = existing["DomainName"]
        # Update Lambda origin to point to API Gateway if needed
        cfg_resp = cf.get_distribution_config(Id=dist_id)
        etag = cfg_resp["ETag"]
        cfg  = cfg_resp["DistributionConfig"]
        origins = cfg["Origins"]["Items"]
        apigw_origin = next((o for o in origins if "execute-api" in o["DomainName"]), None)
        if apigw_origin and apigw_origin["DomainName"] != api_host:
            apigw_origin["DomainName"] = api_host
            cf.update_distribution(DistributionConfig=cfg, Id=dist_id, IfMatch=etag)
            ok(f"CloudFront origin updated to: {api_host}")
        ok(f"Distribution: https://{domain}")
    else:
        info("Creating CloudFront distribution (first time ~5 min) ...")
        resp = cf.create_distribution(DistributionConfig={
            "CallerReference": str(int(time.time())),
            "Comment": comment,
            "Enabled": True,
            "HttpVersion": "http2and3",
            "Origins": {
                "Quantity": 2,
                "Items": [
                    {
                        "Id": "APIGateway",
                        "DomainName": api_host,
                        "CustomOriginConfig": {
                            "HTTPPort": 80, "HTTPSPort": 443,
                            "OriginProtocolPolicy": "https-only",
                            "OriginSslProtocols": {"Quantity": 1, "Items": ["TLSv1.2"]},
                        },
                    },
                    {
                        "Id": "S3Static",
                        "DomainName": f"{static_bucket}.s3.{REGION}.amazonaws.com",
                        "S3OriginConfig": {"OriginAccessIdentity": ""},
                        "OriginAccessControlId": oac_id,
                    },
                ],
            },
            "DefaultCacheBehavior": {
                "TargetOriginId": "APIGateway",
                "ViewerProtocolPolicy": "redirect-to-https",
                "CachePolicyId": "4135ea2d-6df8-44a3-9df3-4b5a84be39ad",  # CachingDisabled
                "AllowedMethods": {
                    "Quantity": 7,
                    "Items": ["GET","HEAD","OPTIONS","PUT","POST","PATCH","DELETE"],
                    "CachedMethods": {"Quantity": 2, "Items": ["GET","HEAD"]},
                },
                "Compress": True,
            },
            "CacheBehaviors": {
                "Quantity": 1,
                "Items": [{
                    "PathPattern": "/assets/*",
                    "TargetOriginId": "S3Static",
                    "ViewerProtocolPolicy": "redirect-to-https",
                    "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6",  # CachingOptimized
                    "AllowedMethods": {
                        "Quantity": 2, "Items": ["GET","HEAD"],
                        "CachedMethods": {"Quantity": 2, "Items": ["GET","HEAD"]},
                    },
                    "Compress": True,
                }],
            },
            "PriceClass": "PriceClass_All",
        })
        dist_id = resp["Distribution"]["Id"]
        domain  = resp["Distribution"]["DomainName"]
        ok(f"Distribution created: https://{domain}")

        s3.put_bucket_policy(Bucket=static_bucket, Policy=json.dumps({
            "Version": "2012-10-17",
            "Statement": [{
                "Sid": "AllowCloudFront",
                "Effect": "Allow",
                "Principal": {"Service": "cloudfront.amazonaws.com"},
                "Action": "s3:GetObject",
                "Resource": f"arn:aws:s3:::{static_bucket}/*",
                "Condition": {"StringEquals": {
                    "AWS:SourceArn": f"arn:aws:cloudfront::{account_id}:distribution/{dist_id}"
                }},
            }],
        }))
        ok("S3 bucket policy set for CloudFront OAC")

    return f"https://{domain}"

# ── Main ───────────────────────────────────────────────────────────────────────
def main():
    print("\n=== BXIM Website — AWS Serverless Deploy ===\n")

    account_id = get_account_id()
    info(f"Account: {account_id}   Region: {REGION}")

    build()
    zip_path = make_lambda_zip()

    step("IAM")
    role_arn = ensure_lambda_role(account_id)

    step("S3 — Lambda zip")
    zip_bucket = ensure_bucket(f"{APP}-deploy-{account_id[-6:]}")
    info("Uploading zip to S3 ...")
    s3.upload_file(str(zip_path), zip_bucket, "lambda.zip")
    ok(f"Zip uploaded: s3://{zip_bucket}/lambda.zip")

    fn_name = deploy_lambda(role_arn, zip_bucket, "lambda.zip")
    _api_endpoint, api_host = ensure_api_gateway(fn_name, account_id)

    step("S3 — Static assets")
    static_bucket = ensure_bucket(f"{APP}-static-{account_id[-6:]}")
    s3.put_public_access_block(
        Bucket=static_bucket,
        PublicAccessBlockConfiguration={
            "BlockPublicAcls": True, "IgnorePublicAcls": True,
            "BlockPublicPolicy": True, "RestrictPublicBuckets": True,
        },
    )
    upload_static(static_bucket)

    live_url = ensure_cloudfront(api_host, static_bucket, account_id)
    (project_dir / ".live-url").write_text(live_url)

    print(f"""
=====================================================
  DEPLOYMENT COMPLETE
=====================================================
  Live URL : {live_url}
  Admin    : {live_url}/admin-login

  CloudFront takes 5-15 min to fully propagate.
=====================================================
""")

if __name__ == "__main__":
    main()
