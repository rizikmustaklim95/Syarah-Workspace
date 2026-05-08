# Auto-Assign Agents — Overview

> **What it is**: Configure the **automatic order assignment system** — rules that determine which agent handles each new order based on order type, car type, and agent availability.

---

## Why Auto-Assign?

When a new order comes in, it needs to be assigned to an agent immediately. Manual assignment creates delays. Auto-assign ensures:
- **Speed**: Orders are assigned instantly
- **Fair distribution**: Workload is balanced across agents
- **Specialization**: Orders go to agents with the right skills

---

## Assignment Pools

| # | Pool | Order Type |
|---|------|-----------|
| 01 | [Cash New](./01-auto-assign-agents-cash-new/auto-assign-agents-cash-new.md) | Cash orders for new cars |
| 02 | [Cash Used](./02-auto-assign-agents-cash-used/auto-assign-agents-cash-used.md) | Cash orders for used cars |
| 03 | [Business Orders](./03-auto-assign-business-orders/auto-assign-business-orders.md) | B2B/fleet orders |
| 04 | [Finance New](./04-finance-auto-assign-agents-new/finance-auto-assign-agents-new.md) | Finance orders for new cars |
| 05 | [Finance Used](./05-finance-auto-assign-agents-used/finance-auto-assign-agents-used.md) | Finance orders for used cars |
| 06 | [Back-Office / After-Sales](./06-backoffice-aftersales-auto-assign/backoffice-aftersales-auto-assign.md) | Post-sale and back-office tasks |

---

## Assignment Logic

```
New order arrives
    │
    ▼
System determines:
├── Order type → Cash or Finance?
├── Car type → New or Used?
    │
    ▼
Selects the matching agent pool
    │
    ▼
Within the pool:
├── Round-robin (equal distribution)
├── Weighted (skill-based priority)
├── Load-balanced (least orders first)
    │
    ▼
Agent assigned → Order appears in their My Queue
```

---

> **Parent**: [← Online Cars Admin](../README.md)
