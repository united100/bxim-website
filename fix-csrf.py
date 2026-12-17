"""
One-time script: creates/updates CloudFront Function that forwards the viewer
Host header as x-forwarded-host, then associates it with the distribution as
a viewer-request trigger so Lambda receives the correct host for CSRF checks.
"""
import boto3, json, time

DIST_ID   = "E1CUY5BY8AQUOU"
FN_NAME   = "bxim-forward-host"
REGION    = "us-east-1"

CF_FN_CODE = """
function handler(event) {
    var request = event.request;
    request.headers['x-forwarded-host'] = { value: request.headers['host'].value };
    return request;
}
""".strip()

cf = boto3.client("cloudfront", region_name=REGION)

# ── 1. Create or update the CloudFront Function ───────────────────────────────
existing_etag = None
try:
    resp = cf.describe_function(Name=FN_NAME)
    existing_etag = resp["ETag"]
    print(f"Updating existing function (ETag: {existing_etag})")
    cf.update_function(
        Name=FN_NAME,
        IfMatch=existing_etag,
        FunctionConfig={"Comment": "Forward Host as x-forwarded-host for CSRF fix", "Runtime": "cloudfront-js-2.0"},
        FunctionCode=CF_FN_CODE.encode(),
    )
except cf.exceptions.NoSuchFunctionExists:
    print("Creating new CloudFront Function")
    cf.create_function(
        Name=FN_NAME,
        FunctionConfig={"Comment": "Forward Host as x-forwarded-host for CSRF fix", "Runtime": "cloudfront-js-2.0"},
        FunctionCode=CF_FN_CODE.encode(),
    )

# ── 2. Publish the function ───────────────────────────────────────────────────
desc = cf.describe_function(Name=FN_NAME)
etag = desc["ETag"]
pub  = cf.publish_function(Name=FN_NAME, IfMatch=etag)
fn_arn = pub["FunctionSummary"]["FunctionMetadata"]["FunctionARN"]
print(f"Published: {fn_arn}")

# ── 3. Get current distribution config ───────────────────────────────────────
dist_resp = cf.get_distribution_config(Id=DIST_ID)
config    = dist_resp["DistributionConfig"]
etag      = dist_resp["ETag"]

# ── 4. Associate function with DefaultCacheBehavior viewer-request ────────────
dcb = config["DefaultCacheBehavior"]
fns = dcb.get("FunctionAssociations", {})
items = fns.get("Items", [])

# Remove any existing viewer-request association for this function
items = [i for i in items if not (
    i["EventType"] == "viewer-request" and FN_NAME in i.get("FunctionARN", "")
)]

items.append({"FunctionARN": fn_arn, "EventType": "viewer-request"})
dcb["FunctionAssociations"] = {"Quantity": len(items), "Items": items}
config["DefaultCacheBehavior"] = dcb

cf.update_distribution(DistributionConfig=config, Id=DIST_ID, IfMatch=etag)
print("Distribution updated — CloudFront is propagating (may take ~60 s)")
