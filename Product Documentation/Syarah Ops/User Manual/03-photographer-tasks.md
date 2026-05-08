# Photographer App — Tasks & Car Listing Creation

> **Audience**: Photographers
> **Last Updated**: May 2026

---

## Overview

This guide covers the **photography workflow** — from receiving a photography task, to capturing all required photos, to creating the car listing that will appear on Syarah.com. Photographers are responsible for both the visual content and the initial car listing data.

Photography tasks are created by **ERPNext** and managed through **Ta7akum**. After you submit a completed photography session, the listing enters the **Pending Inventory** queue in Ta7akum where the content team reviews and approves it before publication.

---

## Your Daily Workflow

1. **Login** → Open the app and sign in
2. **Sync** → App downloads today's tasks and latest camera configuration
3. **Review Tasks** → Check your assigned photography tasks
4. **Travel** → Navigate to the car location (dealer, warehouse, or branch)
5. **VIN Check** → Verify the car identity before starting
6. **Photograph** → Capture all required photos, 360° spin, and video
7. **Create Listing** → Fill in car details using the Add Car wizard
8. **Submit** → Upload everything for content review
9. **Repeat** → Move to the next task

---

## Viewing Your Photography Tasks

**What is this?**
Your task queue shows all photography tasks assigned to you. Tasks are created when ERP determines a car is ready for photography (e.g., after inspection, after workshop repairs).

**What you see for each task:**

| Field | Description |
|-------|-------------|
| **Car Details** | Make, model, year, colour |
| **Dealer** | Dealer name and branch |
| **Location** | Where the car is physically located |
| **Task Type** | Full Photography, Re-shoot, 360° Only, Video Only |
| **Status** | New, In Progress, Completed, Rejected |
| **Special Notes** | Any specific requirements from the content team |

---

## VIN Check Before Starting

**What is this?**
Before you start photographing, you should verify the car's identity using the VIN Check tool. This confirms you're photographing the right car and checks whether it already exists in the system.

**How to do a VIN Check:**
1. From the task screen or the More tab, open **VIN Check**
2. Either type the 17-character VIN manually, or use the camera to scan it
3. The system checks:
   - Is this VIN valid? (17 characters, alphanumeric, no I/O/Q letters)
   - Does this car already have a listing on Ta7akum?
   - Is there a matching record in the VIN database?
4. Results show you the car's details if found

