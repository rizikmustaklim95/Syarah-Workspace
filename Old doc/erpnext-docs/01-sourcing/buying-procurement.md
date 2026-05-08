# Buying & Procurement

> Standard ERPNext buying module extended with Syarah-specific procurement workflows for car purchasing, supplier management, and logistics tracking.

## Workspace: Buying

**URL:** `/app/buying`

### Sections & Links

#### Purchasing
| Link | Description |
|------|-------------|
| Material Request | Internal requests for materials/parts |
| Request for Quotation | RFQs sent to suppliers |
| Supplier Quotation | Responses from suppliers |
| Purchase Order | Confirmed purchase orders |
| Purchase Receipt | Goods receipt confirmation |
| Purchase Invoice | Supplier invoices |

#### Supplier Management
| Link | Description |
|------|-------------|
| Supplier | Supplier master records |
| Supplier Group | Grouping suppliers by category |
| Supplier Scorecard | Supplier performance tracking |
| Scorecard Variables | Performance metrics |
| Scorecard Criteria | Evaluation criteria |
| Scorecard Standings | Current supplier ratings |

#### Reports
| Report | Description |
|--------|-------------|
| Procurement Tracker | Track procurement lifecycle |
| Items to Order and Receive | Outstanding orders |
| Supplier-Wise Sales Analytics | Sales by supplier |
| Purchase Analytics | Purchase trends |

#### Syarah Custom Reports
| Report | Description |
|--------|-------------|
| Purchased Cars Pending Shipping | Cars bought but not yet shipped |
| Tanazul Letters | Ownership transfer documents |
| Shipping Tracking | Track car shipment status |

---

## Car Procurement Flow

```mermaid
graph LR
    A[Fleet Deal / Individual Request] --> B[Purchase Requisition]
    B --> C[Purchase Order]
    C --> D[Purchase Receipt]
    D --> E[Purchase Invoice]
    E --> F[Stock Entry - Car in Warehouse]
    F --> G[Car Pricing Pipeline]
```

---

## Key Entity: Supplier
Suppliers in ERPNext represent car dealers, auction houses, and individual sellers. Each supplier has:
- Scorecard for performance tracking
- Linked Purchase Orders and Invoices
- Evaluation logs for quality assessment
