# Cars Publishing Pipeline

> Tracks the journey of a purchased car from receival to being posted on Syarah.com — the critical last-mile before a car becomes visible to customers.

## Workspace: Cars Publishing

**URL:** `/app/cars-publishing`

### Pipeline Dashboard

| Stage | Count | Description |
|-------|-------|-------------|
| Published Yesterday | 0 | Cars posted on the previous day |
| Pending Receival | 69 | Cars bought but not yet physically received |
| Pending Polish | 177 | Cars received, awaiting detailing/polish |
| Pending Photography | 58 | Polished cars awaiting photo shoot |
| Pending Posting | 39 | Cars photographed, ready to go live |

### Supporting Reports

| Report | Description |
|--------|-------------|
| Purchased Cars Pending Shipping | Cars awaiting transport |
| Cars Pending Accounting | Cars requiring financial processing |

---

## Pipeline Flow

```mermaid
graph LR
    A["Purchased Car"] --> B["Pending Receival (69)"]
    B --> C["Pending Polish (177)"]
    C --> D["Pending Photography (58)"]
    D --> E["Pending Posting (39)"]
    E --> F["Published on Syarah.com"]
```

Each stage has a responsible team:
1. **Receival** — Logistics team (car arrives at warehouse)
2. **Polish** — Workshop team (cleaning, minor touchups)
3. **Photography** — Photographer team (professional photos for listing)
4. **Posting** — Content/Publishing team (listing review & go-live)

---

## Car Publishing Tracking Doctype

**`Car Publishing Tracking`** — Tracks timestamps for each stage of the publishing pipeline per car. This data feeds the SLA monitoring in the Receiving & Publishing Tracking workspace.

---

## Integration with Syarah Frontend

When a car moves to "Published":
1. Car data syncs to Syarah.com via the `syarahconnector`
2. Photos, specs, pricing, and condition data appear on the car listing page
3. The `Sync With syarah` flag on the Item record controls this sync
4. Car becomes searchable/browsable on syarah.com
