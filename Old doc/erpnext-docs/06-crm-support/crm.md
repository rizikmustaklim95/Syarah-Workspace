# CRM (Customer Relationship Management)

> Manages leads, deals, contacts, and customer interactions using both Frappe CRM and a custom Syarah CRM module.

## Workspace: Frappe CRM

**URL:** `/app/frappe-crm`

### Key Shortcuts

| Shortcut | Count | Description |
|----------|-------|-------------|
| Leads | 1 | Sales leads |
| Deals | 0 | Active deals |
| Organizations | 0 | Company contacts |
| Contacts | 95,369 | All contact records |
| SLA | 0 | Service level agreements |
| Assignment Rules | 17 | Auto-assignment rules |

### Configuration (Meta)

| Setting | Count | Description |
|---------|-------|-------------|
| Lead Statuses | 6 | Status workflow for leads |
| Deal Statuses | 9 | Status workflow for deals |
| Lead Sources | 13 | Where leads come from |
| Industries | 54 | Industry categories |
| Territories | 1 | Geographic territories |
| Communication Statuses | 2 | Communication tracking states |

### Portal
- **CRM Portal Page** — External-facing CRM portal

---

## Dual CRM Architecture

The platform uses two CRM systems:

| System | Module | Purpose |
|--------|--------|---------|
| **Frappe CRM** | `FCRM` | Standard CRM for leads and deals |
| **Syarah CRM** | `syarh_crm` | Custom CRM for car-specific workflows |
| **FCRM Sourcing** | `FCRM_SOURCING` | CRM integrated with car sourcing |

### FCRM Sourcing Doctypes
| Doctype | Purpose |
|---------|---------|
| CRM Deal | A potential car deal |
| CRM Lead | Incoming lead/prospect |
| CRM Contact | Contact information |
| CRM Task | Tasks within CRM workflow |
| Syarah Sourcing Settings | Configuration for sourcing CRM |

---

## Call Center Integration

| Doctype | Purpose |
|---------|---------|
| `Five9 Calls` | Integration with Five9 cloud contact center |
| `Five9 Doctypes` | Doctype mapping for Five9 |
| `Call Logs` | Call activity records |
| `Inspector Call` | Calls related to car inspections |
| `Communication Log` | All communication activity |

---

## Integration Points

| System | Connection |
|--------|-----------|
| **Zoho** | Items have `Sync With ZOHO` flag for CRM data exchange |
| **Five9** | Cloud call center integration for phone interactions |
| **Ta7akum** | Customer contacts sync between systems |
| **Syarah Frontend** | Customer sign-ups fed into CRM contacts |
