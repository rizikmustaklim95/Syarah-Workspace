# Syarah Content & Ops Metrics Tree

> **Last Updated**: May 2026
>
> **Department North Star**: **Monthly Posted/Listed Vehicles**
> *The total number of unique vehicles successfully processed through inspection, photography, and moderation to become live, public listings.*

---

## The Operational Pipeline

The Content and Syarah Ops teams operate as a sequential manufacturing pipeline. The output (posted vehicles) is constrained by the throughput, quality, and speed of each sequential step:

> **Inspect → Photograph → Moderate → Publish**

---

## Unified Metrics Tree

```text
MONTHLY POSTED/LISTED VEHICLES (North Star)
│
├── 1. INSPECTION (Syarah Ops)
│   │
│   ├── Volume Drivers
│   │   ├── Active Headcount (Number of Inspectors on shift)
│   │   ├── Utilization Rate (% of shift time spent actively inspecting)
│   │   └── Assignments per Inspector per Day
│   │
│   ├── Speed Drivers
│   │   ├── Average Time to Inspect (Start to Submit)
│   │   ├── Transit Time (Time between locations/cars)
│   │   └── Offline Sync Delay (Time lost due to poor connectivity)
│   │
│   └── Quality Drivers (The Output Guardrails)
│       ├── Defect Miss Rate (Damage found later at Workshop/Customer)
│       ├── Grade Accuracy (Expected vs. Actual Repair Cost)
│       └── First-Pass Acceptance Rate (No missing mandatory fields)
│
├── 2. PHOTOGRAPHY (Syarah Ops)
│   │
│   ├── Volume Drivers
│   │   ├── Active Headcount (Number of Photographers)
│   │   ├── Camera/Equipment Uptime
│   │   └── Vehicles Photographed per Photographer per Day
│   │
│   ├── Speed Drivers
│   │   ├── Average Time to Capture (Exterior + Interior + 360 + Video)
│   │   ├── Upload Speed (Time to push heavy media payloads)
│   │   └── Prep Delay (Time spent waiting for the car to be washed/moved)
│   │
│   └── Quality Drivers (The Output Guardrails)
│       ├── First-Pass Approval Rate (Accepted by Content Moderation)
│       ├── Rejection Rate (Due to blur, bad lighting, missing tags)
│       └── 360° Spin Stitch Success Rate
│
└── 3. MODERATION & GOVERNANCE (Ta7akum)
    │
    ├── Volume Drivers
    │   ├── Active Headcount (Number of Moderators)
    │   ├── Reviews per Moderator per Hour
    │   └── Total Pending Inventory Backlog Size
    │
    ├── Speed Drivers
    │   ├── Average Time to Review (Time spent per listing)
    │   ├── Queue Aging (Average time a listing sits in "Pending" before review)
    │   └── Time to Adjudicate (Clicking Approve vs. writing Rejection reasons)
    │
    └── Quality Drivers (The Output Guardrails)
        ├── Post-Publish Error Rate (Listings needing edits after going live)
        ├── VIN/Spec Mismatch Rate (Caught before publish)
        └── Authorized Update Turnaround (Time to approve live data changes)
```

---

## The Ultimate Efficiency Metric: Pipeline Lead Time

While "Monthly Posted Vehicles" measures volume, the health of the entire Content & Syarah Ops machine is measured by **Pipeline Lead Time**:

> **Lead Time = (Time of Intake/Assignment) → (Time Published Live)**

**Why it matters:** 
Every hour a purchased car sits unpublished is an hour of depreciation and capital tied up without generating revenue. By tracking Lead Time, you identify which of the three stages (Inspection, Photography, Moderation) is the current bottleneck.

---

## How Input Metrics Feed the North Star

| Input Metric (What we manage) | Department | Impact on North Star |
|-------------------------------|------------|-----------------------|
| **First-Pass Approval Rate** | Photography & Moderation | High Rejection Rate creates a loop. If a photographer has to re-shoot, it eats capacity that should go to *new* cars, lowering total Monthly Listings. |
| **Average Time to Inspect** | Inspection | Faster inspections = more cars fed into the photography pipeline daily. |
| **Media Upload Success Rate** | Photography | Failed uploads mean cars sit in "Pending Upload" instead of reaching Moderation, breaking the pipeline flow. |
| **Queue Aging (Pending Inv)** | Moderation | If Moderation is too slow, field agents can process 1,000 cars but Monthly Posted Vehicles will remain flat because they are bottlenecked at review. |
