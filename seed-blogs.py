#!/usr/bin/env python3
"""
BXIM Blog — Seed 10 blog posts into DynamoDB.

Uses the standard AWS credential chain (aws configure / AWS_PROFILE / IAM role).
Set region and table via env vars if needed:
  AWS_REGION=us-east-1 DYNAMODB_TABLE=blog_posts python seed-blogs.py
"""

import os
import sys
import uuid
from datetime import datetime, timezone

try:
    import boto3
    from botocore.exceptions import ClientError
except ImportError:
    sys.exit("ERROR: pip install boto3")

REGION = os.environ.get("AWS_REGION", "us-east-1")
TABLE  = os.environ.get("DYNAMODB_TABLE", "blog_posts")

# Uses default AWS credential chain — no keys in code
dynamodb = boto3.resource("dynamodb", region_name=REGION)
table = dynamodb.Table(TABLE)

# ── Blog posts ─────────────────────────────────────────────────────────────────
now = datetime.now(timezone.utc).isoformat()

POSTS = [
    {
        "title": "ISO 27001:2022 — What's New and Why Your Business Must Upgrade Now",
        "slug": "iso-27001-2022-whats-new-upgrade-guide",
        "category": "ISO 27001",
        "excerpt": "The 2022 revision of ISO 27001 brought 11 new controls and a restructured Annex A. Here's what changed, what it means for Indian businesses, and how to plan your transition before the October 2025 deadline.",
        "content": """# ISO 27001:2022 — What's New and Why Your Business Must Upgrade Now

The International Organization for Standardization published the latest revision of ISO/IEC 27001 in October 2022. If your organisation holds a certificate against the 2013 edition, you have until **31 October 2025** to transition — after which the old standard is withdrawn.

This guide breaks down every significant change and gives you a practical roadmap for a smooth upgrade.

---

## Why ISO 27001 Was Revised

The 2013 edition was built for a world of on-premise servers and perimeter-based security. The 2022 revision acknowledges the reality of cloud computing, remote work, software supply chains, and threat intelligence as operational requirements — not optional add-ons.

---

## What Changed in ISO 27001:2022

### Structural Changes (Annex A)

The old Annex A had **114 controls across 14 clauses**. The new Annex A has **93 controls across 4 themes**:

| Theme | Controls |
|-------|----------|
| Organisational | 37 |
| People | 8 |
| Physical | 14 |
| Technological | 34 |

### 11 New Controls You Must Implement

1. **5.7 — Threat Intelligence**: Collect, analyse, and act on information about threats relevant to your organisation.
2. **5.23 — Information Security for Use of Cloud Services**: Policies for acquiring, using, managing, and exiting cloud services.
3. **5.30 — ICT Readiness for Business Continuity**: Ensure ICT is ready to support continuity objectives.
4. **7.4 — Physical Security Monitoring**: Premises must be continuously monitored for unauthorised access.
5. **8.9 — Configuration Management**: Manage configurations of hardware, software, and networks securely.
6. **8.10 — Information Deletion**: Ensure data is securely deleted when no longer required.
7. **8.11 — Data Masking**: Use masking in accordance with access control and data classification policies.
8. **8.12 — Data Leakage Prevention (DLP)**: Detect and prevent unauthorised disclosure of sensitive data.
9. **8.16 — Monitoring Activities**: Networks, systems, and applications must be monitored for anomalous behaviour.
10. **8.23 — Web Filtering**: Control access to external websites to protect against malicious content.
11. **8.28 — Secure Coding**: Apply secure coding principles to software development.

---

## Transition Roadmap

### Phase 1 — Gap Analysis (Month 1–2)
Map your existing 2013 controls to the new 93-control Annex A. Identify which new controls are missing and assess the effort required.

### Phase 2 — Policy and Procedure Updates (Month 2–4)
Update your Information Security Policy, Statement of Applicability (SoA), and risk treatment plan to reflect the new structure.

### Phase 3 — Implementation (Month 3–6)
Roll out missing controls. Particular attention should go to:
- Threat intelligence feeds and processes
- Cloud security policy (if you use AWS, Azure, or GCP)
- DLP tooling and data classification

### Phase 4 — Internal Audit (Month 6–7)
Conduct an internal audit against ISO 27001:2022. Document findings and close non-conformities before inviting your certification body.

### Phase 5 — Transition Audit (Month 7–9)
Your certification body will conduct a transition audit. This is typically combined with a surveillance audit to reduce cost.

---

## Common Mistakes to Avoid

- **Treating controls as tick-boxes**: Each control must be justified in your SoA with an implementation note.
- **Ignoring supply chain risk**: Control 5.19 (Information Security in Supplier Relationships) is heavily scrutinised by auditors.
- **Skipping threat intelligence**: Many Indian organisations skip 5.7 citing cost. Free sources like CERT-In advisories, AlienVault OTX, and MITRE ATT&CK are acceptable starting points.

---

## How BXIM Can Help

BXIM Consultancy offers end-to-end ISO 27001:2022 transition support — from gap analysis and documentation to internal audit facilitation and pre-certification readiness review. Our consultants have guided organisations across banking, IT services, healthcare, and manufacturing through successful certification audits.

[Book a free 30-minute consultation](/book-consultation) to discuss your transition timeline.
""",
    },
    {
        "title": "AWS Security Hub vs GuardDuty: Which One Does Your Cloud Actually Need?",
        "slug": "aws-security-hub-vs-guardduty-comparison",
        "category": "AWS Security",
        "excerpt": "AWS Security Hub and GuardDuty are both security services but serve very different purposes. This practical comparison helps you decide what to enable, in what order, and how to avoid alert fatigue.",
        "content": """# AWS Security Hub vs GuardDuty: Which One Does Your Cloud Actually Need?

AWS offers over a dozen dedicated security services. Two of the most commonly confused are **Security Hub** and **GuardDuty**. They are often recommended together, but understanding what each one does helps you deploy them correctly and avoid paying for duplicate functionality.

---

## GuardDuty — Threat Detection

GuardDuty is a **managed threat detection service**. It analyses three data sources continuously:

- **VPC Flow Logs** — network traffic metadata
- **CloudTrail Management Events** — API calls and console actions
- **DNS Logs** — domain resolution requests from your VPC

GuardDuty uses machine learning and threat intelligence (including AWS's own internal feeds, CrowdStrike, and Proofpoint) to generate **findings** when it detects suspicious behaviour.

### Example GuardDuty Findings

| Finding Type | What It Means |
|-------------|---------------|
| `UnauthorizedAccess:EC2/SSHBruteForce` | An EC2 instance is being hit with SSH brute-force attempts |
| `CryptoCurrency:EC2/BitcoinTool.B` | An instance is communicating with known cryptocurrency mining infrastructure |
| `Recon:IAMUser/MaliciousIPCaller` | API calls are being made from a known malicious IP |
| `CredentialAccess:IAMUser/AnomalousBehavior` | Unusual API patterns suggest credential compromise |

GuardDuty does **not** require you to configure log sources — it taps them automatically when enabled.

---

## Security Hub — Compliance Posture Management

Security Hub is a **centralised security posture dashboard**. It aggregates findings from GuardDuty, Inspector, Macie, Firewall Manager, and third-party tools, and runs **automated compliance checks** against standards including:

- AWS Foundational Security Best Practices (FSBP)
- CIS AWS Foundations Benchmark v1.4
- PCI DSS v3.2.1
- NIST SP 800-53

Each check produces a **pass/fail result** with a severity score. Security Hub also calculates a **Security Score** per account so you can track improvement over time.

### Example Security Hub Controls

- `EC2.6` — VPC Flow Logs should be enabled on all VPCs
- `IAM.1` — IAM policies should not allow full `*:*` administrative privileges
- `S3.2` — S3 buckets should prohibit public read access
- `CloudTrail.2` — CloudTrail should have encryption at rest enabled

---

## Key Differences

| | GuardDuty | Security Hub |
|---|---|---|
| **Purpose** | Active threat detection | Compliance posture + finding aggregation |
| **Data Sources** | Flow Logs, CloudTrail, DNS | Aggregates from other services |
| **Output** | Threat findings | Compliance check results + aggregated findings |
| **Pricing** | Per GB analysed + per event | Per check + per finding ingested |
| **Requires other services?** | No — standalone | More valuable with GuardDuty, Inspector, etc. |

---

## Which Should You Enable First?

**Enable GuardDuty first.** It has a 30-day free trial and requires no configuration. Within hours you will have visibility into active threats against your account.

**Then enable Security Hub** to understand your configuration posture. Filter to FSBP initially — it has the best signal-to-noise ratio for AWS-native workloads.

---

## Avoiding Alert Fatigue

The most common mistake is enabling every Security Hub standard on day one. You will receive hundreds of findings and no prioritisation.

Recommended approach:
1. Enable **FSBP only** for the first 30 days
2. Fix all `CRITICAL` and `HIGH` findings
3. Suppress controls that are irrelevant to your architecture (document your reasoning)
4. Add CIS Benchmark once FSBP score exceeds 80%

---

## Cost Estimate (Typical 10-Account Organisation)

| Service | Monthly Cost (approx.) |
|---------|----------------------|
| GuardDuty (moderate traffic) | ₹2,000 – ₹6,000 |
| Security Hub | ₹1,500 – ₹4,000 |
| Both combined | ₹3,500 – ₹10,000 |

Both services are well within budget for the security visibility they provide. The cost of a single undetected breach dwarfs this.

---

Need help deploying and tuning these services for your AWS environment? [Contact BXIM](/contact) for a cloud security assessment.
""",
    },
    {
        "title": "OWASP Top 10 2021 Explained: A Practical Guide for Indian Development Teams",
        "slug": "owasp-top-10-2021-practical-guide-indian-teams",
        "category": "Web Application Security",
        "excerpt": "The OWASP Top 10 is the most referenced web security standard globally. This guide explains each risk with real code examples, explains why Indian dev teams are particularly exposed, and gives actionable fixes.",
        "content": """# OWASP Top 10 2021 Explained: A Practical Guide for Indian Development Teams

The Open Web Application Security Project (OWASP) Top 10 is published every few years and represents the most critical security risks to web applications. The 2021 edition introduced three new categories and reorganised several existing ones.

If you are building or reviewing a web application for an Indian business, this guide will help you understand where you are most likely to fail a penetration test.

---

## A01 — Broken Access Control (Moved up from #5)

**What it is**: Users can act outside their intended permissions — reading other users' data, modifying records they don't own, or accessing admin functions.

**Common Indian context**: Multi-tenant SaaS applications built quickly for Indian SMEs frequently have IDOR (Insecure Direct Object Reference) vulnerabilities — e.g., changing `?customer_id=1001` to `?customer_id=1002` in the URL exposes another customer's data.

**Fix**:
```javascript
// BAD — trusting client-supplied ID
app.get('/invoice/:id', async (req, res) => {
  const invoice = await db.getInvoice(req.params.id);
  res.json(invoice);
});

// GOOD — verify ownership
app.get('/invoice/:id', authenticate, async (req, res) => {
  const invoice = await db.getInvoice(req.params.id);
  if (invoice.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  res.json(invoice);
});
```

---

## A02 — Cryptographic Failures (Moved up from #3)

**What it is**: Sensitive data exposed due to weak or missing encryption — in transit or at rest.

**Common issues**:
- Storing passwords as MD5 or SHA1 hashes (still common in legacy PHP applications)
- Transmitting PAN or Aadhaar numbers over HTTP
- Using ECB mode for AES encryption (produces identical ciphertext for identical blocks)

**Fix**: Use `bcrypt` or `argon2` for passwords. Use TLS 1.2+ for all data in transit. Never log sensitive fields.

---

## A03 — Injection

**What it is**: Untrusted data sent to an interpreter as part of a command or query.

SQL injection remains extremely common in Indian applications built on PHP + MySQL. A classic example:

```php
// BAD
$query = "SELECT * FROM users WHERE email = '" . $_POST['email'] . "'";

// Input: ' OR '1'='1
// Result: returns all users
```

**Fix**: Always use parameterised queries or an ORM.

```php
// GOOD
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute([$_POST['email']]);
```

---

## A04 — Insecure Design (NEW in 2021)

**What it is**: Security flaws baked into the design before a single line of code is written. No amount of correct implementation fixes a fundamentally insecure design.

**Example**: A password reset flow that sends the new password to the user's email (rather than a one-time reset link) is insecure by design.

**Fix**: Threat modelling during the design phase. Ask "what could go wrong?" for every user story that touches sensitive data.

---

## A05 — Security Misconfiguration

**What it is**: Default configurations, unnecessary features enabled, verbose error messages, missing security headers.

**Common in India**: Cloud instances launched with default security groups allowing `0.0.0.0/0` on port 22 (SSH). This is one of the most scanned-for misconfigurations on the internet.

**Checklist**:
- [ ] Disable directory listing on web servers
- [ ] Remove default credentials on all services
- [ ] Set `X-Content-Type-Options`, `X-Frame-Options`, `Content-Security-Policy` headers
- [ ] Disable detailed stack traces in production error responses

---

## A06 — Vulnerable and Outdated Components

**What it is**: Using libraries, frameworks, or other software with known vulnerabilities.

Run `npm audit` or `pip-audit` regularly. Subscribe to CVE notifications for your key dependencies.

---

## A07 — Identification and Authentication Failures

**What it is**: Weak passwords, missing MFA, session tokens that don't expire, credential stuffing.

**Fix**: Enforce MFA for all privileged accounts. Implement account lockout after 5 failed attempts. Set session expiry to 30 minutes for sensitive applications.

---

## A08 — Software and Data Integrity Failures (NEW in 2021)

**What it is**: Code and infrastructure that does not protect against integrity violations — including insecure CI/CD pipelines and untrusted auto-update mechanisms.

**Example**: A Node.js application that installs packages from an unverified `postinstall` script is a supply chain attack vector.

---

## A09 — Security Logging and Monitoring Failures

**What it is**: Insufficient logging means breaches go undetected for months.

**What to log**:
- All authentication events (success and failure)
- Access control failures
- Input validation failures
- High-value transactions (payments, data exports)

---

## A10 — Server-Side Request Forgery (NEW in 2021)

**What it is**: The server fetches a remote resource based on user-supplied URL, allowing attackers to access internal services.

**AWS-specific risk**: An SSRF vulnerability can expose the EC2 metadata endpoint (`http://169.254.169.254/latest/meta-data/`) which returns IAM credentials.

**Fix**: Validate and whitelist URLs. Disable IMDSv1 on EC2 instances (use IMDSv2 which requires a session token).

---

## Getting Your Application Tested

BXIM Consultancy performs web application penetration testing aligned to OWASP Testing Guide v4.2. Our reports include CVSS-scored findings, proof-of-concept evidence, and developer-ready remediation guidance.

[Request a web application security assessment](/book-consultation).
""",
    },
    {
        "title": "Zero Trust Architecture on AWS: A Practical Implementation Guide",
        "slug": "zero-trust-architecture-aws-implementation-guide",
        "category": "Cloud Security",
        "excerpt": "Zero Trust means 'never trust, always verify' — but what does that look like in AWS? This guide walks through IAM, VPC, and network controls you need to implement Zero Trust principles in a real AWS environment.",
        "content": """# Zero Trust Architecture on AWS: A Practical Implementation Guide

Zero Trust is not a product you buy — it is a security model built on the principle that no user, device, or workload should be inherently trusted, regardless of whether it is inside or outside the corporate network.

This guide translates Zero Trust principles into specific AWS controls you can implement today.

---

## The Three Core Zero Trust Principles

1. **Verify explicitly** — authenticate and authorise every request based on all available data points
2. **Use least privilege access** — limit access rights to the minimum necessary
3. **Assume breach** — design as if attackers are already inside your perimeter

---

## Identity and Access Management (IAM)

IAM is the foundation of Zero Trust on AWS.

### Enforce Least Privilege with Permission Boundaries

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::my-app-bucket/*"
    },
    {
      "Effect": "Deny",
      "Action": "s3:DeleteObject",
      "Resource": "*"
    }
  ]
}
```

### Enforce MFA for Console Access

Add a condition to all sensitive policies:

```json
{
  "Condition": {
    "BoolIfExists": {
      "aws:MultiFactorAuthPresent": "true"
    }
  }
}
```

### Use IAM Roles, Never Long-Term Keys

Every EC2 instance, Lambda function, and ECS task should use an **IAM role** — never hard-coded access keys. Rotate any long-term keys immediately using:

```bash
aws iam list-access-keys --user-name <username>
aws iam update-access-key --access-key-id <key-id> --status Inactive
```

---

## Network Controls

### VPC Segmentation

Separate workloads by function using dedicated subnets and security groups:

- **Public subnets**: Load balancers only
- **Private subnets**: Application servers
- **Isolated subnets**: Databases (no internet access, no NAT)

### Security Groups as Micro-Firewalls

Never use `0.0.0.0/0` as an inbound rule except for port 443 on your load balancer. Reference other security groups instead of IP ranges:

```
# Instead of: Source 10.0.1.0/24 Port 5432
# Use:        Source sg-app-servers Port 5432
```

This ensures only your application tier can reach your database, regardless of IP changes.

### AWS Network Firewall

For advanced filtering, deploy AWS Network Firewall in your inspection VPC. Use stateful rules to:
- Block known malicious domains (integrate with AWS threat intelligence feeds)
- Enforce TLS inspection on egress traffic
- Alert on anomalous protocols

---

## Workload Protection

### IMDSv2 on All EC2 Instances

Disable the older metadata endpoint that is vulnerable to SSRF:

```bash
aws ec2 modify-instance-metadata-options \
  --instance-id i-1234567890abcdef0 \
  --http-tokens required \
  --http-endpoint enabled
```

Or enforce it at the account level with a Service Control Policy (SCP):

```json
{
  "Effect": "Deny",
  "Action": "ec2:RunInstances",
  "Resource": "arn:aws:ec2:*:*:instance/*",
  "Condition": {
    "StringNotEquals": {
      "ec2:MetadataHttpTokens": "required"
    }
  }
}
```

### Secrets Manager — Eliminate Hardcoded Credentials

Replace every database password, API key, and certificate stored in environment variables or config files with Secrets Manager references:

```python
import boto3, json

def get_secret(secret_name):
    client = boto3.client('secretsmanager')
    response = client.get_secret_value(SecretId=secret_name)
    return json.loads(response['SecretString'])
```

---

## Continuous Verification

Zero Trust requires continuous monitoring — not a one-time check.

| Service | Purpose |
|---------|---------|
| **GuardDuty** | Detect anomalous API behaviour and network threats |
| **Security Hub** | Aggregate findings and track compliance posture |
| **CloudTrail** | Immutable audit log of every API call |
| **Config** | Detect configuration drift and non-compliant resources |
| **Access Analyzer** | Find resources exposed to the internet or external accounts |

---

## Zero Trust Maturity Model

| Stage | Characteristics |
|-------|----------------|
| **Traditional** | Perimeter-based, implicit trust inside network |
| **Initial** | MFA enforced, basic IAM policies, CloudTrail enabled |
| **Advanced** | Least privilege IAM, micro-segmentation, secrets management |
| **Optimal** | Continuous verification, automated remediation, full observability |

Most Indian cloud deployments sit between Initial and Advanced. Reaching Advanced within 6 months is achievable with a structured programme.

---

[Contact BXIM](/contact) for an AWS Zero Trust readiness assessment.
""",
    },
    {
        "title": "India's DPDP Act 2023 and ISO 27001: What Businesses Must Do Now",
        "slug": "india-dpdp-act-2023-iso-27001-compliance-guide",
        "category": "Compliance",
        "excerpt": "The Digital Personal Data Protection Act 2023 is India's first comprehensive data privacy law. Here's how it overlaps with ISO 27001, what new obligations it creates, and how to prepare before enforcement begins.",
        "content": """# India's DPDP Act 2023 and ISO 27001: What Businesses Must Do Now

India's **Digital Personal Data Protection Act, 2023 (DPDP Act)** received Presidential assent on 11 August 2023. It is the country's first comprehensive data protection legislation and will have significant compliance implications for every organisation that processes personal data of Indian citizens.

---

## What the DPDP Act Requires

### Key Definitions

- **Personal Data**: Any data about an individual who is identifiable
- **Data Principal**: The individual whose data is being processed
- **Data Fiduciary**: Any entity that determines the purpose and means of processing (i.e., your company)
- **Data Processor**: Entity that processes data on behalf of a Data Fiduciary

### Core Obligations for Data Fiduciaries

**1. Lawful Purpose and Consent**
You must obtain free, specific, informed, and unambiguous consent before processing personal data. Consent must be granular — one bundled consent form does not satisfy the requirement.

**2. Data Minimisation**
Collect only the data necessary for the stated purpose. No more collecting full DOB when only age verification is needed.

**3. Storage Limitation**
Retain personal data only as long as necessary for the stated purpose. After that, it must be erased.

**4. Data Principal Rights**
Individuals have the right to:
- Access their data
- Correct inaccurate data
- Erase their data ("right to be forgotten")
- Nominate a person to exercise rights on their behalf

**5. Security Safeguards**
Implement "reasonable security safeguards" to prevent personal data breaches.

**6. Breach Notification**
Report personal data breaches to the Data Protection Board of India and affected Data Principals "as soon as possible."

**7. Significant Data Fiduciaries**
Certain large fiduciaries may be designated "Significant" by the government, attracting additional obligations including:
- Appointment of a Data Protection Officer
- Annual data protection audit
- Data Protection Impact Assessment (DPIA) for high-risk processing

---

## How ISO 27001 Helps With DPDP Compliance

ISO 27001 is a security standard, not a privacy standard. But significant overlap exists:

| DPDP Obligation | ISO 27001 Control (2022) |
|----------------|--------------------------|
| Security safeguards | A.8 — Technological controls (entire section) |
| Data minimisation | 5.12 — Classification of information |
| Storage limitation | 8.10 — Information deletion |
| Breach notification | 5.24 — Information security incident management |
| Consent management | 5.31 — Legal and regulatory requirements |
| Supplier data processing | 5.19 — Information security in supplier relationships |

If you already hold ISO 27001:2022 certification, you have a strong foundation. But you will need to supplement it with:

1. **Consent management mechanisms** — technical systems to record, track, and honour consent
2. **Privacy notices** — DPDP-compliant privacy policies in simple English
3. **Data subject rights processes** — how you will handle access, correction, and erasure requests within the prescribed timeframe
4. **Data retention schedules** — documented schedules per data category
5. **DPO appointment** — if classified as a Significant Data Fiduciary

---

## DPDP vs GDPR: Key Differences

| Aspect | DPDP Act 2023 | GDPR |
|--------|--------------|------|
| **Scope** | Personal data of Indian citizens | EU residents' data |
| **Lawful bases** | Primarily consent-based | Multiple lawful bases |
| **Penalties** | Up to ₹250 crore per violation | Up to €20M or 4% global turnover |
| **Data localisation** | Pending government notification | No blanket requirement |
| **DPO requirement** | Only for Significant Fiduciaries | Mandatory in many cases |

---

## Compliance Roadmap

### Immediate Actions (0–3 months)
- [ ] Map all personal data flows (what you collect, where it goes, how long you keep it)
- [ ] Review privacy policy for DPDP alignment
- [ ] Implement consent records in your CRM or application

### Medium-term (3–6 months)
- [ ] Update vendor contracts to include data processor obligations
- [ ] Implement data subject rights request handling process
- [ ] Build or integrate a breach notification workflow

### Long-term (6–12 months)
- [ ] Conduct Data Protection Impact Assessments for high-risk processing
- [ ] Appoint DPO if required
- [ ] Commission an external data protection audit

---

The rules under the DPDP Act are yet to be fully notified, but enforcement could begin as early as 2025. Early preparation is significantly cheaper than reactive compliance.

[Speak to a BXIM compliance consultant](/book-consultation) to understand your specific obligations.
""",
    },
    {
        "title": "Cyber Risk Management for Indian SMEs: A Practical Framework",
        "slug": "cyber-risk-management-framework-indian-smes",
        "category": "Risk Management",
        "excerpt": "Most Indian SMEs don't have a CISO or a formal risk register. This guide gives you a simple, actionable cyber risk management framework that can be implemented in a week — no security degree required.",
        "content": """# Cyber Risk Management for Indian SMEs: A Practical Framework

Cyber risk management doesn't require a team of security analysts or a six-figure SIEM deployment. For an Indian SME, a simple, consistently applied framework provides far more value than expensive tools used inconsistently.

This guide gives you everything you need to build a basic cyber risk programme from scratch.

---

## Why Risk Management Matters More Than Security Tools

Most SMEs buy security products reactively — after a phishing email, after a ransomware incident, or because a compliance questionnaire asked for it. Tools purchased without a risk context are often misconfigured, unmonitored, and forgotten.

A risk management framework answers three questions:
1. What are we trying to protect?
2. What could go wrong?
3. How bad would it be?

The answers determine where you spend your security budget.

---

## Step 1: Build Your Asset Inventory

You cannot protect what you don't know exists. Create a simple spreadsheet with:

| Asset | Type | Owner | Sensitivity | Business Impact if Lost |
|-------|------|-------|-------------|------------------------|
| Customer database | Data | CTO | High | Critical |
| Company email | System | IT Admin | Medium | High |
| AWS production account | Infrastructure | DevOps Lead | Critical | Critical |
| Accounting software | Application | Finance Head | High | High |

Keep this list updated quarterly.

---

## Step 2: Identify Threats

For each critical asset, identify realistic threats. For Indian SMEs, the most common are:

**Phishing and Business Email Compromise (BEC)**
- Attacker impersonates CEO and instructs finance team to transfer funds
- Most common financial cyber loss for Indian businesses

**Ransomware**
- Encrypts all files and demands payment in cryptocurrency
- Often enters via phishing email or unpatched remote desktop (RDP)

**Credential Theft**
- Stolen passwords used to access cloud accounts, email, or banking portals
- Often from password reuse across personal and work accounts

**Insider Threat**
- Disgruntled employee exports customer data before leaving
- Over-privileged accounts make this trivially easy

**Unpatched Vulnerabilities**
- Attackers scan the internet for unpatched software and exploit automatically
- Critical for any internet-facing systems

---

## Step 3: Assess Risk

For each threat, estimate:
- **Likelihood**: How probable is this event in the next 12 months? (Low / Medium / High)
- **Impact**: How bad would the outcome be? (Low / Medium / High / Critical)

Use a simple risk matrix:

```
          LOW      MEDIUM    HIGH
CRITICAL  HIGH     CRITICAL  CRITICAL
HIGH      MEDIUM   HIGH      CRITICAL
MEDIUM    LOW      MEDIUM    HIGH
LOW       LOW      LOW       MEDIUM
```

Document your top 10 risks. Focus your controls on HIGH and CRITICAL items first.

---

## Step 4: Select Controls

For each high-priority risk, select a control. Keep it simple:

| Risk | Control |
|------|---------|
| BEC / phishing | DMARC + email filtering + employee training |
| Ransomware | Offline backups + endpoint protection |
| Credential theft | MFA on all accounts |
| Insider threat | Role-based access control + offboarding checklist |
| Unpatched systems | Monthly patching schedule |

---

## Step 5: Risk Treatment Decision

For each risk, decide:
- **Treat** — implement a control to reduce the risk
- **Transfer** — buy cyber insurance (increasingly available in India from insurers like Bajaj Allianz and ICICI Lombard)
- **Tolerate** — accept the risk if it is low priority and treatment cost exceeds impact
- **Terminate** — stop the activity that creates the risk

Document your decision. This is your **Risk Register**.

---

## Step 6: Monitor and Review

Review your risk register:
- **Monthly** — check that controls are working (review logs, check backup status)
- **Quarterly** — add new assets and remove retired ones
- **Annually** — full risk reassessment with updated threat landscape

---

## The Minimum Viable Security Programme for an Indian SME

If you do nothing else, do these five things:

1. **MFA on everything**: Email (Google Workspace / Microsoft 365), banking portals, cloud accounts
2. **Offline backups**: At least weekly, stored somewhere not connected to your main systems
3. **Patch management**: Apply critical OS and software patches within 30 days of release
4. **Employee awareness**: One 30-minute security awareness session per quarter
5. **Incident response plan**: A simple one-page document: who to call, what to do, how to contain

Total cost: Mostly time. The tools are often free or already included in your existing subscriptions.

---

Need help building a formal risk register or preparing for ISO 27001 risk assessment? [Contact BXIM](/contact).
""",
    },
    {
        "title": "Linux Server Hardening Checklist: 30 Controls You Must Implement",
        "slug": "linux-server-hardening-checklist-30-controls",
        "category": "Infrastructure Security",
        "excerpt": "A default Linux installation is not secure. This checklist covers the 30 most important hardening controls for Ubuntu and RHEL/CentOS servers — whether on-premise or on AWS EC2.",
        "content": """# Linux Server Hardening Checklist: 30 Controls You Must Implement

A fresh Linux installation comes with a range of default settings that prioritise compatibility over security. Before any production workload is deployed, every server should be hardened. This checklist covers 30 essential controls applicable to Ubuntu (20.04/22.04) and RHEL/CentOS (7/8/9).

---

## User and Authentication Controls

**1. Disable root SSH login**
```bash
# /etc/ssh/sshd_config
PermitRootLogin no
```

**2. Disable password authentication — use SSH keys only**
```bash
PasswordAuthentication no
ChallengeResponseAuthentication no
```

**3. Create a dedicated non-root admin user**
```bash
adduser adminuser
usermod -aG sudo adminuser
```

**4. Set minimum password complexity (if passwords must be used)**
```bash
# Install libpam-pwquality
apt install libpam-pwquality
# /etc/security/pwquality.conf
minlen = 14
minclass = 3
```

**5. Set password expiry**
```bash
chage -M 90 -m 7 -W 14 username
```

**6. Lock inactive accounts**
```bash
# /etc/default/useradd
INACTIVE=30
```

**7. Restrict su to wheel group**
```bash
# /etc/pam.d/su
auth required pam_wheel.so use_uid
```

---

## SSH Hardening

**8. Change default SSH port** (reduces automated scan noise)
```bash
# /etc/ssh/sshd_config
Port 2222
```

**9. Set SSH idle timeout**
```bash
ClientAliveInterval 300
ClientAliveCountMax 2
```

**10. Restrict SSH to specific users or groups**
```bash
AllowGroups ssh-users
```

**11. Disable X11 forwarding**
```bash
X11Forwarding no
```

**12. Use SSH Protocol 2 only**
```bash
Protocol 2
```

---

## Network Controls

**13. Enable and configure UFW (Ubuntu) or firewalld (RHEL)**
```bash
# Ubuntu
ufw default deny incoming
ufw default allow outgoing
ufw allow 2222/tcp
ufw enable

# RHEL
firewall-cmd --permanent --set-default-zone=drop
firewall-cmd --permanent --add-port=2222/tcp
firewall-cmd --reload
```

**14. Disable IPv6 if not used**
```bash
# /etc/sysctl.d/99-sysctl.conf
net.ipv6.conf.all.disable_ipv6 = 1
net.ipv6.conf.default.disable_ipv6 = 1
```

**15. Enable TCP SYN cookies (prevent SYN flood)**
```bash
net.ipv4.tcp_syncookies = 1
```

**16. Disable IP source routing**
```bash
net.ipv4.conf.all.accept_source_route = 0
```

**17. Disable ICMP redirects**
```bash
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
```

---

## System Controls

**18. Keep the OS and packages updated**
```bash
# Ubuntu — enable automatic security updates
apt install unattended-upgrades
dpkg-reconfigure unattended-upgrades
```

**19. Remove unnecessary packages**
```bash
apt autoremove
apt purge telnet rsh-client
```

**20. Disable unnecessary services**
```bash
systemctl disable cups avahi-daemon
systemctl stop cups avahi-daemon
```

**21. Set correct permissions on sensitive files**
```bash
chmod 600 /etc/shadow
chmod 644 /etc/passwd
chmod 700 /root
chmod 700 /home/*
```

**22. Enable auditd for system call auditing**
```bash
apt install auditd
systemctl enable auditd
```

**23. Configure syslog to forward to central server**
```bash
# /etc/rsyslog.conf
*.* @@your-siem-server:514
```

---

## File System Controls

**24. Mount /tmp with noexec**
```bash
# /etc/fstab
tmpfs /tmp tmpfs defaults,nodev,nosuid,noexec 0 0
```

**25. Enable disk encryption for data volumes (LUKS)**
```bash
cryptsetup luksFormat /dev/xvdb
cryptsetup luksOpen /dev/xvdb data_volume
```

**26. Set sticky bit on world-writable directories**
```bash
find / -type d -perm -0002 -exec chmod +t {} \;
```

---

## Monitoring and Integrity

**27. Install and configure fail2ban**
```bash
apt install fail2ban
# /etc/fail2ban/jail.local
[sshd]
enabled = true
maxretry = 5
bantime = 3600
```

**28. Install AIDE for file integrity monitoring**
```bash
apt install aide
aideinit
# Run daily
echo "0 5 * * * root /usr/bin/aide --check" >> /etc/crontab
```

**29. Enable SELinux (RHEL) or AppArmor (Ubuntu)**
```bash
# RHEL
setenforce 1
# Ubuntu
aa-enforce /etc/apparmor.d/*
```

**30. Verify no SUID/SGID binaries are unexpected**
```bash
find / -perm /6000 -type f -exec ls -la {} \; 2>/dev/null
```

---

## Benchmark References

This checklist aligns with:
- **CIS Ubuntu Linux 22.04 LTS Benchmark v1.0**
- **CIS Red Hat Enterprise Linux 9 Benchmark v1.0**
- **AWS EC2 User Data hardening best practices**

For AWS EC2 specifically, also ensure IMDSv2 is enforced and instances are not publicly accessible without a load balancer in front.

---

BXIM offers infrastructure security reviews that assess your servers against CIS Benchmarks and provide a prioritised remediation plan. [Get in touch](/contact).
""",
    },
    {
        "title": "Why SMS OTP Is Not Enough: MFA Methods Ranked by Security",
        "slug": "mfa-methods-ranked-sms-otp-security-comparison",
        "category": "Security Best Practices",
        "excerpt": "SMS OTP is better than no MFA, but it can be bypassed by SIM swapping, SS7 attacks, and real-time phishing. This guide ranks every MFA method from weakest to strongest and tells you what to use for each scenario.",
        "content": """# Why SMS OTP Is Not Enough: MFA Methods Ranked by Security

Multi-factor authentication (MFA) is the single most effective control against account takeover. Microsoft reports that MFA blocks **99.9% of automated credential-stuffing attacks**. But not all MFA methods are equal — some are trivially bypassable by a motivated attacker.

This guide ranks every common MFA method and tells you which to use in which scenario.

---

## How Account Takeover Works Without MFA

1. Attacker buys a credential dump (username + password list) on the dark web
2. Runs automated tool against your login page (credential stuffing)
3. Finds valid credentials and logs in
4. Game over

With MFA, step 3 is blocked — the attacker needs the second factor too.

---

## MFA Methods Ranked (Weakest to Strongest)

### Tier 5 — Email OTP
**How it works**: One-time code sent to your email.
**Weakness**: If your email is compromised (which often happens first), this provides zero additional protection. An attacker who has your password likely has your email too.
**Use for**: Low-value services only. Never for email itself.

---

### Tier 4 — SMS OTP
**How it works**: 6-digit code sent via text message.
**Weaknesses**:
- **SIM Swapping**: Attacker contacts your mobile carrier, social-engineers them into porting your number to a new SIM. The attacker now receives all your SMS messages.
- **SS7 Attacks**: Nation-state actors and well-resourced criminals can intercept SMS messages via flaws in the SS7 telecommunications protocol.
- **Real-time Phishing**: Attacker creates a convincing phishing site, user enters credentials, site proxies the login and prompts user for the SMS OTP in real-time.

**Indian context**: SIM swapping is common in India, with multiple high-profile cases involving banking fraud via OTP interception.

**Use for**: Consumer-facing apps where TOTP is not feasible. Better than nothing.

---

### Tier 3 — TOTP (Time-Based One-Time Password)
**How it works**: A 6-digit code generated by an authenticator app (Google Authenticator, Microsoft Authenticator, Authy) that changes every 30 seconds.
**Weaknesses**:
- **Real-time phishing still works**: If user is phished and enters the TOTP on a fake site, the attacker immediately uses it (within 30 seconds) on the real site.
- **Malware**: If your phone is compromised, so is the TOTP seed.

**Strengths**: Immune to SIM swapping and SS7 attacks.

**Use for**: All business accounts that support it. Significantly better than SMS.

---

### Tier 2 — Push Notification MFA (Authenticator App)
**How it works**: Login attempt triggers a push notification to your phone with "Approve" / "Deny" buttons.
**Weakness**: **MFA fatigue attacks** — attacker bombards user with push notifications until the user approves one to stop the noise. This attack was used in the Uber breach of 2022.
**Mitigation**: Use number-matching push (user must match a number shown on screen before approving).

**Use for**: Standard enterprise MFA. Microsoft Authenticator and Okta Verify both support number-matching.

---

### Tier 1 — FIDO2 / WebAuthn / Passkeys (Strongest)
**How it works**: Uses public-key cryptography. A private key stored on your device (or hardware token) proves your identity. The server never receives your credential.
**Strengths**:
- **Phishing-resistant by design**: The key is bound to the origin (domain). A phishing site at `micrsoft.com` cannot receive a credential intended for `microsoft.com`.
- **Immune to real-time phishing, SIM swapping, SS7 attacks, and MFA fatigue**.
- **No shared secret**: Nothing stored server-side that can be stolen in a breach.

**Options**:
- Hardware tokens: YubiKey 5 (₹4,000–₹8,000), Google Titan Key
- Passkeys: Built into Windows Hello, Apple Touch ID, Android fingerprint — increasingly supported by Google, GitHub, and major services

**Use for**: Privileged accounts, developers, finance team, executives. Any account where a breach would be catastrophic.

---

## Recommended MFA Strategy by Role

| Role | Minimum MFA | Recommended |
|------|------------|-------------|
| General employee | SMS OTP | TOTP or Passkey |
| Finance / HR | TOTP | Hardware token (YubiKey) |
| IT admin / Developer | TOTP with number matching | YubiKey |
| C-suite | TOTP | YubiKey + approved device policy |
| Customer accounts | SMS OTP | TOTP option available |

---

## Implementing MFA for AWS

```bash
# Enforce MFA via IAM policy condition
{
  "Effect": "Deny",
  "Action": "*",
  "Resource": "*",
  "Condition": {
    "BoolIfExists": {
      "aws:MultiFactorAuthPresent": "false"
    },
    "StringNotEquals": {
      "aws:RequestedRegion": "us-east-1"
    }
  }
}
```

For production AWS accounts, mandate hardware MFA (YubiKey or AWS-compatible virtual MFA) for all IAM users with console access.

---

Start with TOTP everywhere today, and migrate privileged accounts to FIDO2 passkeys over the next quarter. [Contact BXIM](/contact) for help implementing enterprise MFA.
""",
    },
    {
        "title": "Data Breach Response Playbook: What to Do in the First 72 Hours",
        "slug": "data-breach-response-playbook-first-72-hours",
        "category": "Cybersecurity",
        "excerpt": "A data breach is a business emergency. The first 72 hours determine whether you contain it or lose control of the narrative. This step-by-step playbook tells you exactly what to do, in what order, and who to call.",
        "content": """# Data Breach Response Playbook: What to Do in the First 72 Hours

A data breach is not an IT problem — it is a business emergency. How you respond in the first 72 hours determines whether you contain the damage or allow it to compound.

This playbook gives you a step-by-step guide based on incident response frameworks from NIST SP 800-61 and ISO/IEC 27035.

---

## Before the Breach: Prerequisites

This playbook only works if you have done three things in advance:

1. **Incident Response Team (IRT)**: Named individuals with clear roles
2. **Contact list**: Legal counsel, forensics firm, insurer, CERT-In contact
3. **Communication templates**: Pre-approved draft notifications for customers and regulators

If you don't have these, stop and create them now — before an incident occurs.

---

## Hour 0 — Detection and Triage

**Indicators a breach may have occurred:**
- Unusual outbound data transfer volume
- Alerts from SIEM, EDR, or cloud security tools
- User reports of unauthorised account access
- Ransom note or encrypted files
- Third-party notification (e.g., CERT-In alert, payment processor)

**Immediate actions (within 30 minutes of detection):**
- [ ] Alert IRT lead
- [ ] Preserve all logs immediately — do not delete or modify anything
- [ ] Begin a written incident log with timestamps (this becomes legal evidence)
- [ ] Assign an incident commander — one person owns the response

---

## Hour 1–4 — Containment

**Goal**: Stop the bleeding. Prevent further data loss or damage.

### Technical Containment
- [ ] Isolate affected systems from the network (unplug from switch, not just disable in OS — malware can re-enable network interfaces)
- [ ] Revoke compromised credentials immediately
- [ ] Block malicious IP addresses or domains at the firewall
- [ ] Preserve forensic images of affected systems before making changes
- [ ] Rotate all secrets that may have been exposed (API keys, database passwords, certificates)

### Do NOT:
- Do not wipe affected systems before forensic imaging
- Do not notify customers or post on social media yet — coordinate with legal first
- Do not pay a ransom without consulting legal and your insurer

---

## Hour 4–12 — Assessment

**Goal**: Understand what was accessed, taken, or damaged.

**Key questions to answer:**
1. What systems were compromised?
2. What data was accessible on those systems?
3. For what time period was access possible?
4. Was data exfiltrated or only accessed?
5. How did the attacker get in?

### Evidence to Collect
- Authentication logs (all login attempts with timestamps)
- Network flow logs (what connected to what, what data moved)
- Application logs (what records were accessed or exported)
- Email logs (especially for BEC incidents)
- Cloud provider logs (CloudTrail, Azure Activity Log)

Engage a **digital forensics firm** if you do not have in-house capability. Do not use the affected systems to investigate.

---

## Hour 12–24 — Legal and Regulatory Notification

### India — CERT-In Reporting Obligation
Under CERT-In's April 2022 directions, any data breach affecting Indian systems must be reported to CERT-In **within 6 hours** of detection. This is mandatory and the window is extremely tight.

Report at: [https://www.cert-in.org.in/](https://www.cert-in.org.in/)

Required information:
- Incident type and description
- Date/time of detection
- Systems affected
- Actions taken

### RBI Reporting (if you are a regulated financial entity)
Report to RBI within **2–6 hours** depending on severity classification under the RBI Cyber Security Framework.

### Data Principal Notification (DPDP Act — when enforced)
Under the forthcoming DPDP Act rules, affected data principals must be notified. Timing and format will be specified in the rules.

---

## Hour 24–72 — Eradication and Recovery

### Eradication
- [ ] Remove malware and attacker tools from all affected systems
- [ ] Patch the vulnerability that was exploited
- [ ] Review and harden authentication (force password resets, revoke sessions)

### Recovery
- [ ] Restore from clean backups (verify they are clean before restoring)
- [ ] Re-deploy affected systems from known-good images
- [ ] Monitor restored systems closely for 30 days

---

## Post-Incident (Week 2–4)

1. **Root cause analysis**: Document exactly how the attacker gained access
2. **Lessons learned report**: What worked, what didn't, what needs to change
3. **Control improvements**: Implement controls to prevent recurrence
4. **Table-top exercise**: Simulate a similar scenario in 90 days to test improvements

---

## Breach Response Quick Reference Card

| Timeline | Action |
|----------|--------|
| 0–30 min | Alert IRT, preserve logs, assign incident commander |
| 0–6 hours | Report to CERT-In |
| 1–4 hours | Contain affected systems, revoke credentials |
| 4–12 hours | Forensic assessment, data scope analysis |
| 12–24 hours | Legal review, regulator notifications |
| 24–72 hours | Eradication, recovery, customer communication |

---

Every organisation should run a breach simulation exercise at least annually. [Contact BXIM](/contact) to schedule a tabletop exercise or retainer-based incident response support.
""",
    },
    {
        "title": "ISO 27001 Internal Audit Checklist: 50 Questions Every CISO Should Ask",
        "slug": "iso-27001-internal-audit-checklist-50-questions",
        "category": "ISO 27001",
        "excerpt": "A strong internal audit is the difference between certification confidence and a surprise non-conformity on audit day. This 50-question checklist covers the most frequently failed ISO 27001:2022 controls.",
        "content": """# ISO 27001 Internal Audit Checklist: 50 Questions Every CISO Should Ask

An ISO 27001 internal audit is not a rubber-stamp exercise — it is your opportunity to find gaps before your certification body does. Auditors regularly cite internal audit quality as one of the biggest differentiators between organisations that sail through certification and those that receive major non-conformities.

This checklist focuses on the 50 questions most likely to reveal real gaps in your ISMS.

---

## Section A — ISMS Governance (Clauses 4–6)

1. Is there a documented ISMS scope statement that clearly defines the boundaries and exclusions?
2. Does the scope align with the organisation's actual operations and systems?
3. Has senior management formally approved the Information Security Policy?
4. Has the policy been communicated to all employees and relevant third parties?
5. Is there a documented list of interested parties and their security requirements?
6. Does the ISMS have formally appointed ownership (e.g., CISO or ISMS Manager)?
7. Are information security objectives documented, measurable, and linked to risks?
8. Is there evidence that objectives are being tracked and reviewed?
9. Is the risk assessment methodology documented and consistently applied?
10. Does the risk register cover all assets in scope?

---

## Section B — Risk Assessment and Treatment (Clause 6.1)

11. Has a risk assessment been conducted within the last 12 months?
12. Does the risk assessment identify both threats and vulnerabilities for each asset?
13. Are risk owners assigned for every identified risk?
14. Is there a documented risk treatment plan with timelines and owners?
15. Is the Statement of Applicability (SoA) up to date and signed off?
16. Does the SoA document justification for all included and excluded controls?
17. Are accepted risks formally documented and approved by appropriate authority?
18. Are risks reviewed following significant changes to the organisation or threat landscape?

---

## Section C — Asset Management (A.5.9–5.12)

19. Is there a complete, up-to-date asset inventory covering hardware, software, data, and services?
20. Does every asset have a named owner?
21. Are assets classified according to a documented classification scheme?
22. Are information handling rules documented and enforced for each classification level?
23. Is there a procedure for returning or destroying assets when employment ends?

---

## Section D — Access Control (A.5.15–5.18, A.8.2–8.5)

24. Is there a documented access control policy?
25. Is access provisioning based on a formal, approved request and approval process?
26. Are privileged accounts reviewed quarterly?
27. Are accounts of terminated employees revoked on their last day (not after)?
28. Is MFA enforced for all remote access and privileged accounts?
29. Are shared accounts in use? (These should be eliminated or documented with compensating controls.)
30. Is there a regular user access review process (at least annually, quarterly for privileged)?

---

## Section E — Cryptography (A.8.24)

31. Is there a documented cryptography policy covering key management?
32. Are encryption keys stored separately from the data they protect?
33. Is there a key rotation schedule and is it being followed?
34. Is data in transit encrypted using TLS 1.2 or higher?
35. Is sensitive data at rest encrypted?

---

## Section F — Operations and Incident Management (A.8.15–8.16, 5.24–5.28)

36. Is there a documented incident management procedure?
37. Is there evidence of incidents being logged, classified, and investigated?
38. Are incident response exercises (tabletop or simulated) conducted at least annually?
39. Are system logs retained for at least 12 months?
40. Is there a monitoring solution that generates alerts for security events?
41. Are change management procedures documented and followed?
42. Are changes tested and approved before deployment to production?

---

## Section G — Supplier Security (A.5.19–5.22)

43. Is there a documented supplier security policy?
44. Do supplier contracts include information security requirements?
45. Are suppliers handling personal or confidential data subject to annual security review?
46. Is there a process for managing changes to supplier arrangements?

---

## Section H — Business Continuity (A.5.29–5.30)

47. Is there a documented Business Continuity Plan (BCP) covering critical information systems?
48. Have BCPs been tested within the last 12 months?
49. Are backup procedures documented and are backups tested regularly?
50. Is ICT recovery time and recovery point objectives (RTO/RPO) documented and achievable?

---

## Common Non-Conformities Found in Indian Organisations

Based on BXIM's experience conducting pre-certification assessments, the most frequently failed areas are:

| Area | Common Finding |
|------|---------------|
| User access review | No evidence of periodic reviews; access not revoked on termination |
| Supplier security | Contracts lack security clauses; no annual review of critical suppliers |
| Incident management | Incidents not formally logged; no post-incident reviews |
| Backup testing | Backups exist but restoration has never been tested |
| Risk register | Last updated for certification; not maintained as a living document |

---

## How to Use This Checklist

For each question:
- **Pass**: Evidence clearly demonstrates compliance
- **Observation**: Minor concern worth noting but not a non-conformity
- **Minor NC**: Process exists but is not consistently followed
- **Major NC**: Process is absent or completely ineffective

Any major non-conformity will delay certification. Focus your remediation efforts there first.

---

BXIM conducts ISO 27001 internal audits and pre-certification readiness assessments across India. Our auditors are ISO 27001 Lead Auditor certified (IRCA/Exemplar Global). [Book an internal audit](/book-consultation).
""",
    },
]

# ── Insert posts ───────────────────────────────────────────────────────────────
print(f"\nInserting {len(POSTS)} posts into DynamoDB table '{TABLE}' ({REGION})...\n")

for i, post in enumerate(POSTS, 1):
    item = {
        "id":           str(uuid.uuid4()),
        "title":        post["title"],
        "slug":         post["slug"],
        "excerpt":      post["excerpt"],
        "content":      post["content"],
        "category":     post["category"],
        "published":    True,
        "published_at": now,
        "created_at":   now,
        "updated_at":   now,
    }
    try:
        table.put_item(Item=item)
        print(f"  OK [{i:02d}] {post['title'][:65]}")
    except ClientError as e:
        print(f"  FAIL [{i:02d}] {e}")

print(f"\nDone! Visit /blog to see your posts.\n")
