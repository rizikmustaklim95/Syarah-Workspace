# Specs Template

## What This Page Does

The **Specs Template** module manages pre-configured car specification templates that define everything about a specific car variant — its identity (make/model/extension/year), mechanical specs, features checklist, descriptions, **exterior and interior color combinations**, and **color-specific images**. A single template represents one unique variant (e.g., "Toyota Camry GLE 2024 — Saudi — 2.5L — Automatic").

Templates serve two main purposes:
1. **Content Standardization** — Ensuring consistent specs, features, and descriptions across all posts of the same variant
2. **Bulk Post Creation** — Creating multiple `CPostOnline` posts at once (one per exterior color) directly from a template, pre-filled with all specs and images

---

## Where to Find It

**Ta7akum → Site Settings → Specs Template**

Route: `specs-template/index`

---

## Who Can Access

Any authenticated Ta7akum user with the `@` role can access all actions (index, create, edit). There is no granular RBAC restriction in the controller.

---

## List View

### Grid Columns

| Column | Description |
|--------|-------------|
| **ID** | Unique template ID |
| **Specs** | Auto-generated title: `{Make} {Model} {Extension} {Year} {Car Options} {Car Origin} {Engine Size}`. Clickable link to edit |
| **Post ID Ref.** | `c_post_online_id` — the source post used to pull specs into this template (if any) |
| **Inventory Count** | Live count of active `CPostOnline` records matching this template's specs combination |
| **Created Date** | Record creation date |
| **By** | Admin who created the template |
| **Status** | Active / Inactive |

### Search Filters

The search form provides extensive filtering:

| Filter | Type | Description |
|--------|------|-------------|
| **Specs Template ID** | Text | Direct lookup by template ID |
| **Post ID** | Text | Lookup by linked post ID |
| **Make** | Dropdown | Filter by car brand |
| **Model** | Dependent Dropdown | Cascades from Make selection |
| **Extension** | Dependent Dropdown | Cascades from Model selection (sub-trim) |
| **Year** | Text | Model year |
| **Car Options** | Dropdown | فل / نص فل / ستاندرد from `Constants` |
| **Car Origin** | Dropdown | سعودي / خليجي / اخرى |
| **Engine Size** | Dropdown | From `Constants::geEngineSize()` |
| **Cylinders** | Dropdown | 3, 4, 6, 8, 10, 12 |
| **Engine Ability** | Text | For electric vehicles |
| **Battery Capacity** | Text | For electric vehicles |
| **Cabin** | Dropdown | غمارة / غمارتين (trucks only) |
| **Transmission** | Dropdown | From `Constants::getGearTypeAr()` |
| **Fuel** | Dropdown | From `Constants::getFuelType()` |
| **Drivetrain** | Dropdown | From `Constants::getDrivetrainType()` |
| **Status** | Dropdown | Active / Inactive |
| **Has Images** | Dropdown | Yes / No — filters templates by whether they have uploaded images |

---

## Create / Edit Form

### Section 1: Source Post (Optional)

| Field | Type | Description |
|-------|------|-------------|
| **Post ID** | Text + "Update" button | Enter an existing `CPostOnline` ID and click "Update" to pull all its specs into the template form via AJAX (`actionPullSpecsData`). This auto-fills every field below |
| **Status** | Dropdown | Active (1) or Inactive (0). Defaults to Active |

### Section 2: Car Identity

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Make** | Dropdown | ✅ | Car brand (e.g., Toyota, Hyundai) |
| **Model** | Dependent Dropdown | ✅ | Cascades from Make |
| **Extension** | Dependent Dropdown | Conditional | Required only if the selected Model has extension records in `ModelExtension` |
| **Year** | Text | ✅ | Model year |
| **Options** | Dropdown | ✅ | فل كامل / فل / نص فل / ستاندرد from `Constants::getPostCarOptionsAr()` |
| **Origin** | Dropdown | ✅ | سعودي (Saudi), خليجي (Gulf), اخرى (Other) |

