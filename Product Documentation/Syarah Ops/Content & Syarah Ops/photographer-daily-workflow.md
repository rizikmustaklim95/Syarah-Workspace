# Photographer Daily Workflow

## Overview

This document describes the typical daily workflow of a Syarah photographer, from receiving tasks to capturing vehicle media and uploading for content review.

---

## Daily Workflow

### 1. Start of Day — Login & Sync

1. Photographer opens the **Syarah Ops** app
2. Logs in with their inspection user credentials
3. App syncs latest configuration from Firebase:
   - Camera configuration (photo angles, requirements)
   - Updated task queue
4. Reviews the day's photography assignments

### 2. Task Queue Review

The photographer sees their assigned tasks:

| Info | Description |
|------|-------------|
| **Car Details** | Make, Model, Year, Colour |
| **Dealer** | Dealer name and location |
| **Location** | Branch or dealer address |
| **Task Type** | Full Photography, Re-shoot, 360° Only, Video Only |
| **Priority** | Normal, High, Urgent |
| **Special Notes** | Any specific requirements from content team |

### 3. Arrive at Location

- Navigate to the car location
- Verify the car matches the task details (make, model, colour)
- Ensure the car is clean and prepared for photography

### 4. Photography Session

The photographer follows the standardized photo capture sequence:

#### a. Exterior Photos (Standard Angles)
| Angle | Description |
|-------|-------------|
| **Front** | Head-on front view |
| **Front 3/4 Left** | Front-left angle |
| **Front 3/4 Right** | Front-right angle |
| **Left Side** | Full left profile |
| **Right Side** | Full right profile |
| **Rear** | Head-on rear view |
| **Rear 3/4 Left** | Rear-left angle |
| **Rear 3/4 Right** | Rear-right angle |

#### b. Interior Photos
| Shot | Description |
|------|-------------|
| **Dashboard** | Full dashboard view |
| **Steering Wheel** | Close-up of steering |
| **Center Console** | Infotainment and controls |
| **Front Seats** | Both front seats |
| **Rear Seats** | Rear passenger area |
| **Trunk** | Open trunk/cargo |
| **Odometer** | Mileage reading |
| **Instrument Cluster** | Gauges and displays |

#### c. Engine Bay
| Shot | Description |
|------|-------------|
| **Engine Overview** | Full engine bay view |
| **Engine Detail** | Close-up of engine |

#### d. 360° Exterior Spin
1. Position the phone on a stabilizer/rig
2. Walk around the car in a consistent arc
3. Capture frames at regular intervals (typically 36 frames for a full 360°)
4. The app stitches frames into a seamless spin

#### e. Video Walkthrough (if required)
1. Slow exterior walk-around
2. Interior walk-through showing features
3. Engine start-up and idle

### 5. Quality Check

Before uploading, the photographer reviews:
- ✅ All required angles captured
- ✅ Photos are sharp and well-lit
- ✅ No obstructions in frame
- ✅ Consistent white balance
- ✅ 360° spin is smooth
- ✅ Background is clean (no distracting elements)

### 6. Upload

1. Tap "Submit Photography"
2. All photos are uploaded to **S3 storage**
3. Car listing is created/updated in `c_post_online`
4. The listing enters **Pending Inventory** in Ta7akum for content review

### 7. Background Removal (Automated)

After upload, the system can automatically:
- Detect the car in photos
- Remove or replace the background
- Generate clean, studio-quality listing images

This is configured in the `BackgroundRemovalController` and `CameraConfigurationController`.

---

## Photography Standards

| Standard | Requirement |
|----------|-------------|
| **Resolution** | Minimum 4000 x 3000 pixels |
| **Format** | JPEG |
| **Lighting** | Natural daylight preferred; no harsh shadows |
| **Background** | Clean, uncluttered background |
| **Car Position** | Straight, level ground |
| **Cleanliness** | Car must be clean (washed) before photography |

---

## End of Day

- All photography tasks should be completed or rescheduled
- Uploads should be verified as successful
- Any failed uploads should be retried