**Why this matters:**
- Prevents duplicate listings (if the car already exists, you'll know before spending time photographing)
- Confirms the car matches the task assignment
- Pre-populates some car details for the listing

---

## Photographing the Car

### Guided Photo Capture

**What is this?**
The app guides you through a standardized photo sequence. Each required angle is shown with a reference overlay so you know exactly what shot to take.

**How it works:**
1. Start the photography session from your task
2. The app shows the first required angle with a **wireframe overlay**
3. Position the car to match the guide
4. Capture the photo
5. The app confirms the capture and advances to the next angle
6. A counter shows your progress (e.g., "Photo 3 of 12")

### Required Photo Angles

#### Exterior (Standard 8 Angles)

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

#### Interior

| Shot | Description |
|------|-------------|
| **Dashboard** | Full dashboard view |
| **Steering Wheel** | Close-up of steering wheel and controls |
| **Center Console** | Infotainment screen and center controls |
| **Front Seats** | Both front seats |
| **Rear Seats** | Rear passenger area |
| **Trunk** | Open trunk / cargo area |
| **Odometer** | Mileage reading close-up |
| **Instrument Cluster** | Gauges and digital displays |

#### Engine Bay

| Shot | Description |
|------|-------------|
| **Engine Overview** | Full engine bay view |
| **Engine Detail** | Close-up showing engine specifics |

### 360° Exterior Spin

**What is this?**
A 360° spin lets customers rotate the car on-screen on Syarah.com. You create this by capturing photos from all around the car at regular intervals.

**How to capture a 360° spin:**
1. Position the phone on a stabilizer at a fixed height
2. The app displays a **rotation guide** with stopping points around the car (typically 36 points, every 10°)
3. At each stopping point, capture a frame
4. The app validates frame-to-frame consistency — it will warn you if the camera moved too much
5. After all frames are captured, the app stitches them into a seamless spin viewer

**Tips for a good spin:**
- Keep the camera at the same height throughout
- Walk at a consistent pace
- Ensure even lighting from all angles
- The car should be on level ground

### Video Walkthrough

**When required:**
Some tasks include a video walkthrough requirement.

**How to capture video:**
1. Slow exterior walk-around (full circle)
2. Interior walk-through showing features
3. Engine start-up and idle sound
4. Maximum duration is configured by your camera settings (managed in Ta7akum)

---

## The Add Car Wizard (4-Step Listing Creation)

**What is this?**
After capturing all photos, you create the car listing using a 4-step wizard. This listing will appear on Syarah.com once the content team approves it.

### Step 1: Car Identity & Details

| Field | What to Enter |
|-------|--------------|
| **Make** | Car manufacturer (e.g., Toyota, BMW) |
| **Model** | Car model (e.g., Camry, X5) |
| **Year** | Model year |
| **Trim / Extension** | Trim level (e.g., SE, Limited) |
| **Condition** | New or Used |
| **VIN** | 17-character chassis number (required for used cars) |
| **Mileage** | Odometer reading in km (used cars) |
| **Exterior Colour** | Select from colour palette |
| **Interior Colour** | Select from colour palette |

### Step 2: Photos

- Review all captured photos
- Assign **image tags** to each photo (the system may auto-tag based on the guided sequence)
- Reorder photos if needed (the first exterior photo becomes the featured image)
- Add VIN photo (close-up of the VIN plate on the car)
- Add plate photo (license plate) if applicable

### Step 3: Specifications

| Field | What to Enter |
|-------|--------------|
| **Transmission** | Manual, Automatic, or CVT |
| **Car Origin** | Saudi, GCC, or Other |
| **Fuel Type** | Petrol, Diesel, Hybrid, Electric |
| **Car Options** | Standard, Full Options, Half Options |
| **Cylinders** | Number of cylinders |
| **Engine Size** | Engine displacement |
| **Drivetrain** | FWD, RWD, AWD, 4WD |
| **Has Customs** | Whether the car has cleared customs (used cars) |
| **Plate Number** | Registration plate details |

### Step 4: Review & Submit

- Review all entered data
- Check that all required photos are included
- Verify the car details match the physical car
- Tap **Submit** to send the listing for content review

---

## Image Tags & Categories

**What is this?**
Every photo you upload is categorized and tagged. Tags tell the content team exactly what each photo shows.

**Categories:**
- **Exterior** — Outside of the car
- **Interior** — Inside the cabin
- **Engine** — Engine bay photos
- **Documents** — VIN plate, registration, etc.

**Tags** are specific labels within each category. For example, an exterior photo might be tagged "Front 3/4 Left" and an interior photo might be tagged "Dashboard."

Different tag sets apply depending on whether the car is Syarah-owned or dealer-supplied. The app shows you the correct tags automatically.

> **Required tags**: Some tags are **required** — meaning the content reviewer cannot approve the listing unless photos with those tags are present. The app warns you if required tags are missing before submission.

---

## Saving Drafts

**What is this?**
If you need to pause your work, you can save the listing as a draft.

**How it works:**
- At any point during the Add Car wizard, tap **Save Draft**
- All entered data and photos are saved locally on your device
- You can return to the draft later and continue where you left off
- Drafts appear in your task list with a "Draft" status

**Important:**
- Drafts are stored on your device only — they are not uploaded to the server
- If you uninstall the app or clear app data, **drafts will be lost**
- Submit your work as soon as possible rather than leaving drafts for extended periods

---

## What Happens After You Submit

1. **Listing enters Pending Inventory** — Your submitted listing appears in the Pending Inventory queue in Ta7akum
2. **Content team reviews** — A reviewer checks:
   - All required photo tags are present
   - Photos are clear and properly exposed
   - Car details are accurate
   - VIN matches (for used cars)
3. **Three possible outcomes:**

| Outcome | What Happens | What You See |
|---------|-------------|-------------|
| **Approved** | Listing goes live on Syarah.com | Task marked as Completed |
| **Rejected** | Listing needs corrections | Push notification with rejection reason. You must fix the issues and resubmit. |
| **Deleted** | Listing is removed | Push notification with deletion reason. No action needed. |

---

## Handling Rejections

**What is this?**
If the content team rejects your submission, you'll receive a push notification and an email explaining why.

**Common rejection reasons:**
- Missing required photo angles
- Photos are blurry or poorly lit
- Car details don't match the photos
- Specs template not applied
- Wrong car photographed

**How to handle a rejection:**
1. Open the rejection notification
2. Read the rejection reason and comments
3. Return to the task — it will show as "Rejected"
4. Fix the issues (re-take photos, correct details)
5. Re-submit the listing

---

## Upload Queue Management

**What is this?**
Photos are large files. The app manages uploads through a queue system that handles failures and retries.

**How the upload works:**
- All photos from a session are uploaded as a batch
- Photos go directly to **S3 storage** (cloud storage) for performance
- A progress indicator shows upload status per photo and overall
- If an upload fails (poor connection), it's queued for retry
- If interrupted, upload resumes from the last successful photo

**Checking your upload queue:**
1. Go to the **More** tab
2. Tap **Upload Queue**
3. View pending uploads and their status
4. Retry any failed uploads

> **Important**: Always verify all uploads have completed before ending your day. Failed uploads mean the listing won't reach the content team.

---

## Photography Standards

| Standard | Requirement |
|----------|-------------|
| **Resolution** | Minimum 4000 × 3000 pixels |
| **Format** | JPEG |
| **Lighting** | Natural daylight preferred; no harsh shadows |
| **Background** | Clean, uncluttered background |
| **Car Position** | Straight, level ground |
| **Cleanliness** | Car must be clean (washed) before photography |
| **Obstructions** | No people, other cars, or objects blocking the vehicle |

---

## Business Rules

| Rule | Description |
|------|-------------|
| **VIN validation** | VIN must be exactly 17 characters, alphanumeric only, no letters I, O, or Q. |
| **Duplicate prevention** | If a VIN already exists in Ta7akum, the system warns you. Proceed only if you're sure it's a re-shoot or update. |
| **Required tags** | You cannot submit until all required image tags have photos assigned. |
| **Task lifecycle** | Photography tasks are created by ERP for individual cars. You cannot create your own photography tasks. |
| **Background removal** | After upload, the system can automatically process exterior photos to remove backgrounds. This is handled by the Car Cutter AI service — you don't need to do anything. |
| **Camera settings** | Photo resolution, file size limits, compression, and required angles are all configured centrally in Ta7akum via Camera Configuration. If settings seem wrong, contact your manager. |
