# Sales Orders

> Sales orders are the central transactional document linking ERPNext to Ta7akum and Mazad — every car sale flows through this doctype.

## Workspace: Selling

**URL:** `/app/selling`

### Key Sections

#### Quick Access
- Item availability status
- Sales Orders to deliver
- Sales Analytics dashboard

#### Selling Masters
| Link | Description |
|------|-------------|
| Customer | Customer master records |
| Quotation | Price quotes before order |
| Sales Order | Confirmed car sales |
| Sales Invoice | Billing documents |
| Blanket Order | Framework agreements |

#### Point of Sale (POS)
| Link | Description |
|------|-------------|
| POS Profile | POS terminal configurations |
| POS Settings | Global POS settings |
| POS Opening/Closing Entry | Shift management |

#### Items & Pricing
| Link | Description |
|------|-------------|
| Product Bundle | Bundled offerings |
| Promotional Scheme | Promotions engine |
| Pricing Rule | Dynamic pricing rules |
| Coupon Code | Discount coupons |

#### Reports
| Report | Description |
|--------|-------------|
| Sales Funnel | Conversion funnel analytics |
| Customer Acquisition and Loyalty | Customer lifecycle metrics |
| Inactive Customers | Churn identification |
| Sales Person-wise Summary | Sales team performance |

---

## Sales Order — Detailed Fields

The Sales Order is heavily customized with Syarah-specific integration fields:

### Standard Fields
| Field | Type | Description |
|-------|------|-------------|
| Customer Name | Link | Buyer's name |
| Tax ID | Data | Customer's tax registration |
| Order Type | Select | Sales / Maintenance |
| Transaction Date | Date | Order creation date |
| Delivery Date | Date | Expected delivery |
| Grand Total | Currency (SAR) | Order value |
| Status | Select | Draft → To Deliver and Bill → Completed / Overdue |
| % Delivered | Percent | Delivery progress |
| % Amount Billed | Percent | Billing progress |

### 🔗 Integration Fields (Critical)
| Field | Type | Description |
|-------|------|-------------|
| **Ta7akum Order Id** | Data | Links to order in Ta7akum admin (e.g., `911351`) |
| **Ta7akum Order Type** | Select | Finance, Cash, etc. |
| **Ta7akum completed** | Check | Whether fully processed in Ta7akum |
| **Mazad ID** | Data | Links to auction lot in Mazad platform |
| **Dealer Subscription** | Check | Whether this is a dealer subscription sale |

### Items Table
Car items follow the naming convention:
```
CAR-[YEAR]-[ID]: [Make] [Model] [Year] - [Ta7akum Order ID]
```
Example: `CAR-2024-12345: Toyota Camry 2024 - 911351`

---

## Sales Order Flow

```mermaid
graph TD
    A[Customer Places Order] --> B{Source}
    B -->|Syarah.com| C[Online Sale]
    B -->|Mazad Auction| D[Auction Won]
    B -->|Dealer| E[Dealer Subscription]
    C --> F[Sales Order Created in ERPNext]
    D --> F
    E --> F
    F --> G[Ta7akum Order Id Linked]
    G --> H[Delivery Note]
    H --> I[Sales Invoice]
    I --> J[Payment Entry]
    J --> K[Completed]
```

---

## Integration with Ta7akum

Every Sales Order maps 1:1 to a Ta7akum Order via the `Ta7akum Order Id` field. This enables:
- **Order tracking** across both systems
- **Status sync** — changes in ERPNext reflect in Ta7akum
- **Financial reconciliation** — invoicing in ERPNext matches Ta7akum records
- **Activity logs** show automated updates to `Order ID` and `Order Link` (e.g., `http://qa.ta7akum.com/new-online-finance...`)
