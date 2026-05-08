# Car Pricing

> Dedicated workspace for price evaluation and adjustment of cars in inventory before publishing to Syarah.com.

## Workspace: Car Pricing

**URL:** `/app/car-pricing`

### Shortcuts

| Shortcut | Count | Description |
|----------|-------|-------------|
| Car Pricing Evaluator | 5 | Active pricing evaluations |
| Car Pricing Evaluator Bulk Adjustment | 40 | Batch price adjustments |

### Dashboard Cards

| Card | Count | Description |
|------|-------|-------------|
| Cars Needs Review | 4 | Cars flagged for pricing review |
| Most Rejected Cars | 0 | Cars rejected multiple times (pricing issues) |

---

## Key Doctypes

### Car Pricing Evaluator
**Module:** `syarahconnector`

A form used by pricing evaluators to set or adjust car prices based on market conditions.

**Related Doctypes:**
- `Car Pricing Evaluator Adjustment Reason` — Why a price was changed
- `Car Pricing Evaluator Bulk Adjustment` — Batch updates
- `Car Pricing Evaluator Bulk Adjustment Cars` — Cars in a batch update
- `Car Pricing Evaluator Configurations` — Pricing rules
- `Car Pricing Evaluator Criteria` — Evaluation criteria
- `Car Pricing Evaluator Criteria Types` — Types of criteria
- `Car Pricing Evaluator Log` — Audit trail
- `Car Pricing Evaluator Prices` — Price history

### Car Pricing Config
Global configuration for the pricing engine.

---

## Pricing Flow

```mermaid
graph TD
    A[Car Enters Inventory] --> B[Auto-Pricing Engine]
    B --> C{Price Acceptable?}
    C -->|Yes| D[Price Set]
    C -->|No| E[Needs Review 4]
    E --> F[Evaluator Reviews]
    F --> G[Adjusted Price]
    G --> D
    D --> H[Publishing Pipeline]
```

## Integration Points
- **Syarah Frontend**: Published price appears on car listing
- **Ta7akum Admin**: Pricing visible in order management
- **Selling Module**: Price feeds into Sales Order item rates
