---
title: "Photography & Inspection Lifecycle"
author: Amin
created: 2026-04-05
updated: 2026-04-05
category: technical
---


> **Date**: 2026-04-05
> **Source**: Syarah monolith codebase, syarah_db, inspections_service_db
> **Author**: Amin Shoman
> **Purpose**: Technical reference for post creation, photography submission, inspection flow, and pending inventory entry

---

## Post Status Constants

Defined in `common\components\Constants`:

| Constant | Value | Description |
|----------|-------|-------------|
| `POST_ONLINE_INACTIVE` | 0 | Inactive — post submitted by photographer but not yet approved |
| `POST_ONLINE_ACTIVE` | 1 | Live on syarah.com |
| `POST_ONLINE_DELETED` | 2 | Deleted |
| `POST_ONLINE_ORDER_EXTERNAL_CAR` | 3 | External car |
| `POST_ONLINE_PENDING_CAR` | 4 | Pending |
| `POST_ONLINE_CRON_TEMPORARY_CAR` | 5 | Cron temporary |
| `POST_ONLINE_SOLD` | 6 | Sold |
| `POST_ONLINE_DRAFTED` | 7 | Drafted — photographer saved but not submitted |
| `POST_ONLINE_NEW` | 8 | New — task created, not started |
| `POST_ONLINE_SUBSCRIPTION_INACTIVE` | 10 | Deactivated by subscription |
| `POST_ONLINE_ORDER_FROM_SYARAH` | 20 | Syarah.com order |

---

## Review Status Constants (sol_cars_review)

| Constant | Description |
|----------|-------------|
| `PENDING_REVIEW` | Awaiting content team review |
| `APPROVED_REVIEW` | Approved → post goes live |
| `REJECTED_REVIEW` | Rejected → photographer notified |
| `DELETED_REVIEW` | Deleted from inventory |
| `INACTIVE_REVIEW` | Deactivated |
| `EXCLUDED_UNTIL_UPDATED_REVIEW` | On hold until post is updated |
| `NOT_INSPECTED_REVIEW` | Used car submitted without completed inspection |

---

## Inspection Status Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `INSPECTION_INACTIVE_STATUS` | 0 | Inactive |
| `INSPECTION_PENDING_STATUS` | 1 | Pending — assigned to inspector |
| `INSPECTION_COMPLETE_STATUS` | 2 | Complete — inspection done |
| `INSPECTION_UPDATED_STATUS` | 3 | Updated after completion |
| `INSPECTION_DELETED_STATUS` | 4 | Rejected/Deleted |
| `INSPECTION_DRAFTED_STATUS` | 5 | Drafted — inspector saved but not submitted |

---

## Photography Task Lifecycle

```
ERP Pipeline creates post (status = NEW/8)
        │
        ▼
Photographer opens Syarah Ops app → sees task
        │
        ▼
actionAdd() — Photographer saves draft
  • status → DRAFTED (7)
  • photographed_by = current user ID
  • photographed_at = current timestamp
  • draft_user_id = current user ID
  • draft_save_date = current timestamp
        │
        ▼
Photographer captures photos by tag (exterior/interior angles)
  • Photos uploaded to S3: online/posts/{post_id}/orignal-{name}
  • Each image saved to c_image_online with tag_id, img_type, position
        │
        ▼
actionSubmit() — Photographer submits
  • status → INACTIVE (0)
  • app_source = SRC_PHOTOGRAPHER_APP
  • photography_app_source = PHOTOGRAPHER_APP
        │
        ├── NEW car (is_new = 1)
        │     └── SolCarsReview::addRecord($post)
        │           → Enters Pending Inventory directly (PENDING_REVIEW)
        │
        └── USED car (is_new = 0)
              ├── Inspection COMPLETE exists?
              │     ├── YES → SolCarsReview::addRecord($post)
              │     │         → Enters Pending Inventory (PENDING_REVIEW)
              │     │         → setERPNextStatus()
              │     │
              │     └── NO → SolCarsReview::addRecord(notInspected: true)
              │               → Enters Pending Inventory as NOT_INSPECTED_REVIEW
              │               → Waits for inspection to complete
              │
              ▼
Content team reviews in Ta7akum (ReviewController)
  • Approve → POST_ONLINE_ACTIVE (1) → car goes live
  • Reject → photographer notified → re-work needed
  • Delete → post removed
```

