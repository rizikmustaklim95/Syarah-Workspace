# Content Team -- Metric Tree

> **Focus Metric**: Monthly Vehicles Posted at >=95% Accuracy
> **Guardrail**: Content-Related Return Rate
> **Owner**: Content Team Lead
> **Ladder**: Accurate listings + fast pipeline -> Vehicle matches expectation -> Higher retention + 5-star rating -> North Star
> **Platforms**: Ta7akum, Syarah Ops, ERPNext

---

## How This Team Affects the North Star

The Content Team controls **what the customer sees before buying** and **what they find when the car arrives**. If the listing accurately represents the vehicle (condition, specs, photos), the customer keeps it past the 10-day trial (retention). If not, the car is returned -- a lost North Star unit.

Content also owns **vehicle inspection**, which is the source of truth for car condition. Pipeline throughput determines how fast purchased cars become browsable inventory. The team has dual impact:

1. **Quality** (accuracy) -> Retention Rate -> North Star
2. **Speed** (pipeline throughput) -> Inventory availability -> Order Volume -> North Star

Revenue and GP are tracked as business outcome guardrails, not the focus. The Content Team's job is to maximize vehicles posted accurately, which feeds retention and 5-star ratings.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Operational Inputs"]
        INSPECTOR_CAP["Inspector Capacity per City"]
        PHOTOGRAPHER_CAP["Photographer Capacity"]
        INSPECT_TIME["Inspection Time per Vehicle"]
        PHOTO_TIME["Photography Time per Vehicle"]
        SPEC_ENTRY["Spec Entry Time\n(Manual + VIN Lookup)"]
        MODERATION_TIME["Moderation Review Time"]
        TRIM_TEMPLATES["Trim Template Coverage"]
    end

    subgraph L2["L2 -- Quality & Throughput"]
        INSPECT_ACCURACY["Inspection Accuracy\n(Condition vs Reality)"]
        PHOTO_QUALITY["Photo Quality Score\n(Count, 360, Lighting)"]
        SPEC_COMPLETENESS["Spec Completeness Rate"]
        PIPELINE_SPEED["Avg Time: Received -> Live\n(Content Pipeline Time)"]
        MODERATION_PASS["Moderation First-Pass Rate"]
    end

    subgraph L1["L1 -- Outputs"]
        LISTING_ACCURACY["Listing vs Reality Match\n(Return Reason Proxy)"]
        MONTHLY_POSTED["Monthly Posted Vehicles"]
        CONTENT_IMPACT["Content-Driven\nView -> Checkout CR"]
    end

    subgraph C2B["C2B Inspection Funnel"]
        C2B_INSPECTIONS["Sell-Your-Car\nInspections Performed"]
        C2B_CONVERSION["Inspection-to-Offer\nConversion Rate"]
    end

    subgraph FM["Focus Metric"]
        CONTENT_FM["Monthly Vehicles Posted\nat >=95% Accuracy"]
    end

    subgraph GR["Guardrail"]
        GUARDRAIL["Content-Related Return Rate"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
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

    LISTING_ACCURACY --> GUARDRAIL

    INSPECTOR_CAP --> C2B_INSPECTIONS
    C2B_INSPECTIONS --> C2B_CONVERSION
    C2B_CONVERSION -.-> CONTENT_FM

    CONTENT_FM --> NORTH_STAR
    GUARDRAIL -.->|must stay low| NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Inspection Accuracy** | % cars where delivered condition matches inspection report | >= 95% | RED |
| **Avg Time: Received -> Live** | Days from warehouse receipt to posted on website (Content portion of Time-to-Live) | -- | RED |
| **Photo Count per Vehicle** | Average photos per listing (incl. 360) | -- | YELLOW |
| **Monthly Posted Vehicles** | New listings posted per month | -- | RED |
| **Content-Related Return Rate** | % returns citing "not as described" (GUARDRAIL) | -- | RED |
| **C2B Inspections Performed** | Sell-Your-Car inspections completed per month | -- | YELLOW |
| **Inspection-to-Offer Conversion** | % of C2B inspections resulting in a purchase offer | -- | YELLOW |

---

## Bridging Formula: Time-to-Live

```
Time-to-Live = Purchasing Lead Time + Warehouse Check-in + Workshop Prep + Content Pipeline Time
               (Purchasing)           (Warehouse)           (Workshop)      (Content) <-- THIS TEAM

Content Pipeline Time = Inspection + Photography + Spec Entry + Moderation

Impact: Shorter Content Pipeline Time -> Shorter Time-to-Live -> More inventory available
        -> More orders -> More retained 5-star orders (North Star)
```

---

## C2B Inspection Funnel (Sell-to-Syarah)

```
Sell-Your-Car Starts (134K/mo)
    |
    v
Inspections Performed  <-- Content Team inspectors
    |
    v
Offers Made            <-- Purchasing Team pricing
    |
    v
Offers Accepted        <-- Purchasing Team negotiation
    |
    v
Vehicles Purchased     <-- Additional supply channel

Content Team owns: Inspections Performed + Inspection-to-Offer Conversion Rate
Purchasing Team owns: Offer pricing + acceptance rate
```

---

## Cross-Team Dependencies

| Direction | Team | Relationship | Impact on North Star |
|-----------|------|-------------|---------------------|
| FROM | Purchasing | Purchased vehicles = pipeline volume | No cars to list = no orders = no North Star |
| FROM | Warehouse | Vehicles checked-in = when pipeline starts | Delay here = delay to live listing |
| FROM | Workshop | Vehicles prepped/polished = must be ready before photography | Photography blocked until prep complete |
| TO | Shopping | Posted listings quality = inventory volume + View->Checkout CR | More accurate listings = more conversions = more orders |
| TO | Returns | Inspection accuracy = return rate from expectation mismatch | Poor accuracy = more returns = fewer retained orders |

---

## How Focus Metric Connects to North Star

```
Monthly Vehicles Posted at >=95% Accuracy
    |
    |--> Accuracy (>=95%) --> Listing matches reality
    |       --> Customer keeps car past 10-day trial (Retention Rate UP)
    |       --> Customer rates 5 stars (5-star Rate UP)
    |       --> North Star UP
    |
    |--> Volume (Monthly Posted) --> More inventory on website
            --> More orders (Order Volume UP)
            --> More retained 5-star orders
            --> North Star UP
```
