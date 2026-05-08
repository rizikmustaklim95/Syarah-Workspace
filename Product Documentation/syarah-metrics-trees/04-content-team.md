# 📸 Content Team — Metric Tree

> **Focus Metric**: Listing Accuracy & Pipeline Throughput
> **Ladder**: Accurate listings + fast pipeline → Vehicle matches expectation → Higher ⭐ rating → Revenue
> **Platforms**: Ta7akum, Syarah Ops, ERPNext

---

## How This Team Affects Revenue

The Content Team controls **what the customer sees before buying** and **what they find when the car arrives**. If the listing accurately represents the vehicle (condition, specs, photos), the customer keeps it. If not, it's returned. They also own **vehicle inspection**, which is the source of truth for car condition. Pipeline throughput determines how fast purchased cars become browsable inventory.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]
        INSPECTOR_CAP["Inspector Capacity per City"]
        PHOTOGRAPHER_CAP["Photographer Capacity"]
        INSPECT_TIME["Inspection Time per Vehicle"]
        PHOTO_TIME["Photography Time per Vehicle"]
        SPEC_ENTRY["Spec Entry Time\n(Manual + VIN Lookup)"]
        MODERATION_TIME["Moderation Review Time"]
        TRIM_TEMPLATES["Trim Template Coverage"]
    end

    subgraph L2["L2 — Quality & Throughput"]
        INSPECT_ACCURACY["Inspection Accuracy\n(Condition vs. Reality)"]
        PHOTO_QUALITY["Photo Quality Score\n(Count, 360°, Lighting)"]
        SPEC_COMPLETENESS["Spec Completeness Rate"]
        PIPELINE_SPEED["Avg Time: Received → Live"]
        MODERATION_PASS["Moderation First-Pass Rate"]
    end

    subgraph L1["L1 — Outputs"]
        LISTING_ACCURACY["Listing vs. Reality Match\n(Return Reason Proxy)"]
        MONTHLY_POSTED["Monthly Posted Vehicles"]
        CONTENT_IMPACT["Content-Driven\nView→Checkout CR"]
    end

    subgraph NSM["Focus Metric"]
        CONTENT_FM["Listing Accuracy &\nPipeline Throughput"]
    end

    INSPECTOR_CAP --> INSPECT_ACCURACY
    INSPECT_TIME --> PIPELINE_SPEED
    PHOTOGRAPHER_CAP --> PIPELINE_SPEED
    PHOTO_TIME --> PIPELINE_SPEED
    SPEC_ENTRY --> PIPELINE_SPEED
    MODERATION_TIME --> PIPELINE_SPEED
    TRIM_TEMPLATES --> SPEC_COMPLETENESS

    INSPECT_ACCURACY --> LISTING_ACCURACY
    PHOTO_QUALITY --> CONTENT_IMPACT
    SPEC_COMPLETENESS --> CONTENT_IMPACT
    PIPELINE_SPEED --> MONTHLY_POSTED
    MODERATION_PASS --> MONTHLY_POSTED

    LISTING_ACCURACY --> CONTENT_FM
    MONTHLY_POSTED --> CONTENT_FM
    CONTENT_IMPACT --> CONTENT_FM
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Inspection Accuracy** | % cars where delivered condition matches inspection report | ≥ 95% | 🔴 |
| **Avg Time: Received → Live** | Days from warehouse receipt to posted on website | — | 🔴 |
| **Photo Count per Vehicle** | Average photos per listing | — | 🟡 |
| **Monthly Posted Vehicles** | New listings posted per month | — | 🔴 |
| **Content-Related Return Rate** | % returns citing "not as described" | — | 🔴 |

---

## Cross-Team Dependencies

| From Team | Input | Impact |
|-----------|-------|--------|
| Purchasing | Purchased vehicles | Volume feeding into pipeline |
| Warehouse | Vehicles checked-in | When content pipeline can start |
| Workshop | Vehicles prepped/polished | Must be ready before photography |
| **→ Shopping** | Posted listings, quality | Inventory volume + View→Checkout CR |
| **→ L/O** | Inspection accuracy | Return rate from expectation mismatch |
