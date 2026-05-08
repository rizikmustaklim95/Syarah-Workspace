# Rejected Cars Report

> **What it is**: A report showing cars that were **rejected during the sourcing process** — cars that Syarah evaluated but decided not to buy, along with the rejection reasons.

---

## Table of Contents

1. [What This Report Shows](#1-what-this-report-shows)
2. [Why Cars Get Rejected](#2-why-cars-get-rejected)
3. [How This Fits Into the Sourcing Pipeline](#3-how-this-fits-into-the-sourcing-pipeline)
4. [Key Information Per Rejected Car](#4-key-information-per-rejected-car)
5. [Business Value](#5-business-value)

---

## 1. What This Report Shows

When Syarah evaluates a car for purchase (through "Sell to Syarah" or dealer sourcing), not every car passes. This report tracks all cars that were **inspected or evaluated but rejected**. It preserves the reasons so management can:

- Understand rejection patterns
- Adjust sourcing criteria
- Identify quality issues with specific dealers
- Track inspector consistency

---

## 2. Why Cars Get Rejected

Common rejection reasons fall into these categories:

| Category | Examples |
|----------|---------|
| **Mechanical** | Engine problems, transmission issues, excessive wear |
| **Body/Paint** | Accident damage, repainted panels, rust, structural damage |
| **Documentation** | Missing registration, lien on vehicle, ownership disputes |
| **Age/Mileage** | Car too old or mileage too high for Syarah's criteria |
| **Price** | Seller's asking price too high relative to market value |
| **Market Fit** | Low demand for the make/model in current market |

---

## 3. How This Fits Into the Sourcing Pipeline

```
Sell Request / Dealer Offer
    │
    ▼
Eligible? (Config check)
    │
    ├── YES → Sourcing agent reviews
    │         │
    │         ├── Approved → Schedule inspection
    │         │               │
    │         │               ├── Passes inspection → Purchase car
    │         │               └── Fails inspection → ❌ REJECTED (appears here)
    │         │
    │         └── Declined without inspection → ❌ REJECTED (appears here)
    │
    └── NO → Not forwarded (does NOT appear here)
```

---

## 4. Key Information Per Rejected Car

| Field | Description |
|-------|-------------|
| **Car** | Make, model, year, trim |
| **Seller** | Name and phone of the person who offered the car |
| **City** | Where the car is located |
| **Rejection Reason** | Why the car was rejected (categorized) |
| **Rejected By** | Which inspector or agent made the decision |
| **Rejection Date** | When the car was rejected |
| **Inspection Details** | If inspected — link to the inspection report |
| **Notes** | Free-text notes from the rejecting agent |

---

## 5. Business Value

| Use Case | How This Report Helps |
|----------|----------------------|
| **Quality trends** | Are we rejecting more cars from certain dealers? → Address quality with that dealer |
| **Criteria calibration** | Too many rejections for "price too high"? → Adjust the market pricing algorithms |
| **Inspector auditing** | Is one inspector rejecting significantly more than others? → Check consistency |
| **Market intelligence** | Which makes/models are we rejecting most? → Adjust sourcing focus |
| **Volume tracking** | Rejection rate over time → Are sourcing leads getting better or worse? |

---

> **Parent**: [← Cars Admin](../README.md)