**Code reference**: `syarah/rest/versions/photographer/v1/controllers/DraftPostController.php`

---

## Inspection Lifecycle

```
Appointment created in ERPNext → assigned to inspector
        │
        ▼
Inspector opens Syarah Ops app → sees daily schedule
        │
        ▼
Inspector drives to location (GPS tracked)
  • Start time + GPS coordinates recorded
  • ERPNext notified inspector is en route
        │
        ▼
Inspector marks arrival (GPS verified)
  • Arrival coordinates + timestamp captured
        │
        ▼
Conducts structured inspection
  • Configurable checklist from ERPNext
  • Each point: condition rating + photos + damage details
  • Damage documented on 2D body map
  • AI-assisted: auto-detection, tag validation, voice transcription
        │
        ▼
Inspector submits report
  • Photos stored in inspections_service_db.media
  • S3 path: inspections/findings/{id}-{sequence}-{timestamp}.jpg
  • Status: PENDING (1) → COMPLETE (2)
  • Buying recommendation submitted
        │
        ▼
If photographer already submitted for this post
  → Post enters Pending Inventory (PENDING_REVIEW)
```

**Inspection images stored in**: `inspections_service_db`
- `inspections` — main inspection record (links to post_id)
- `findings` — individual inspection points
- `media` — photos per finding (mediaable_type = 'App\Models\Finding')

---

## Database Tables

### c_image_online

Car images linked to a post. Stored on S3 bucket `syarahcdn.syarah.com`.

| Column | Type | Description |
|--------|------|-------------|
| `id` | int | PK |
| `post_id` | int | FK → `c_post_online.id` |
| `name` | varchar(255) | Filename (e.g., `296249-1-1774973842.jpg`) |
| `directory_path` | varchar(500) | Local directory (NULL if directly on S3) |
| `img_type` | tinyint | `1` = INTERIOR_IMAGE, `2` = EXTERIOR_IMAGE, `3` = VIDEO_TYPE |
| `position` | int | Sort order within type |
| `tag_id` | int | FK → `image_tags.id` (e.g., "front-left", "dashboard") |
| `active` | int | 1 = active, 2 = inactive |
| `status` | int | Processing status (1 = done) |
| `reject_reason` | varchar(255) | Free text rejection reason |
| `delete_reason` | varchar(255) | Free text deletion reason |
| `approve_comments` | text | Comments on approval |
| `show` | int | Which version to display: 1=original, 2=processed (BG removed), 3=edited |
| `processed_image` | varchar(255) | Background-removed image URL |
| `meta` | text | JSON: contains `image_url` (edited), `processed_original`, `processed_edited` |
| `quality` | varchar(20) | Image quality score |
| `on_s3` | tinyint | 1 = uploaded to S3 |
| `hash` | varchar(250) | Image hash |
| `record_insert_date` | datetime | Upload timestamp |
| `record_inserted_by` | int | Who uploaded the image (admin/photographer ID) |
| `reviewed_by` | int | Admin who reviewed |
| `reviewed_date` | datetime | When reviewed |
| `submit_time` | timestamp | When sent for BG removal |
| `done_time` | timestamp | When BG removal completed |
| `processed_by` | int | Admin who processed |
| `video_review_status` | int | For video type only |
| `review_action` | varchar(255) | Default 'approve' |
| `grade` | int | Default 100 |
| `image_upload_source` | tinyint | Source of upload |

**Model**: `common\models\CImageOnline`
**Table**: `c_image_online`

### S3 Storage Path

Original images stored at:
```
s3://syarahcdn.syarah.com/online/posts/{post_id}/orignal-{name}
```

CDN URL:
```
https://cdn.syarah.com/online/posts/{post_id}/orignal-{name}
```

Photo-thumbs (resized versions) at:
```
s3://syarahcdn.syarah.com/photos-thumbs/online-v1/{size}/online/posts/{post_id}/orignal-{name}
```
Sizes: `0x99`, `0x154`, `0x300`, `0x426`, `0x683`, `0x960`

