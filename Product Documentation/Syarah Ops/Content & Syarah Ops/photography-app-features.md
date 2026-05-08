# Photography App Features

## Overview

This document details the specific features and capabilities of the photography module within the Syarah Ops mobile application.

---

## Feature 1: Guided Photo Capture

### How It Works
- Photographer opens a photography task
- The app presents a guided photo sequence
- Each required angle is shown with a reference overlay
- Photographer aligns the car to the guide and captures
- The app confirms each photo and advances to the next angle

### Angle Guide System
- On-screen wireframe overlay showing ideal car positioning
- Angle counter showing progress (e.g., "Photo 3 of 12")
- Auto-advance to next angle after successful capture

---

## Feature 2: 360° Exterior Spin

### How It Works
1. Photographer positions the camera at a fixed height
2. App displays a rotation guide (36 stopping points around the car)
3. At each point, the photographer captures a frame
4. The app validates frame-to-frame consistency
5. All frames are stitched into a seamless 360° spin viewer
6. The spin is uploaded and displayed on the car listing page on Syarah.com

### Technical Details
- **Frame Count** — Typically 36 frames (10° intervals)
- **Consistency Check** — App warns if frames are too different (camera moved too much)
- **Auto-Level** — App uses device sensors to ensure level capture

---

## Feature 3: Video Capture

### Capabilities
- Walk-around exterior video
- Interior features video
- Engine start-up video
- Maximum duration configured via `CameraConfigurationController`
- Video compression for efficient upload

---

## Feature 4: Camera Configuration

Camera behaviour is centrally managed from Ta7akum via the `CameraConfigurationController`:

| Setting | Description |
|---------|-------------|
| **Resolution** | Required minimum photo resolution |
| **Max File Size** | Maximum file size per photo |
| **Required Angles** | Which photo angles are mandatory |
| **360° Frame Count** | Number of frames in the 360° spin |
| **Video Max Duration** | Maximum video length (seconds) |
| **Compression Level** | JPEG quality setting |
| **Background Removal** | Whether to auto-remove backgrounds |

---

## Feature 5: Background Removal

### How It Works
- After photos are uploaded, the background removal service processes them
- AI-based car detection isolates the vehicle
- Background is replaced with a clean, standardized background
- Both original and processed images are stored

### Configuration
Managed via the `BackgroundRemovalController` in Ta7akum.

---

## Feature 6: Upload & Queue Management

### Capabilities
- **Batch Upload** — All photos from a session are uploaded as a batch
- **Upload Queue** — Failed uploads are queued for retry
- **Progress Indicator** — Shows upload progress per photo and overall
- **S3 Direct Upload** — Photos go directly to S3 storage for performance
- **Resume Upload** — If interrupted, upload resumes from the last successful photo

---

## Feature 7: Image Categories & Tags

Photos are organized using:
- **Image Categories** — Exterior, Interior, Engine, Documents (managed via `ImageCategoryController`)
- **Image Tags** — Specific labels for each photo (managed via `ImageTagController`)

These categories and tags help the content review team quickly identify and organise listing photos.
