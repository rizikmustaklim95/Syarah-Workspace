# Content & Syarah Ops — Ta7akum Modules

> **Team**: Content & Syarah Ops (Abu Rayyan — Sourcing, Ahmad Rabie — Moderation, Marwa — ERP Coordination)
> **Platform**: Ta7akum Admin Dashboard
> **Scope**: Active modules only

---

## Module Index

### Online Cars Admin
| Module | Description |
|--------|-------------|
| [All Cars](online-cars-admin/all-cars.md) | Master inventory listing — every car post with search, filter, create, edit, and export |
| [Pending Inventory](online-cars-admin/pending-inventory.md) | Content review queue — approve, reject, or delete car listings after photography/inspection |
| [Video & 360 Review](online-cars-admin/video-and-360-review.md) | Approve or reject 360° spin media (video review is paused) |

### Content

> See [Content README](content/README.md) for the full module index, including pages still pending documentation.

#### Sub-modules (subfolders)
| Sub-module | Description |
|------------|-------------|
| [Notification](content/notification/README.md) | Users Groups, Tokens Admin, Notification Configuration, Templates, History |
| [Car Image Management](content/car-image-management/README.md) | Image Category, Image Sides/Tags, Camera Configuration |
| [VIN Lookup (legacy + logs)](content/vin-lookup/README.md) | Makes, Models, Trim, Search, Search Log |

#### Top-level pages
| Module | Status | Description |
|--------|--------|-------------|
| [VIN Lookup (tool)](content/vin-lookup.md) | ✅ | User-facing single-VIN decode + search |
| [Sourcing By Dealer](content/sourcing-by-dealer.md) | ✅ | Track dealer inventory sourcing — cost, price, wakeel |
| [Appointment Sources](content/appointment-sources.md) | ✅ | Configure where inspection appointments come from |
| [Appointments List](content/appointments-list.md) | ✅ | View and manage all inspection appointments (shared with Customer Support) |
| [Content Team Performance](content/content-team-performance.md) | 📝 | Per-session moderator performance tracking (Ahmad Rabie) |
| [Background Removal Listing](content/background-removal-listing.md) | 📝 | Log of posts processed via CarCutter background removal |
| [Documents](content/documents.md) | 📝 ⛔ | Guideline documents inside Syarah Ops (Inactive) |
| [Deleted And Rejected Cars](content/deleted-and-rejected-cars.md) | 📝 | Logs from inspection / photographer / Ta7akum |
| [Reasons](content/reasons.md) | 📝 | Master list of dropdown reasons across Ta7akum and Syarah Ops |
| [Image Editor Configuration](content/image-editor-configuration.md) | 📝 | Configure image editor (e.g. Syarah watermark on car plates) |
| [Rejected Configuration Period](content/rejected-configuration-period.md) | 📝 | Auto-delete rejected posts after a configured period |
| [Photography Tasks](content/photography-tasks.md) | 📝 ⛔ | Photography task creation flow (Inactive — replaced by WhatsApp) |
| [Photography Tasks Submissions](content/photography-tasks-submissions.md) | 📝 | Submitted photography tasks from Syarah Ops |

### Cars Admin
| Module | Description |
|--------|-------------|
| [Inspections List](cars-admin/inspections-list.md) | Browse all completed inspections with V1/V2 details |
| [Rejected Cars Report](cars-admin/rejected-cars-report.md) | Report of all cars rejected during content review |

### Dealers Admin
| Module | Description |
|--------|-------------|
| [Dealer Admin](dealers-admin/dealer-admin.md) | Manage dealer accounts, subscriptions, and configurations |
| [Dealers Phones](dealers-admin/dealers-phones.md) | Manage dealer phone numbers and contact details |
| [Dealers Types](dealers-admin/dealers-types.md) | Configure dealer type categories |
| [Create Dealer](dealers-admin/create-dealer.md) | Create new dealer accounts |

### Site Settings
| Module | Description |
|--------|-------------|
| [Structured Data](site-settings/structured-data.md) | SEO structured data for car listings |
| [Specs Template](site-settings/specs-template.md) | Vehicle specification templates (Make/Model/Year/Trim) |
| [Colors Tool](site-settings/colors-tool.md) | Manage car color options |
| [Makers & Models Admin](site-settings/makers-and-models.md) | Manage Makes, Models, and Trims |
| [Cities Admin / Areas](site-settings/cities-admin/areas.md) | Manage city areas and zones |
| [Cities Admin / Sub-City](site-settings/cities-admin/sub-city.md) | Manage sub-cities within cities |
| [Car Shape Admin](site-settings/car-shapes.md) | Manage car body type shapes |
| [Wakalat Management](site-settings/wakalat-management.md) | Manage authorized dealer (wakeel) records per make |
| [Countries Admin](site-settings/countries-admin.md) | Manage country records |
| [Set Android Version](site-settings/set-android-version.md) | Configure minimum Android app version |

### Dashboard Admins
| Module | Description |
|--------|-------------|
| [Administrators Admins](dashboard-admins/administrators-admins.md) | Manage admin accounts, roles, and photographer assignments |
| [Service Logs](dashboard-admins/service-logs.md) | View ERP integration request/response logs |

### Inspection Module
| Module | Description |
|--------|-------------|
| [Users](inspection-module/users.md) | Manage inspector user accounts, branch/dealer assignments |
| [Inspection Branches](inspection-module/inspection-branches.md) | Configure inspection branch locations |
| [Inspection Comparison](inspection-module/inspection-comparison.md) | Compare inspection reports for purchasing decisions |

### Photographer Module
| Module | Description |
|--------|-------------|
| [Waiting List ERP](photographer-module/waiting-list-erp.md) | Photography tasks from ERP — "Polish Completed" vehicles |

### Content Dashboard (Microservice)

> See [Content Dashboard Overview](content-dashboard/README.md) for authentication, architecture, and the template hierarchy.

| Module | Description |
|--------|-------------|
| [Inspection Templates](content-dashboard/inspection/templates.md) | Configure inspection report templates |
| [Inspection Points](content-dashboard/inspection/inspection-points.md) | Define individual inspection checkpoints |
| [Inspection Groups](content-dashboard/inspection/inspection-groups.md) | Group inspection points into categories |
| [Inspection Damages](content-dashboard/inspection/inspection-damages.md) | Damage type definitions |
| [Inspection Severities](content-dashboard/inspection/inspection-severities.md) | Damage severity levels |
| [Inspection Finding Types](content-dashboard/inspection/inspection-finding-types.md) | Types of inspection findings |
| [Inspection Template Types](content-dashboard/inspection/inspection-template-types.md) | Template type categories |
| [Workshop Categories](content-dashboard/inspection/workshop-categories.md) | Workshop repair categories |
| [VIN Decoder](content-dashboard/vin-lookup/decoder.md) | VIN decoding via NHTSA |
| [VIN Search](content-dashboard/vin-lookup/search.md) | VIN search interface |
| [VIN Statistics](content-dashboard/vin-lookup/statistics.md) | VIN lookup analytics |
| [Validated VINs](content-dashboard/vin-lookup/validated-vins.md) | Database of validated VINs |

---

> **Last Updated**: May 2026
> ✅ = Documented &nbsp;&nbsp; 📝 = Pending documentation &nbsp;&nbsp; ⛔ = Module is Inactive in Ta7akum but kept here for historical reference
