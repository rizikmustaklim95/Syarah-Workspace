# Vehicle Returns

> Manages the complete vehicle return process — from customer request through inspection, resolution, and refund/compensation.

## Workspace: Returns

**URL:** `/app/returns`

### Returns Process Pipeline

| Stage | Count | Description |
|-------|-------|-------------|
| New Requests | 252 | Newly submitted return requests |
| Waiting Customer Drop Off | 73 | Customer scheduled to deliver car |
| Pending Shipping | 47 | Car needs pickup/shipping |
| In Inspection | 58 | Car being inspected at workshop |
| Ownership Transfer | 67 | Registration transfer in progress |
| Refunding | 29 | Refund being processed |

### Issue Resolution Pipeline

| Stage | Count | Description |
|-------|-------|-------------|
| Referred To Workshop | 10 | Car sent to workshop for fixes |
| Repairing | 12 | Under repair |
| Pending Cash Compensation | 3 | Customer compensation pending |
| Confirm Resolution | 6 | Awaiting confirmation |

### Reports
| Report | Description |
|--------|-------------|
| Return Requests In Progress | Active returns |
| Return Tasks Report | Task assignments |
| Completed Requests | Finished returns |

---

## Workshop Request (Return Order) Doctype

The return process uses the `Workshop Request` doctype with the following structure:

### Tabs
| Tab | Contents |
|-----|----------|
| **Details** | Customer info, return reason, notes |
| **More Info** | Additional metadata |
| **Inspection** | Inspection results and photos |
| **Tasks** | Assigned tasks and workflow |
| **Compensation Details** | Compensation type and amount |

### Key Fields
| Field | Type | Description |
|-------|------|-------------|
| Customer Mobile | Data | Customer's phone number |
| Customer Language | Select | AR/EN |
| Sales Invoice | Link | Original sales document |
| Return Reason | Text | Why customer is returning |
| Customer Notes | Text | Additional customer comments |
| Customer Photos | Attach | Photos provided by customer |
| Odometer Photo | Attach | Current odometer reading |
| Inspection Done | Check | Whether inspection is complete |
| Status | Select | New Request → Waiting Drop Off → In Inspection → ... → Completed |

---

## Return Process Flow

```mermaid
graph TD
    A[Customer Requests Return] --> B["New Request (252)"]
    B --> C{Logistics}
    C -->|Customer Delivers| D["Waiting Drop Off (73)"]
    C -->|Pickup Needed| E["Pending Shipping (47)"]
    D --> F["In Inspection (58)"]
    E --> F
    
    F --> G{Inspection Result}
    G -->|Return Approved| H["Ownership Transfer (67)"]
    G -->|Issue Found| I["Referred To Workshop (10)"]
    
    H --> J["Refunding (29)"]
    J --> K[Completed]
    
    I --> L["Repairing (12)"]
    L --> M["Pending Compensation (3)"]
    M --> N["Confirm Resolution (6)"]
    N --> K
```

---

## Integration Points

| System | Connection |
|--------|-----------|
| **Ta7akum Admin** | Return requests may originate from Ta7akum order management |
| **Syarah Frontend** | Customers may initiate returns via their account |
| **Workshop** | Returns requiring repair go through the workshop system |
| **Accounting** | Refunds create credit notes and payment entries |
| **Stock** | Returned cars re-enter inventory |
