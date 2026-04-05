---
title: "aws keys rotations"
author: Amin
created: 2026-04-05
updated: 2026-04-05
category: technical
---

# AWS Keys Rotations

## Overview

Findings from investigating AWS credentials in AppConfig **production** (`common/main-local.php` and `common/params-local.php`). This document tracks which IAM users own which keys, what they have access to, and rotation status.

---

## Active Keys

### 1. imageS3 (S3 CDN Access)

| Field | Value |
|-------|-------|
| **IAM User** | `imageS3` |
| **Access Key** | `AKIAQP5CTUKTHC5F****` |
| **Secret (first half)** | `O3W/mVMnKOiWiqW+JIGS...` |
| **Region** | eu-west-1 |
| **Permissions** | S3 PutObject, DeleteObject on `syarahcdn-eu.syarah.com` and `syarahcdn.syarah.com` |
| **Used in** | `params-local.php` L303, L318 — CDN bucket uploads, thumb generation |
| **Old secret (commented out in main-local.php L117)** | Was previously paired with key `AKIAQP5CTUKTJPJN****` — that pairing is **dead**, do not use |

### 2. notification-service (SQS / Notifications)

| Field | Value |
|-------|-------|
| **IAM User** | `notification-service` |
| **Access Key** | `AKIAQP5CTUKTJPJNSCVS` (first half: `AKIAQP5CTUKT****`) |
| **Secret (first half)** | `Q1ZXgtTX83/O2vJG9YVw...` |
| **Region** | eu-west-1 |
| **Permissions** | SQS, SNS — **NO S3 access** |
| **Used in** | `main-local.php` L165-166 |
| **Note** | Was mistakenly paired with imageS3's old secret. Does NOT have S3 PutObject permission |

### 3. SQS Client (Queue Processing)

| Field | Value |
|-------|-------|
| **Access Key** | `AKIAQP5CTUKTHBOII****` |
| **Secret (first half)** | `r2Vm5ny9Xuecwx+QAZ3U...` |
| **Region** | eu-west-1 |
| **Permissions** | SQS |
| **Used in** | `main-local.php` L119, L130, L139 — sqsClient, sqsPhotographers, sqsInspection |

### 4. SES User (Email)

| Field | Value |
|-------|-------|
| **Access Key** | `AKIAQP5CTUKTOBWH****` |
| **Used in** | `main-local.php` L16 — SES username |

### 5. Private Customer Files

| Field | Value |
|-------|-------|
| **Access Key** | `AKIAQP5CTUKTLLBY****` |
| **Used in** | `params-local.php` L174 — bucket `prod-private-customers-files` |

---

## Key Confusion Found (2026-04-05)

While running a thumb re-upload script, we discovered:

- The secret `O3W/mVMn...rlT/` was being used with key `AKIAQP5CTUKTJPJN****` (notification-service)
- This pairing **does not work** — `SignatureDoesNotMatch` on every API call
- The correct pairing is: that secret belongs to key `AKIAQP5CTUKTHC5F****` (imageS3)
- In `main-local.php` L116-117, the old key+secret is **commented out** — confirms rotation happened but the old secret was mistakenly referenced elsewhere

## Recommendations

1. **Rotate imageS3 key** — the secret is now exposed in multiple places
2. **Audit key usage** — ensure no scripts reference stale key/secret pairings
3. **Use IAM roles** instead of hardcoded keys where possible (ECS task roles, Lambda execution roles)
