# Spare Parts

> Manages spare parts procurement, inventory tracking, and issuance for car workshop operations.

## Workspace: Spare Parts

**URL:** `/app/spare-parts`

### Dashboard

| Shortcut | Count | Description |
|----------|-------|-------------|
| In Progress Requests | 86 | Active parts requests |
| In Progress Purchases | 73 | Parts being procured |
| Car Work Orders | 960 | Work orders consuming parts |
| Parts Received | 12 | Recently received parts |

### Charts & Reports
| Item | Description |
|------|-------------|
| Spare Parts Stock (Chart) | Visual of parts inventory levels |
| Spare Parts Stock (Report) | Detailed parts inventory report |

---

## How It Works

1. **Request**: A work order creates a parts request
2. **Procurement**: If not in stock, a purchase is initiated
3. **Receiving**: Parts arrive and are logged
4. **Issuance**: Parts are issued to specific car work orders
5. **Tracking**: Stock levels and consumption tracked

---

## Integration
- **Workshop**: Parts are consumed by Car Work Orders
- **Buying**: Parts procurement follows standard ERPNext purchasing flow
- **Stock**: Parts inventory managed through ERPNext stock module
