# E-Signature Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The E-Signature Service handles **digital contract signing** through Signit, a Saudi electronic signature provider. When a car sale is finalized, contracts are sent for digital signature instead of requiring physical paperwork.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Enables legally binding digital signatures for car sale contracts |
| **Who uses it?** | Ta7akum (sales operations), ERPNext (order processing) |
| **What problem does it solve?** | Eliminates physical paperwork — customers and Syarah sign contracts digitally, speeding up the car delivery process |

---

## How Digital Signing Works

```mermaid
sequenceDiagram
    participant TA as Ta7akum / ERPNext
    participant ES as E-Signature Service
    participant SI as Signit (KSA)
    participant CU as Customer

    TA->>ES: Create signature request
    ES->>SI: Submit contract for signing
    SI-->>CU: Send signing link (SMS/Email)
    CU->>SI: Review and sign contract
    SI->>ES: Webhook (signed/rejected)
    ES->>TA: Notify completion
```

---

## Key Features

| Feature | Description |
|---------|-------------|
| **Contract creation** | Generate digital contracts for car sales |
| **Multi-party signing** | Both customer and Syarah sign the same document |
| **Status tracking** | Real-time status of signing process |
| **Signed document storage** | Completed contracts stored for legal compliance |

---

## Contract Lifecycle

| Status | Meaning |
|--------|---------|
| **Created** | Contract generated and sent for signing |
| **Pending** | Awaiting one or more signatures |
| **Signed** | All parties have signed |
| **Rejected** | A party declined to sign |
| **Expired** | Signing deadline passed |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Legal compliance** | Signit is a Saudi-certified e-signature provider |
| **KSA-only** | Currently only supports Saudi digital signatures |
| **Turnaround time** | Depends on customer responsiveness to signing request |
| **Deployment** | Detailed deployment guide available (16.0KB configuration doc) |
