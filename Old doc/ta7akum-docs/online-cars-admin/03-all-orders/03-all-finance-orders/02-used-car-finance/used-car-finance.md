# Used Car Finance Orders

> **What it is**: Finance orders for **pre-owned cars** — customers buying a used car using bank financing, with additional requirements around car condition and valuation.

---

## Additional Requirements vs. New Car Finance

Used car finance orders have extra steps because banks need assurance about the car's value and condition:

| Extra Step | Purpose |
|------------|---------|
| **Inspection required** | NAAA grade must meet bank's minimum threshold |
| **Valuation report** | Car must be valued to determine max financed amount |
| **Age limit** | Most banks won't finance cars older than 5-7 years |
| **Mileage limit** | Banks set maximum acceptable mileage |
| **Condition photos** | Banks may require interior/exterior photos for review |

---

## The Lifecycle

Same as New Car Finance, but with additional early steps:

```
Inspection complete + NAAA grade ≥ bank minimum?
    │
    ├── YES → Proceed with finance application
    │         (same flow as new car finance)
    │
    └── NO → Cannot finance this car
              ├── Customer can buy cash instead
              └── OR find a different car
```

---

## Agent Assignment

Used car finance orders use **Finance Auto-Assign Agents (Used)** rules — specialized agents who understand used car banking requirements.

---

> **Parent**: [← All Finance Orders](../all-finance-orders.md)