### Section 3: Mechanical Specifications

| Field | Type | Required | Visibility | Description |
|-------|------|----------|-----------|-------------|
| **Engine Size** | Dropdown | ✅ (non-electric) | Hidden for Electric | Engine displacement |
| **Transmission** | Dropdown | ✅ | Always | Automatic / Manual |
| **Fuel Type** | Dropdown | ✅ | Always | Petrol, Diesel, Hybrid, Electric, Plug-in Hybrid |
| **Cylinders** | Dropdown | Conditional | Shown only if model has `have_cylindars = 1` AND fuel type ≠ Electric | 3, 4, 6, 8, 10, 12 |
| **Engine Ability** | Text (double) | ❌ | Shown only for Electric | Electric motor power rating |
| **Battery Capacity** | Text (double) | ❌ | Shown only for Electric | Battery capacity (kWh) |
| **Cabin** | Dropdown | Conditional | Shown only if model has `have_cabin = 1` | غمارة / غمارتين (for pickup trucks) |
| **Drivetrain** | Dropdown | Conditional | Always shown, required if model shape has `have_drivetrain = 1` | FWD, RWD, AWD, 4WD |
| **Doors** | Dropdown | ❌ | Always | Number of doors (2–5) |
| **Seats** | Dropdown | ✅ (in dashboard) | Always | Number of seats. Required only when editing from Ta7akum, not from API |
| **Gear Speed** | Dropdown | ❌ | Always | Number of gear speeds |
| **Horse Power** | Number | ❌ | Always | Horsepower |
| **Fuel Tank** | Number | ❌ | Always | Fuel tank capacity (liters) |
| **Payload** | Number | ❌ | Shown only if model has payload support | Payload capacity (kg, for trucks) |
| **Engine Type** | Dropdown | ❌ | Always | From `Constants::getEngineType()` |
| **Fuel Economy** | Number (decimal) | ❌ | Always | km/L or L/100km |

### Section 4: Wakeel (Dealership Agent)

Wakeel selection logic is dynamic based on Make + Origin:

| Condition | Behavior |
|-----------|----------|
| **Origin = Saudi** AND matching `Wakalat` records exist | Show Wakeel dropdown with matching agents |
| **Origin = Saudi** AND no `Wakalat` match | Show "لا يوجد وكيل مطابق" message |
| **Origin ≠ Saudi** (Gulf/Other) | Show free-text Wakeel Name field |

### Section 5: Car Features (مواصفات السيارة)

Features are loaded from `PostStructuredData` (managed in the "Post Structured Data" page) and displayed as checklists organized by category:

| Category | Arabic Label | Description |
|----------|-------------|-------------|
| **Comfort** | الراحة | Comfort features (e.g., مثبت سرعة، فتحة سقف) |
| **Techniques** | تقنيات | Technical features (e.g., شاشة لمس، كاميرا خلفية) |
| **Safety** | الامان | Safety features (e.g., فرامل ABS، وسائد هوائية) |
| **External Fittings** | تجهيزات خارجية | Exterior features (e.g., جنوط ألمنيوم، حساسات) |

**Featured Options (⭐):** Each checked feature also has a secondary "featured" checkbox (golden star shape). A maximum of **3 features** can be marked as featured per template. Featured options are highlighted on the frontend car detail page.

**Validation:** At least one option from each category must be selected (error: "اختر على الاقل واحدة من كل مجموعة").

All features are stored as JSON in `category_json` column on save.

### Section 6: Descriptions

| Field | Type | Description |
|-------|------|-------------|
| **Arabic Description** | Textarea | Arabic marketing description for this variant |
| **English Description** | Textarea | English marketing description for this variant |

---

## Color & Image Management

> This section is available **only in Edit mode** (not on initial Create). After saving the template, the color and image management sections appear.

### Exterior Colors (الالوان الخارجية)

