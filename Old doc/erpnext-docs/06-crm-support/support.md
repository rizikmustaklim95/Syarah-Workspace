# Support

> Standard ERPNext support module for issue tracking, SLAs, and maintenance visit scheduling.

## Workspace: Support

**URL:** `/app/support`

### Shortcuts
| Shortcut | Count | Description |
|----------|-------|-------------|
| Issue | 0 assigned | Support tickets |
| Maintenance Visit | — | Scheduled maintenance |
| Service Level Agreement | — | SLA definitions |

### Sections

#### Issues
| Link | Description |
|------|-------------|
| Issue | Support tickets |
| Issue Type | Categories of issues |
| Issue Priority | Priority levels |

#### Maintenance
| Link | Description |
|------|-------------|
| Maintenance Schedule | Planned maintenance calendar |
| Maintenance Visit | On-site visit records |

#### SLA
| Link | Description |
|------|-------------|
| Service Level Agreement | SLA definitions with response/resolution targets |

#### Warranty
| Link | Description |
|------|-------------|
| Warranty Claim | Customer warranty claims |
| Serial No | Serial number tracking |

#### Settings & Reports
| Link | Description |
|------|-------------|
| Support Settings | Module configuration |
| First Response Time for Issues | SLA compliance report |

---

## Custom Issue Type Configuration

The `Issue Type Applicable Sales Order Step Blocks` doctype suggests that support issues can be mapped to specific steps in the car sales process, enabling targeted resolution workflows.

---

## Integration Points

| System | Connection |
|--------|-----------|
| **Syarah Frontend** | Customer support requests via contact forms |
| **Workshop** | Maintenance visits linked to workshop work orders |
| **Warranty** | Warranty claims trigger support workflows |
| **Five9** | Support calls tracked via call center integration |
