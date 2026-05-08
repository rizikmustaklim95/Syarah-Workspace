# Payments

> Covers payment processing, outward payment requests, payables/receivables management, and payment reconciliation.

## Payment Requesting Workspace

**URL:** `/app/payment-requesting`

### Shortcuts
| Shortcut | Count | Description |
|----------|-------|-------------|
| Outward Payment Request | 498 | Requests for payments to vendors |
| Outward Payment Request Overview | — | Dashboard view |

### Sections
| Section | Description |
|---------|-------------|
| Requested Payments | Active payment requests |
| Scheduled Payments | Upcoming scheduled payments |
| Scheduled Today | Payments due today |

---

## Payables Workspace

**URL:** `/app/payables`

### Shortcuts
- Purchase Invoice, Payment Entry, Journal Entry, Accounts Payable

### Key Reports
| Report | Description |
|--------|-------------|
| Accounts Payable | Outstanding vendor balances |
| Accounts Payable Summary | Aging summary |
| Purchase Register | All purchase invoices |
| Item-wise Purchase Register | Purchases by item |
| Purchase Order Analysis | PO trends |
| Received Items To Be Billed | Goods received, invoice pending |
| Supplier Ledger Summary | Per-supplier financial summary |

---

## Receivables Workspace

**URL:** `/app/receivables`

### Shortcuts
- Sales Invoice, POS Invoice, Payment Entry, Journal Entry, Accounts Receivable, Cost Center

### Key Sections
| Section | Links |
|---------|-------|
| Invoicing | Sales Invoice, Customer |
| Payments | Payment Entry, Payment Request, Payment Reconciliation, Payment Gateway Account |
| Dunning | Dunning, Dunning Type (overdue payment reminders) |
| Reports | Accounts Receivable, Sales Register, Delivered Items To Be Billed |

---

## Key Custom Doctypes

| Doctype | Purpose |
|---------|---------|
| `Outward Payment Request` | Custom payment request for vendor payments |
| `Outward Payment Request Details` | Line items in a payment request |
| `Outward Payment Request Adjustment Details` | Adjustments/corrections |
| `Scheduled Payments` | Pre-scheduled payment calendar |
| `Customer Payment Requests` | Customer-initiated payment requests |
| `Payment Method` | Syarah payment method definitions |
| `Syarah Payment Method` | Custom payment method mapping |
| `Moyasar Payment` | Integration with Moyasar payment gateway |
| `Payment Promise` | Payment commitments tracking |
| `Payment Rejection Criteria` | Rules for auto-rejecting payments |

---

## Payment Integration

```mermaid
graph TD
    A[Customer Order on Syarah.com] --> B[Payment via Moyasar]
    B --> C[Payment Entry in ERPNext]
    C --> D[Reconciliation with Sales Invoice]
    
    E[Car Purchase from Supplier] --> F[Outward Payment Request]
    F --> G[Approval Workflow]
    G --> H[Payment Entry]
    H --> I[Reconciliation with Purchase Invoice]
```