### Image URL Methods

| Method | Description |
|--------|-------------|
| `getImageThumbS3($size, $original)` | Get CDN URL at given size, respects `show` field (original/processed/edited) |
| `getImageThumbS3Original()` | Always returns original image |
| `getImageThumbS3Cut()` | Returns processed (BG removed) version |
| `getImageThumbS3Alt($size)` | Alternative thumb URL |
| `getThumbResized($size, $quality)` | Resized with quality parameter |
| `getShownImageName()` | Returns filename with correct prefix based on `show` field |

### Image Type Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `INTERIOR_IMAGE` | 1 | Interior/cabin photos |
| `EXTERIOR_IMAGE` | 2 | Exterior photos |
| `VIDEO_TYPE` | 3 | Video |

### Show Field Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `SHOW_ORIGINAL` | 1 | Display original uploaded image |
| `SHOW_PROCESS` | 2 | Display background-removed version |
| `SHOW_EDITED` | 3 | Display manually edited version |

---

### sol_cars_review

The pending inventory review queue.

| Column | Type | Description |
|--------|------|-------------|
| `id` | int | PK |
| `post_id` | int | FK → `c_post_online.id` |
| `model_class` | string | Always `common\models\CPostOnline` for online cars |
| `review_status` | int | See Review Status Constants above |
| `autofeed` | int | 0 = manual, 1 = autofeed (excluded from pending count) |
| `is_disabled` | int | Used with `disable_review_logic` config |
| `approved_by` | int | Admin who approved |
| `approve_date` | datetime | When approved |
| `deleted_by` | int | Admin who deleted |
| `deleted_at` | datetime | When deleted |
| `delete_reason` | text | Free text reason |
| `reason_id` | int | FK → `reason.id` |

**Model**: `common\models\SolCarsReview`

### Pending Inventory Count Query

```php
$onlinePendingCount = SolCarsReview::find()->where([
    'review_status' => Constants::PENDING_REVIEW,
    'model_class'   => CPostOnline::class,
    'autofeed'      => 0,
]);
```

### Image Retrieval for a Review

```php
$images = CImageOnline::find()
    ->andWhere(['post_id' => $model->post_id])
    ->joinWith('rejectedImageReasons')
    ->orderBy(new Expression('img_type DESC, -position DESC, id ASC'))
    ->all();
```

---

### 360_spins

InstaVid 360 spin views linked to posts.

| Column | Type | Description |
|--------|------|-------------|
| `id` | int | PK |
| `post_id` | int | FK → `c_post_online.id` |
| `spin_code` | varchar(255) | InstaVid spin identifier (used in `data-spin` attribute) |
| `review_status` | int | Review status |
| `reviewed_date` | datetime | When reviewed |
| `reviewed_by` | int | Admin who reviewed |
| `reject_reason` | varchar(255) | Rejection reason |
| `have_interior` | tinyint | Has interior 360 spin |
| `have_exterior` | tinyint | Has exterior 360 spin |

**Model**: `common\models\Spins360`
**Table**: `360_spins`

**Note**: The InstaVid JS player is hosted on `static.instavid360.com`, but the actual 360 spin images are stored on Syarah's S3. The `instavid.json` config file (hosted on CloudFront at `d7i1v2l26428e.cloudfront.net/files/instavid.json`) tells the player which S3 bucket to load from. This config must be updated when changing S3 buckets.

**Legacy table**: `instavid360` — older implementation, uses VIN-based linking. Different from `360_spins`.

---

### c_post_online

The car listing itself.

| Key Column | Type | Description |
|------------|------|-------------|
| `id` | int | PK |
| `status` | int | See Post Status Constants above |
| `is_new` | int | 0 = used, 1 = new |
| `make_id` | int | Car make |
| `model_id` | int | Car model |
| `year` | int | Car year |
| `dealer_id` | int | FK → `c_dealer.id` |
| `chassisNumber` | varchar | VIN (17 chars) |
| `photographed_by` | int | FK → `admin.id` (photographer) |
| `photographed_at` | datetime | When photography was done |
| `draft_user_id` | int | FK → `admin.id` (who saved draft) |
| `draft_save_date` | datetime | When draft was saved |
| `record_insert_by` | int | Who created the post |
| `record_insert_date` | datetime | Creation timestamp |
| `app_source` | int | Source app (SRC_PHOTOGRAPHER_APP, SRC_TA7AKUM, etc.) |
| `template_id` | int | FK → specs template |

