# Syarah Ops — Car Inspections

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

The inspection module is a critical step in Syarah's **individual car sourcing** pipeline. When a private seller submits a "Sell My Car" request on Syarah.com, an inspection appointment is created and assigned to a field inspector. The inspector uses Syarah Ops to visit the seller, conduct a structured evaluation, document their findings, and submit a report that drives the purchasing decision.

---

## The Inspection Journey

```mermaid
graph TD
    A["Seller submits<br/>'Sell My Car'<br/>on Syarah.com"] --> B["Appointment created<br/>in ERPNext"]
    B --> C["Assigned to<br/>inspector"]
    C --> D["Inspector views<br/>daily schedule"]
    D --> E["Drives to seller's<br/>location"]
    E --> F["Marks arrival<br/>(GPS verified)"]
    F --> G["Conducts structured<br/>inspection"]
    G --> H["Documents damage<br/>with photos + body map"]
    H --> I["Submits inspection<br/>report"]
    I --> J["Submits buying<br/>recommendation"]
    J --> K["Report reviewed<br/>by procurement team"]
    K --> L{"Purchase<br/>decision"}
    L -->|"Approved"| M["Car enters<br/>Syarah inventory"]
    L -->|"Declined"| N["Seller notified"]
```

---

## Appointment Lifecycle

### Appointment States

| Status | What Happens | Inspector Action |
|--------|-------------|-----------------|
| **Assigned** | New appointment appears in inspector's schedule | View details, plan route |
| **In Progress** | Inspector is en route or conducting inspection | Active work in app |
| **Completed** | Inspection report submitted | Read-only, viewable in reports |
| **Rejected** | Inspector declines the appointment | Must provide decline reason |
| **Rescheduled** | Appointment moved to a different time | Appointment returns to scheduling queue |
| **Cancelled** | Cancelled by admin or system | Removed from active schedule |

### Daily Schedule View

Inspectors see a dashboard of their assigned appointments for the day, showing:
- Customer name and contact details
- Car details (make, model, year)
- Appointment time and location (city + GPS coordinates)
- Distance from current position
- Current appointment status

---

## Key Workflows

### 1. Driving to the Customer

When the inspector starts their journey:
1. App records **start time** and **GPS coordinates**
2. ERPNext is notified that the inspector is en route
3. Customer may receive an **SMS notification** that the inspector is on the way
4. Inspector can call the customer — either via VoIP (if enabled) or standard phone

### 2. Marking Arrival

When the inspector arrives:
1. App captures **arrival coordinates** and **arrival timestamp**
2. Data sent to ERPNext for SLA tracking
3. Stage notification logged for the appointment timeline

> **Business value**: Enables operations to measure travel times, optimize scheduling, and ensure SLA compliance.

### 3. Requesting Seller Location

If the inspector can't find the customer:
- Taps "Request Location" to send a link to the customer
- Customer shares their live GPS coordinates
- Inspector's app updates with the customer's location

---

## Conducting an Inspection

### Structured Checklist

Each inspection follows a **configurable checklist** defined in ERPNext. The inspection is divided into sections (categories), and each section contains specific inspection points. For each point, the inspector:

1. **Selects a condition rating** (Good, Fair, Poor, Damaged, etc.)
2. **Captures photos** as evidence
3. **Records damage details** if applicable
4. **Adds comments** (text or voice notes)

### Damage Documentation

When damage is identified:

| Step | What the Inspector Does |
|------|------------------------|
| **1. Mark on body diagram** | Tap on a 2D car body map to precisely locate the damage |
| **2. Capture damage photos** | Close-up photos of the specific damage |
| **3. Record media** | Support for photos, videos, and audio recordings |
| **4. Add description** | Optional text comment about the damage (configurable visibility) |

### AI-Assisted Inspection

The app includes AI-powered features using Google Gemini:

| AI Feature | What It Does |
|-----------|-------------|
| **Auto-detection** | Analyzes photos for common damage patterns |
| **Tag validation** | Verifies captured images match the expected inspection point (e.g., "Front Side" tag should show the car's front) |
| **Voice transcription** | Inspector dictates findings — speech automatically parsed and mapped to inspection fields |
| **Auto-fill specs** | AI reads VIN from chassis plates and odometer readings from photos |

### VIN Verification

| Method | Description |
|--------|-------------|
| **Manual entry** | Inspector types the VIN |
| **Camera scan** | Inspector photographs the chassis plate — VIN extracted automatically |
| **Cross-reference** | VIN checked against ERPNext records and Mojaz vehicle history |

---

## Saving & Submitting

### Save as Draft
- Save progress at any point during the inspection
- Includes all inspection data, media, damage points, and GPS data
- Critical for areas with poor connectivity or interrupted inspections

### Submit Inspection
1. All required inspection points must be completed
2. Photos uploaded to cloud storage (with retry logic and progress tracking)
3. Inspection data sent to ERPNext
4. An optional quality rating can be attached
5. Report becomes available in Ta7akum and ERPNext for review

### Link with Car Post
After inspection, the appointment can be linked to an existing car listing using the VIN. This connects inspection data to the car's profile on Syarah.com.

---

## Buying Recommendation

After completing an inspection, the inspector submits a recommendation:

| Recommendation | Meaning |
|---------------|---------|
| **Recommend for purchase** | Car meets Syarah's quality standards — proceed to buy |
| **Recommend with conditions** | Car is viable but requires specific work before purchase |
| **Do not recommend** | Car doesn't meet standards — inspector provides detailed reason |

This recommendation feeds directly into the ERPNext procurement decision workflow.

---

## Update Requests

Inspectors can submit update requests for submitted inspections when:
- New information surfaces after submission
- Re-inspection is needed for specific items
- Fields need correction

Updates are routed through an approval workflow before modifying the original report.

---

## Inspector Performance & Reports

### Daily Reports
- Number of inspections completed
- Time spent per inspection
- Travel statistics
- Searchable by date

### Monthly Reports
- Total inspections conducted
- Completion rates and averages
- Average inspection duration
- Performance vs. targets

---

## Notifications

Inspectors receive push notifications for:
- New appointment assignments
- Appointment time changes
- Reschedule requests
- Task status updates
- General announcements (persistent notifications)
