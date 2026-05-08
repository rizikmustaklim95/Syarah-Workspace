# Ta7akum — Photography & Inspection Tools

> **Audience**: Photography Team, Inspection Team, Operations Managers  
> **Last Verified**: April 2026 (code-verified via CameraConfiguration, CameraConfigurationImageTagsAssign, NotificationTemplate models)

---

## Overview

Ta7akum manages the photography and inspection workflows that ensure every car listed on Syarah.com meets quality standards. This module covers camera configuration for the Photographer App, image tagging rules, notification templates for field teams, and the connection between photography tasks and car listings.

---

## 1. Camera Configuration

Camera configurations define the settings pushed to the Photographer App, controlling how photographers capture car images. Each configuration is a preset of camera parameters that ensures consistent, high-quality images across all photographers.

### Camera Parameters

Each configuration has **8 adjustable camera parameters**, and for each parameter, the admin sets three properties:

| Property | What It Does |
|----------|-------------|
| **Visibility** | Whether the control is shown to the photographer (Hidden or Visible). |
| **Auto Mode** | Whether the setting is locked to automatic or allows manual adjustment. |
| **Min / Max / Default** | The allowable range and starting value for the parameter. |

### Parameter List

| Parameter | What It Controls |
|-----------|-----------------|
| **Zoom** | Camera zoom level (min, max, default values). |
| **Brightness** | Image brightness level. |
| **Exposure** | Exposure compensation. |
| **ISO** | Sensor sensitivity (important for indoor/outdoor shooting). |
| **White Balance** | Color temperature adjustment. |
| **Shutter Speed** | How long the camera sensor captures light. |
| **Tilt** | Phone tilt guidance with pitch (left/right) and roll (forward/backward) values. Helps photographers hold the phone at the correct angle. |
| **Guideline Angle** | On-screen angle guide that helps frame the car correctly. Uses a single angle value. |

### Configuration Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Config Name** | Text | ✅ Yes | Internal name for this preset (max 255 chars). |
| **All 8 Parameters** | Multiple fields | ✅ Yes | Every parameter's visibility, auto mode, and min/max/default values are required. |

### JSON Output

When a camera configuration is saved, the system generates a structured JSON output that the Photographer App reads. Each parameter is represented as:

```json
{
  "type": "zoom",
  "visible": true,
  "is_auto": false,
  "max_value": "10",
  "min_value": "1",
  "default_value": "3"
}
```

For the Tilt parameter, the structure is:
```json
{
  "type": "tilt",
  "visible": true,
  "is_auto": false,
  "pitch_left": "5",
  "pitch_right": "5",
  "roll_forward": "3",
  "roll_backward": "3"
}
```

---

## 2. Image Tags

Image tags define the specific shots that photographers must capture for each car. Tags are divided into two categories:

### Tag Categories

| Category | What It Covers |
|----------|---------------|
| **Exterior** | Outside shots of the car — front, rear, side views, wheels, headlights, etc. |
| **Interior** | Inside shots — dashboard, seats, steering wheel, infotainment system, trunk, etc. |

### How Tags Connect to Camera Configs

Each camera configuration can be linked to specific image tags via the `camera_configuration_image_tags_assign` table. This means:

- **Config A** (Outdoor preset) might require: Front-Left Exterior, Rear-Right Exterior, All Four Wheels
- **Config B** (Indoor preset) might require: Dashboard Close-Up, Driver Seat, Trunk Space

When a photographer opens the app, they see the required shots based on their assigned camera configuration, with visual guides for each tag.

---

## 3. Photography Tasks

Photography tasks are assignments sent to photographers to capture images for specific cars. While the task model lives outside Ta7akum's direct configuration, the notification system is managed here.

### Photography Task Notifications

The following events trigger notifications to the assigned photographer:

| Event | Notification Content |
|-------|---------------------|
| **New Task Assigned** | Includes: task name, dealer name, city, area, exterior color, priority level. |
| **Task Rejected** | Includes: task ID and rejection reason, with deep link to the task. |
| **Task Updated** | Any changes to the task details push an updated notification. |

### Deep Links for Photography Tasks

| Link Pattern | What It Opens |
|-------------|-------------|
| `android://photographher.app/photography-task/%taskId%` | Opens the photography task details. |
| `android://photographher.app/photography-task-reject/%taskId%` | Opens the rejected task for revision. |

---

## 4. Car Listing Image Notifications

When listing images are reviewed by the content team, photographers receive notifications:

| Event | Notification Content |
|-------|---------------------|
| **Post Rejected** | Includes: post ID, car title, creator name, rejector name, rejection date, and reason. Deep links to the rejected post. |
| **Post Drafted** | Post was saved as draft. Deep links to the draft for editing. |
| **Post Pending Review** | Post submitted for review. Notification with post details. |
| **Online Post Rejected** | Online listing specifically rejected. |

### Deep Links for Posts

| Link Pattern | What It Opens |
|-------------|-------------|
| `android://photographher.app/post/reject/%post_id%` | Opens a rejected post for re-editing. |
| `android://photographher.app/post/draft/%post_id%` | Opens a draft post. |
| `android://photographher.app/online/reject/%post_id%` | Opens a rejected online listing. |
| `android://photographher.app/online/draft/%post_id%` | Opens an online listing draft. |
| `android://photographher.app/online/pending/%post_id%` | Opens a pending online listing. |

---

## 5. Inspection App Notifications

The Inspection App is used by car inspectors for pre-purchase inspections and has similar notification management:

### Inspection Appointment Notifications

| Event | Notification Content |
|-------|---------------------|
| **New Appointment Assigned** | Includes: appointment ID, source type, inspector name, car title, date, location, branch name, seller name. |
| **Appointment Cancelled** | Notifies the inspector of a cancelled appointment. |
| **Report Review** | Inspection report sent for review, with deep link to the report. |
| **Location Update** | Meeting location changed, with deep link to the updated location. |

### Inspection Task Notifications

| Event | Notification Content |
|-------|---------------------|
| **Task Assigned** | Includes: task ID, inspection type, car name, and who created the task. |

### Deep Links for Inspection

| Link Pattern | What It Opens |
|-------------|-------------|
| `android://inspection.app/appointment/report/review/%appointment_id%` | Opens the inspection report for review. |
| `android://inspection.app/appointment/assigne/%appointment_id%` | Opens the appointment assignment. |
| `android://inspection.app/appointment/cancel/%appointment_id%` | Opens the cancelled appointment. |
| `android://inspection.app/appointment/location/%appointment_id%` | Opens the appointment location. |
| `android://inspection.app/price-offer/%offer_id%` | Opens a price offer from the inspection. |
| `android://inspection.app/task/%taskId%` | Opens the inspection task details. |

---

## 6. Template Management Best Practices

### Naming Convention
- Template names must use **English characters only** and must be unique across the entire system.
- Use descriptive names that indicate the trigger event (e.g., "Photography Task New Assignment").

### Placeholder Usage
- Always wrap placeholders in `%` symbols (e.g., `%car_title%`).
- Each notification context (Per) has its own set of available placeholders. Using a placeholder from the wrong context will result in unreplaced tokens in the notification body.

### Activation Control
- Templates can be toggled **Active/Inactive** independently. Deactivating a template immediately stops all notifications for that event — useful for temporarily silencing noisy events during bulk operations.