**Model**: `common\models\CPostOnline`

---

## S3 Bucket Architecture

| Bucket | Region | Purpose | Affected by Bahrain? |
|--------|--------|---------|---------------------|
| `syarahcdn.syarah.com` | me-south-1 (Bahrain) | Car images, inspection images, specs templates, 360 spins | **YES — inaccessible** |
| `syarahcdn-eu.syarah.com` | eu-west-1 (Ireland) | New primary CDN bucket (post-migration) | No — active |
| `syarahcdn-migrate-eu.syarah.com` | eu-west-1 (Ireland) | Temp bucket for SUDO migration from Bahrain | No — temp |
| `syaraherp` | me-south-1 (Bahrain) | ERP documents (invoices, etc.) | **YES — inaccessible** |
| `syaraherp-migrate-eu` | eu-west-1 (Ireland) | Temp bucket for ERP migration | No — temp |
| `prod-private-customers-files` | us-east-1 (Virginia) | Private customer docs (finance, orders, ID docs) | **No — safe** |

### S3 Key Patterns

| Content Type | S3 Key Pattern | Source Table |
|-------------|---------------|-------------|
| Car images (original) | `online/posts/{post_id}/orignal-{name}` | `c_image_online` |
| Car images (thumbs) | `photos-thumbs/online-v1/{size}/online/posts/{post_id}/orignal-{name}` | `c_image_online` |
| Specs templates | `global/global_images/CarSpecsTemplate/{file_name}` | `media` (model_name = CarSpecsTemplate) |
| Inspection findings | `inspections/findings/{id}-{seq}-{timestamp}.jpg` | `inspections_service_db.media` |
| Inspection thumbs | `photos-thumbs/syarah-ops-inspection-v4/{size}/{file_path}` | `inspections_service_db.media` |

---

## Image Tags (Common)

| Category | Tag Examples |
|----------|-------------|
| **Exterior** | Front Right (1), Straight Front (2), Front Left (4), Right Side (5), Back Right (6), Straight Back (7), Back Left (11), Left Side (12), Front Tire (13), Car Ext (9), Car Trunk (10), Exterior Roof (16), Engine (17), Car Keys (18), Chassis Card (20), Side Mirrors (49) |
| **Interior** | Center Look (21), Seat Control (22), Ride Angle (23), Control Buttons (24), Steering Wheel (25), Steering Control 1 (26), Odometer (27), Full Tableau (29), Entertainment (30), AC/USB/AUX (31), Gearbox (32), Mid Mirror (33), Driver Side (34), Back Seats (35), Interior Roof (36), Steering Control 2 (38) |

Tags are configurable per dealer via `image_tags` table with `dealer_status`, `owned_status`, `individuals_status` fields.

---

## Key Code Paths

| File | Purpose |
|------|---------|
| `syarah/rest/versions/photographer/v1/controllers/DraftPostController.php` | Photographer creates/submits posts |
| `syarah/dashboard/controllers/ReviewController.php` | Ta7akum pending inventory (approve/reject/delete) |
| `syarah/common/models/CPostOnline.php` | Post model with spin/inspection/review relationships |
| `syarah/common/models/CImageOnline.php` | Image model with S3/CDN URL methods |
| `syarah/common/models/SolCarsReview.php` | Review model with `addRecord()` method |
| `syarah/common/models/Spins360.php` | 360 spin model (table: `360_spins`) |
| `syarah/common/models/Instavid360.php` | Legacy 360 model (table: `instavid360`) |
| `syarah/common/components/Constants.php` | All status constants |
| `syarah/common/components/AwsS3.php` | S3 operations and thumb URL generation |
| `syarah/common/config/params.php` | S3 bucket config, CDN URLs, privateS3 config |