- **Select2 Multi-select dropdown** to choose exterior colors from the system color list
- When colors are selected, an **image tab interface** loads via AJAX (`actionCreateColor`) — one tab per selected color
- For each exterior color, users can:
  - **Upload images** — Images are uploaded to S3 via `actionUploadImage` with `type = EXTERIOR_TYPE`
  - **Reorder images** — Drag-and-drop ordering, saved as `position` on the Media record
  - **Tag images** — Assign image tags from `ImageCategory` (e.g., "front", "side", "rear")
  - **Set featured image** — The image at position 1 becomes the `featured_image_name` for that color
  - **Delete images** — Soft-delete (sets `status = 0`)
  - **Background Removal** — Navigate to a dedicated page (`actionRemoveBackground`) to send images to the Car Cutter API for background removal. Shows original, processed, and edited versions with status tracking

### Interior Colors (الالوان الداخلية)

- **Separate Select2 Multi-select dropdown** for interior colors
- When colors are selected, an interior **image tab interface** loads via AJAX (`actionCreateInteriorColor`)
- Interior images work the same as exterior (upload, reorder, tag, delete) but are stored with `type = INTERIOR_TYPE`
- **Color correction feature**: If interior colors were saved as undefined ("غير محدد"), the dropdown is disabled and requires manual correction via `actionSelectColor`
- Interior images also have **Background Removal** support (`actionRemoveBackgroundInterior`)

### How Colors Are Stored

Colors are persisted in the `car_specs_template_color` table:

| Column | Description |
|--------|-------------|
| `template_id` | FK to the template |
| `color_id` | The color ID (for exterior colors) |
| `color_id_interior` | The interior color ID (for interior colors) |
| `type` | `1` = Interior, `2` = Exterior |
| `active` | Active status |
| `featured_image_name` | ID of the featured (rank 1) image for this color |

On save, all existing color records are **deleted and re-created** (`loadInteriorAndExteriorColors`), along with image position/tag updates.

### Images Storage

Images are stored in the `media` table with:
- `model_id` = template ID
- `model_name` = `common\models\CarSpecsTemplate`
- `color_id` = the specific color ID
- `type` = `1` (Interior) or `2` (Exterior)
- `position` = display order
- `tag_id` = image tag (from `ImageCategory`)
- Background removal tracked via `processed_image`, `submit_time`, `done_time`, `processed_by`

---

## Create Posts (Bulk Post Creation)

In **Edit mode**, a **"Create Posts"** button appears at the top of the form. Clicking it:

1. Reads the template's exterior colors array
2. Opens **one new browser tab per color**, each navigating to:
   ```
   /online/create?specs_template_id={template_id}&color_id={color_id}
   ```
3. Each tab creates a new `CPostOnline` post pre-filled with all template specs + the specific color
4. If no colors are defined, a single tab opens without a `color_id`

This is the primary mechanism for creating **"Syarah Catalogue" new car posts** — the content team defines the template once, then generates all color variants at once.

---

## History Log

Available via the **"History Log"** button on the edit page. Route: `specs-template/history?id={id}`

Tracks changes to the template via `MongoSpecsTemplate`, showing who modified what and when.

---

## Business Rules

1. **Uniqueness** — Each combination of Make + Model + Extension + Year + Car Options + Origin + Engine Size + Transmission + Fuel Type + Cylinders + Cabin + Drivetrain must be unique. Attempting to create a duplicate shows: "This is duplicate template with id {existing_id}"
2. **Feature Category Minimum** — At least one feature from each of the four categories (Comfort, Techniques, Safety, External Fittings) must be selected
3. **Featured Options Cap** — Maximum **3** features can be marked as "featured" (star checkbox) per template
4. **Electric Vehicle Logic** — When fuel type is set to Electric:
   - Engine Size and Cylinders are hidden and cleared
   - Battery Capacity and Engine Ability fields appear instead
