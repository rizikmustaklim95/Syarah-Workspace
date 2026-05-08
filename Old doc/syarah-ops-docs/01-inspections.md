# 01 — Inspections

> The inspection module enables field inspectors to conduct on-site vehicle evaluations for Syarah's used car procurement pipeline. From receiving an appointment to submitting a detailed inspection report, every step is tracked and verified.

## Overview

Inspections are a critical step in the **Individual Car Purchase** process. When a private car seller submits a sell request on Syarah.com, an inspection appointment is created in ERPNext and assigned to a field inspector. The inspector uses Syarah Ops to conduct a standardized evaluation and produce a report that drives the purchasing decision.

---

## Appointment Lifecycle

```mermaid
flowchart LR
    A["Appointment Created<br/>(ERPNext)"] --> B["Assigned to Inspector"]
    B --> C["Inspector Opens App<br/>Views Schedule"]
    C --> D["Drives to Customer"]
    D --> E["Marks Arrival<br/>(GPS verified)"]
    E --> F["Conducts Inspection"]
    F --> G["Submits Report"]
    G --> H["Report Reviewed<br/>(Ta7akum/ERPNext)"]
```

### Appointment States
| Status | Description | App Behavior |
|--------|-------------|--------------|
| **Assigned** | New appointment assigned to the inspector | Appears in upcoming appointments list |
| **In Progress** | Inspector has started driving or conducting the inspection | Actively editable |
| **Completed** | Inspection report submitted | Read-only, viewable in reports |
| **Rejected** | Inspector declined the appointment | Inspector provides decline reason |
| **Rescheduled** | Appointment needs to be moved to a different time | Triggers reschedule flow back to ERPNext |
| **Cancelled** | Appointment cancelled by admin or system | Removed from active list |

---

## Key Workflows

### 1. Viewing the Daily Schedule

Inspectors see a dashboard of their assigned appointments for the day, including:
- **Customer name** and contact information
- **Car details** (make, model, year)
- **Appointment time** and **location** (city, coordinates)
- **Distance** from current location
- **Current status** of the appointment

### 2. Driving to the Customer

When the inspector taps "Drive to Customer":
1. The app records the **start time** and **current GPS coordinates**
2. ERPNext is notified that the inspector is en route
3. The customer may receive an SMS notification that the inspector is on their way
4. If Ziwo call integration is enabled (via remote config), the inspector can call the customer through the VoIP system; otherwise, the phone dialer opens directly

### 3. Marking Arrival

When the inspector arrives at the customer's location:
1. The app captures **arrival coordinates** and **arrival timestamp**
2. This data is sent to ERPNext and logged for SLA tracking
3. The stage notification is sent to track the appointment timeline

**Business purpose**: This enables operations to measure inspector travel times, optimize scheduling, and ensure SLA compliance.

### 4. Requesting Seller Location

If the inspector cannot find the customer, they can tap "Request Location":
- A location request is sent to the customer
- The customer receives a link to share their live GPS coordinates
- The inspector's app updates with the customer's location

---

## Conducting an Inspection

### Inspection Structure

Each inspection follows a **configurable checklist** defined in ERPNext. The inspection is divided into sections (categories), and each section has multiple inspection points. For each point, the inspector:

1. **Selects a rating/status** (Good, Fair, Poor, Damaged, etc.)
2. **Captures photos** as evidence
3. **Records damage details** if applicable
4. **Adds comments** (text or voice notes)

### Damage Documentation

When an inspector identifies damage:

1. **Point on body diagram**: The inspector taps on a 2D car body diagram to precisely mark the damage location. The app uses a coordinate system mapped to the car shape.
2. **Capture damage photos**: Close-up photos of the specific damage using the device camera.
3. **Media attachments**: Support for photos, videos, and audio recordings to document damage context.
4. **Damage comments**: Optional text description (visibility controlled by `hide_damage_comment_box` remote config flag).
5. **Gallery vs Camera**: By default, the inspector chooses between camera and gallery. When `hide_gallery_option_in_damages` is enabled, the camera opens directly.

### AI-Assisted Inspection

The app includes an **AI-powered inspection mode** that leverages Google Gemini for intelligent assistance:

- **Auto-detection**: AI analyzes captured photos for common damage patterns
- **Tag validation**: Verifies that captured images match the expected inspection point (e.g., "Front Side" tag should show the front of the car)
- **Voice transcription**: Inspectors can dictate findings using speech-to-text, which are automatically parsed and mapped to inspection fields
- **Car info population**: AI can auto-fill car specifications from captured photos (VIN reading, odometer reading)

The AI mode is toggled per module via remote config flags.

### VIN Verification

The inspector can:
- Manually enter the VIN (Vehicle Identification Number)
- Scan the VIN from the car's chassis plate using the camera
- The VIN is cross-referenced with ERPNext records and Mojaz vehicle history

---

## Saving & Submitting Inspections

### Save as Draft
- Inspectors can save progress at any point during the inspection
- Draft data includes: inspection details, media files, damage points, GPS data, start time
- Useful when connectivity is poor or the inspection is interrupted

### Submit Inspection
When ready, the inspector submits the full inspection report:
1. All required inspection points must be completed
2. Photos are uploaded to cloud storage (with retry logic and progress tracking)
3. The inspection data is sent to ERPNext via the monolith API
4. A rating can be attached to the inspection
5. The report becomes available in Ta7akum and ERPNext for review

### Linking with Car Post
After inspection, the appointment can be linked to an existing car post using the chassis/VIN number. This connects the inspection data to the listing on syarah.com.

---

## Inspector Reports & Performance

### Daily Reports
Inspectors can view their daily activity summary:
- Number of inspections completed
- Time spent per inspection
- Travel statistics
- Searchable by date

### Monthly Reports
Aggregated monthly performance metrics:
- Total inspections conducted
- Completion rates
- Average inspection duration
- Comparison with targets

---

## Recommendation System

After completing an inspection, the inspector can submit a **buying recommendation**:
- Recommend for purchase
- Recommend with conditions
- Do not recommend (with reason)
- Link the apt (appointment) with the recommendation

This recommendation feeds into the ERPNext buying decision workflow.

---

## Update Requests

Inspectors can submit update requests for existing inspections if:
- New information surfaces after submission
- Re-inspection is needed
- Specific fields need correction

The update request is routed through the `UpdateRequestController` for approval.

---

## Notifications

The inspection module receives push notifications for:
- New appointment assignments
- Appointment time changes
- Reschedule requests
- Task status updates
- General announcements (sticky notifications)

---

## ERPNext Integration Points

| What | ERPNext Doctype | Direction |
|------|----------------|-----------|
| Appointments | `Inspection Appointment` | ERPNext → App |
| Appointment validation | `mobile_api.validate_appointment_actions` | App ↔ ERPNext |
| Inspector slots | `Daily Inspector Slots` | ERPNext → App |
| Inspection data | `Cars Inspection` | App → ERPNext |
| Arrival tracking | `Inspection Appointment.arrival_time/coordinates` | App → ERPNext |
| Car details | `Item` (Car) | ERPNext → App |
| Reports | Via `mobile_api.py` aggregation | ERPNext → App |

> **Cross-reference**: See [ERPNext Docs — Sourcing & Procurement](../erpnext-docs/01-sourcing/individual-car-process.md) for the full individual car procurement flow.
