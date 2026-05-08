# ERP App — Auctions

> **Audience**: Auction Inspectors, Warehouse Staff
> **Last Updated**: May 2026

---

## Overview

This guide covers the **auction module** in the ERP App — used to browse active auctions, view auction car details, and perform auction-specific inspections. Auction operations bridge the Syarah Ops app with the **Mazad** auction platform and ERPNext.

---

## What Are Auction Inspections?

When Syarah considers purchasing a car from an auction (via Mazad), the car must be inspected first to determine its condition and value. Auction inspections happen at:

- Auction yards
- Dealer locations
- Syarah warehouses (for cars already received)

The inspection results directly influence:
- Whether Syarah bids on the car
- The maximum bid price
- The car's grading on the Mazad platform

---

## Browsing Active Auctions

**What is this?**
The auctions screen shows all active auctions with cars available for inspection.

**How to access it:**
1. Open the ERP App
2. Tap the **More** tab
3. Select **Auctions**

**What you see:**

| Field | Description |
|-------|-------------|
| **Auction Name** | The auction event name |
| **Date** | When the auction takes place |
| **Location** | Where the cars are available |
| **Car Count** | Number of cars in this auction |
| **Status** | Active, Upcoming, Closed |

---

## Viewing Auction Car Details

**What is this?**
Tapping into an auction shows all cars available. For each car, you can view detailed information.

**What you see for each car:**

| Field | Description |
|-------|-------------|
| **Car Details** | Make, model, year, colour |
| **VIN** | Chassis number |
| **Starting Price** | Opening bid price |
| **Condition Summary** | Brief overview of reported condition |
| **Inspection Status** | Not Inspected, Inspection In Progress, Inspected |
| **Photos** | Available photos of the car |

---

## The "Cannot Inspect" Flow

**What is this?**
Sometimes you arrive to inspect an auction car but cannot proceed. The app provides a structured way to report this.

**When to use "Cannot Inspect":**
- The car is not at the stated location
- The car is inaccessible (locked, blocked, in a restricted area)
- The car is in such poor condition that standard inspection is not possible
- The car doesn't match the listing details (wrong car)
- The customer or dealer is unavailable

**Step-by-step:**
1. Open the auction car details
2. Tap **Cannot Inspect**
3. Select a reason from the predefined list
4. Add any notes explaining the situation
5. Take a photo if applicable (e.g., showing the car is blocked)
6. Tap **Submit**

**What happens next:**
- The car's inspection status updates to "Cannot Inspect" in ERPNext
- The operations team is notified
- The reason is logged for the auction review team

---

## Starting an Auction Inspection

**What is this?**
If the car is available and eligible, you can start an inspection directly from the auction screen.

**Eligibility checks:**
Before you can start, the app verifies:
- The auction is still active
- The car hasn't already been inspected
- You have permission to inspect auction cars
- No other inspector is currently inspecting this car

**Step-by-step:**
1. Open the auction car details
2. Tap **Start Inspection**
3. The app loads the appropriate ERP inspection template (same process as Document 02)
4. Complete the inspection following the standard ERP inspection workflow:
   - Walk through groups and points
   - Record damages with photos
   - Assign a grade (A/B/C/D)
   - Estimate repair costs
   - Add recommendations
5. Submit the inspection

> **Note**: Auction inspections follow the same process as ERP inspections (see [Inspector App — ERP Inspections](02-inspector-erp-inspections.md)). The key difference is how the results are used — they feed into auction bidding decisions rather than listing preparation.

---

## How Auction Data Flows Between Systems

```
Auction Car (Mazad) → ERP App (Inspect) → ERPNext (Results) → Mazad (Grading)
```

| Step | What Happens |
|------|-------------|
| 1. Car listed on Mazad | Auction car details are available in the ERP App |
| 2. Inspector inspects via app | Inspection data and photos are submitted |
| 3. ERPNext receives results | Inspection report, grade, and cost estimates stored |
| 4. Results feed back to Mazad | Car grading and condition data appear on the Mazad listing |
| 5. Bidding decision | Operations team uses the inspection data to decide bid amount |

---

## Business Rules

| Rule | Description |
|------|-------------|
| **One inspection per car** | Each auction car can only be inspected once. If a re-inspection is needed, the operations team must request it in ERPNext. |
| **"Cannot Inspect" is final** | Once you submit a "Cannot Inspect" reason, the car is flagged and removed from your inspection queue. |
| **Auction timing** | Inspections must be completed before the auction closes. The app shows the auction deadline. |
| **Grading impact** | Your assigned grade (A/B/C/D) directly influences the maximum bid price. Be accurate and thorough. |
| **Cost estimates** | Repair cost estimates for auction cars help determine whether the total acquisition cost (purchase + repairs) makes financial sense. |
| **Permissions** | Auction inspection permissions are managed in ERPNext, not Ta7akum. Contact your manager if you don't see the Auctions option. |