5. **Conditional Fields** — Cylinders, Cabin, Drivetrain, and Payload visibility depends on the selected Model's `CModel` flags (`have_cylindars`, `have_cabin`, shape's `have_drivetrain`, payload support)
6. **Image Tags Required** — When saving, all images must have tags assigned. If any color has images without tags, the form is blocked with a validation error ("يرجى ادخال اسماء الصور")
7. **Color Delete + Recreate** — Saving the form re-creates all color records from scratch (deletes existing, inserts new). Image positions and tags are updated inline

---

## Data Model

**Table:** `car_specs_template`

| Column | Type | Description |
|--------|------|-------------|
| `id` | int | Primary key |
| `c_post_online_id` | int | Source post ID (reference only) |
| `status` | int | 1 = Active, 0 = Inactive |
| `make_id` | int | FK to `c_make` |
| `model_id` | int | FK to `c_model` |
| `extension_id` | int | FK to `model_extension` |
| `year` | int | Model year |
| `car_options` | int | فل/نص فل/ستاندرد (Constants) |
| `car_origin` | int | 1=Saudi, 2=Gulf, 3=Other |
| `engine_size` | int | Engine displacement constant |
| `cylindars` | int | Number of cylinders |
| `battery_capacity` | double | Battery kWh (electric) |
| `engine_ability` | double | Motor power (electric) |
| `cabin_numbers` | int | 1=غمارة, 2=غمارتين |
| `transmission_type` | int | Gear type constant |
| `fuel_type` | int | Fuel type constant |
| `drivetrain_type` | int | Drivetrain constant |
| `category_json` | text | JSON blob of all selected car features by category |
| `description_ar` | text | Arabic description |
| `description_en` | text | English description |
| `doors` | int | Number of doors |
| `seats` | int | Number of seats |
| `gear_speed` | int | Number of gear speeds |
| `horse_power` | int | Horsepower |
| `fuel_tank` | int | Fuel tank capacity |
| `payload` | int | Payload capacity (trucks) |
| `engine_type` | int | Engine type constant |
| `fuel_economy` | int | Fuel economy |
| `wakeel_id` | int | FK to Wakalat (Saudi origin) |
| `wakeel_name` | string | Free-text agent name (non-Saudi) |
| `featured_image_name` | string | Featured image reference |
| `record_insert_date` | datetime | Created timestamp |
| `record_insert_by` | int | Creator admin ID |
| `record_updated_date` | datetime | Updated timestamp |
| `record_updated_by` | int | Updater admin ID |

**Table:** `car_specs_template_color`

| Column | Type | Description |
|--------|------|-------------|
| `id` | int | Primary key |
| `template_id` | int | FK to `car_specs_template` |
| `color_id` | int | Exterior color ID (when type=2) |
| `color_id_interior` | int | Interior color ID (when type=1) |
| `type` | int | 1 = Interior, 2 = Exterior |
| `active` | string | Active status |
| `featured_image_name` | string | Featured image ID for this color |
| `created_at` | datetime | Auto-set |
| `created_by` | int | Auto-set |
| `updated_at` | datetime | Auto-set |
| `updated_by` | int | Auto-set |

---

## Connected Systems

| System | Integration |
|--------|-------------|
| **CPostOnline (Create Posts)** | Templates bulk-create posts via `/online/create?specs_template_id=` — one post per exterior color |
| **Photographer App** | `getSpecsTemplateData()` returns template data + colors for photography tasks |
| **Photography Tasks** | Templates are linked to tasks via `template_id` on `PhotographyTasks` |
| **Post Structured Data** | Features checklist pulled from the same `PostStructuredData` records managed in the "Post Structured Data" page |
| **Car Cutter API** | Background removal for template images — processed images stored on `Media` records |
| **S3 / CDN** | All template images are stored in S3, served via CDN with `specs-template-v1` thumb version |
| **Mongo History** | Template changes logged to `MongoSpecsTemplate` for audit trail |
| **Background Removal Listing** | Image processing tracked in `BackgroundRemovalListing` (type=1 for specs templates) |
