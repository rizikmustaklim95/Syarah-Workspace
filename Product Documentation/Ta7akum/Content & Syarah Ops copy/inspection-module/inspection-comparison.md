# Inspection Comparison

## What This Page Does

The **Inspection Comparison** tool allows the Content & Syarah Ops team to compare two inspection reports side-by-side. This is primarily used when:

- A car has been re-inspected (e.g., after repairs) and the team needs to verify improvements
- A quality audit is being conducted to compare inspector findings
- There is a dispute about inspection accuracy between different inspectors
- The team is reviewing before-and-after data for cars that were flagged with issues

---

## Where to Find It

**Ta7akum → Inspection Module → Inspection Comparison**

---

## Who Can Access

| Role | View / Compare |
|------|---------------|
| Admin / New Admin | ✅ |
| Content Team | ✅ |

---

## How It Works

1. **Select Two Inspections** — Enter or search for two inspection IDs (or post IDs that have inspections)
2. **Side-by-Side View** — The system displays both inspection reports in parallel columns
3. **Differences Highlighted** — Fields that differ between the two inspections are visually highlighted for quick identification

---

## What Gets Compared

| Category | Fields Compared |
|----------|----------------|
| **General Info** | Inspector name, date, branch, time taken |
| **Exterior** | Body condition, paint readings, scratch/dent notes |
| **Interior** | Upholstery condition, dashboard, electronics |
| **Mechanical** | Engine, transmission, suspension, brakes |
| **Inspection Points** | Individual inspection point scores and findings |
| **Damage Records** | Detected damages with severity levels |
| **Images** | Side-by-side photo comparison |
| **Overall Score** | Final inspection grade/score |

---

## Business Rules

1. **Read-Only** — The comparison view is purely informational; no changes can be made from this page
2. **Both Inspections Must Exist** — The system requires valid inspection records for both entries
3. **Same Car Recommended** — While the system can compare any two inspections, it is designed for comparing different inspections of the **same car** to track condition changes
4. **Historical Data Preserved** — Previous inspection data is never overwritten when a re-inspection occurs
