# Warranty Management

> Handles the full warranty claims lifecycle — from claim submission through review, pricing, and resolution.

## Workspace: Syarah Warranty

**URL:** `/app/syarah-warranty--workspace`

### Dashboard Summary

| Status | Count | Description |
|--------|-------|-------------|
| All Claims | 674 | Total warranty claims |
| New Claim | 642 | Unprocessed claims |
| In Review | 11 | Under evaluation |
| Document Upload | 1 | Awaiting documentation |
| Pricing | 1 | Cost estimation stage |
| Closed - Pending Payment | 16 | Resolved, awaiting payment |

### Tools
| Tool | Description |
|------|-------------|
| Refresh | Reload dashboard data |
| New Claim | Create a new warranty claim |
| Search Through All Claims | Full-text search |

### Data Table Fields
| Column | Description |
|--------|-------------|
| Order | Sales Order reference |
| Customer | Customer name |
| Claim Date | When claim was filed |
| Since Delivery | Days since car was delivered |
| Vehicle Make/Model | Car details |

---

## Key Doctypes

### Warranty Request
**Module:** `syarahconnector`

| Field | Type | Description |
|-------|------|-------------|
| Status | Select | New Claim → In Review → Document Upload → Pricing → Closed |
| Customer | Link | Customer record |
| Issue Date | Date | When claim was filed |
| Serial No | Link | Car's serial number |
| Item Code/Name | Link | Car item reference |
| Issue | Rich Text | Description of the problem |
| Warranty Status | Select | Active / Expired |
| Expiry Date | Date | Warranty expiration |

### Warranty Certificate
Tracks warranty terms and coverage for each sold vehicle.

---

## Warranty Claim Flow

```mermaid
graph TD
    A[Customer Reports Issue] --> B["New Claim (642)"]
    B --> C["In Review (11)"]
    C --> D{Decision}
    D -->|Covered| E["Document Upload (1)"]
    D -->|Not Covered| F[Claim Rejected]
    E --> G["Pricing (1)"]
    G --> H["Closed - Pending Payment (16)"]
    H --> I[Payment Processed]
    I --> J[Claim Resolved]
```

---

## Integration Points

| System | Connection |
|--------|-----------|
| **Ta7akum Admin** | Warranty status visible in order management |
| **Syarah Frontend** | Customer may initiate warranty claims via support |
| **Workshop** | Warranty repairs executed through workshop work orders |
| **Sales** | Linked to original Sales Order and delivered car |
