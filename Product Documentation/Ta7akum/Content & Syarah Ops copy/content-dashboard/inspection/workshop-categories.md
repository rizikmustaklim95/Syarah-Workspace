# Workshop Categories

## What This Page Does

**Workshop Categories** define the types of repair/maintenance work that may be recommended based on inspection findings. When an inspector identifies a severe damage or issue, the system can recommend the car be sent to a specific workshop category for repair before being listed for sale.

---

## Workshop Category Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic category name |
| **Name (EN)** | English category name |
| **Status** | Active / Inactive |
| **Order** | Display order |

---

## Common Workshop Categories

| Category | Description |
|----------|-------------|
| **Body Shop** | Bodywork repairs (dents, panel replacement) |
| **Paint Shop** | Paint correction, full respray, touch-ups |
| **Mechanical** | Engine, transmission, suspension repairs |
| **Electrical** | Electrical system, wiring, sensor repairs |
| **Interior** | Upholstery, dashboard, trim repairs |
| **Detailing** | Deep cleaning, polishing, ceramic coating |
| **Tyres & Wheels** | Tyre replacement, wheel repair/alignment |
| **Glass** | Windshield, window replacement |

---

## How Workshop Categories Are Used

1. Inspector completes an inspection and identifies significant damages
2. Based on damage type and severity, a workshop category recommendation is generated
3. The recommendation appears in the inspection report
4. The Content & Syarah Ops team uses this to route the car to the appropriate workshop before publishing the listing

---

## Business Rules

1. **Recommendation Only** — Workshop categories are advisory; they don't automatically route cars
2. **Linked to Damage Assessment** — Categories are relevant only when the inspection reveals damages requiring repair
3. **Firebase Sync** — Category definitions sync to mobile for offline access
4. **Affects Car Pipeline** — Cars with workshop recommendations may be held from listing until repairs are completed
