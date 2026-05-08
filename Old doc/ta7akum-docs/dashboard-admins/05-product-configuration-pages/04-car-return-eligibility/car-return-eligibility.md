# Car Return Eligibility

> **What it is**: Define **rules for when a car return is allowed** — the business logic that determines whether a customer can return a purchased car.

---

## Rule Dimensions

Each rule is defined by a unique combination of three factors:

| Dimension | Options |
|-----------|---------|
| **Order Condition** | New car / Used car |
| **Order Type** | Cash / Finance |
| **Ownership Status** | Before ownership transfer / After ownership transfer |

> **Important**: Each combination of these three values must be unique — no duplicate rules allowed.

---

## What Gets Configured Per Rule

| Setting | Description |
|---------|-------------|
| **Return Window** | How many days after delivery the customer can return |
| **Mileage Limit** | Maximum km the customer can drive and still return |
| **Restocking Fee** | Fee charged for processing the return (if any) |
| **Condition Requirements** | Car must be returned in same condition |
| **Exclusions** | Conditions that void the return right |

---

## Change Logging

Every change to return eligibility rules is **fully logged** (field-by-field):
- What was changed
- Old value → New value
- Who made the change
- When it was made

This ensures accountability since return policy changes have significant financial impact.

---

## Access Control

> Requires **Product Administrator Configurations** role.

---

> **Parent**: [← Product Configuration](../product-configuration-pages.md)
