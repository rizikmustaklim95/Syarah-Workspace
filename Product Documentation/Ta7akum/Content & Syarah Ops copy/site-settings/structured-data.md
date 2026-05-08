# Post Structured Data (Car Features / Options)

## What This Page Does

The **Post Structured Data** page is a management tool for car features and options (مميزات السيارة) that appear on Syarah.com car listings. Despite its name, this page has **nothing to do with SEO or JSON-LD** — it manages the individual feature items (e.g., مثبت سرعة، فتحة سقف، كاميرا خلفية) that are assigned to car posts. Each feature belongs to a **category** and can be flagged as **Most Popular** to appear in a highlighted section on the website and apps.

These features are used across:
- **Syarah.com** — filter sidebar and car detail page (under "مميزات السيارة")
- **Photographer App & Inspection App** — feature selection during post creation
- **REST API** — served to mobile apps for search filters and post display
- **Specs Templates** — used in content templates for standardized car feature assignment

---

## Where to Find It

**Ta7akum → Site Settings → Post Structured Data**

Route: `site/post-structured-data`

---

## Who Can Access

Any authenticated Ta7akum user can view and manage this page (no specific role restriction in the controller).

---

## What You See

### List View

The index page shows all feature records in a paginated grid with search/filter capabilities.

#### Search Filters

| Filter | Type | Description |
|--------|------|-------------|
| **Name AR** | Text | Search by Arabic feature name (partial match) |
| **Category ID** | Dropdown | Filter by category (الراحة, تقنيات, الامان, تجهيزات خارجية) |

#### Grid Columns

| Column | Description |
|--------|-------------|
| **ID** | Unique feature record ID |
| **Field (AR)** | Arabic name of the feature (e.g., مثبت سرعة) |
| **Field (EN)** | English name of the feature (e.g., Cruise Control) |
| **Rank** | Display order within the category (lower = appears first). Null rank items appear last |
| **Most Popular** | ✅ checkmark if the feature is flagged as "Most Popular" (اهم المميزات) |
| **Category** | Which category this feature belongs to |
| **Status** | Active or Inactive |
| **Action** | Edit button (pencil icon) |

#### Action Button
- **"Add new field"** — Creates a new feature record

---

## Feature Categories

Features are organized into 4 fixed categories defined in `Constants.php`:

| Category ID | Arabic Name | English Name |
|-------------|-------------|-------------|
| `POST_CATEGORY_COMFORT` | الراحة | Comfort |
| `POST_CATEGORY_TECHNIQUES` | تقنيات | Techniques |
| `POST_CATEGORY_SAFETY` | الامان | Safety |
| `POST_CATEGORY_EXTERNAL_FITTINGS` | تجهيزات خارجية | External Fittings |

Additionally, a virtual **"Most Popular"** (اهم المميزات) category is auto-generated at display time. It collects features from any category that have the `most_popular` flag enabled.

---

## Create / Edit Form

When creating or editing a feature, the following fields are available:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Name Ar** | Text | ✅ | Arabic feature name |
| **Name En** | Text | ✅ | English feature name |
| **Category ID** | Dropdown | ✅ | Select from the 4 categories above |
| **Status** | Dropdown | ✅ | Active (1) or Inactive (0) |
| **Rank** | Dropdown | ❌ | Display order within the category. Available ranks are dynamically calculated — only unused rank positions within the selected category are offered |
| **Most Popular** | Checkbox | ❌ | Flag this feature as "Most Popular". Maximum **10 features** can be marked as Most Popular at any time. If 10 are already marked, the checkbox is disabled |

### Dynamic Behavior (JavaScript)

1. **Category Change** — When the category dropdown changes, the Rank dropdown refreshes via AJAX to show only available rank positions for the new category. The Most Popular checkbox state also refreshes.
2. **Status Change** — When status is set to Inactive:
   - Most Popular checkbox is unchecked and disabled
   - Rank dropdown is cleared and disabled
   - `sub_category_rank` is set to null and `most_popular` is set to 0 on save
3. **Most Popular Cap** — If 10 features already have `most_popular = 1` globally, the checkbox is disabled for new features (validation error: "لا يمكنك تفعيل هذا الامر")

---

## Business Rules

1. **Most Popular Limit** — A maximum of 10 features across all categories can be flagged as Most Popular. The system validates this both in JavaScript (disables checkbox) and server-side (model validation)
2. **Rank Uniqueness** — Within a category, each rank position is unique. The rank dropdown only shows positions not already taken by other features in the same category
3. **Inactive Features** — When a feature is set to Inactive, it is excluded from all API responses, search filters, and app displays. The rank and most_popular flags are cleared on save
4. **Display Order** — Features are sorted by `sub_category_rank ASC` with null ranks appearing last (via SQL: `CASE WHEN sub_category_rank IS NULL THEN 99999 END, sub_category_rank ASC`)
5. **Cache** — The full options list is cached for 24 hours (`options-list-models` cache key). Changes may take up to 24 hours to reflect unless the cache is invalidated
6. **Firebase Sync** — Changes to `status`, `category_id`, `name_ar`, or `name_en` trigger Firebase sync for offline mobile app data (`SyncOfflineBehaviour`)

---

## Data Model

**Table:** `post_structured_data`

| Column | Type | Description |
|--------|------|-------------|
| `id` | int | Primary key |
| `category_id` | int | FK to category constant |
| `name_ar` | string | Arabic name |
| `name_en` | string | English name |
| `status` | int | 1 = Active, 0 = Inactive |
| `sub_category_rank` | int (nullable) | Display order within category |
| `most_popular` | int | 1 = shown in "اهم المميزات", 0 = not |
| `record_insert_date` | datetime | Auto-set on create |
| `record_insert_by` | int | Auto-set to current admin ID |
| `record_update_date` | datetime | Auto-set on update |
| `last_update_by` | int | Auto-set to current admin ID |

---

## Connected Systems

| System | Integration |
|--------|-------------|
| **Syarah.com** | Features display on car listing detail pages and in search filter sidebar |
| **REST API** | `SiteDataProvider` serves the full categorized features list to mobile apps |
| **Photographer App** | Features are shown during post creation for photographer to select applicable options |
| **Inspection App** | Features are shown during inspection for inspector to verify applicable options |
| **Specs Templates** | `CarSpecsTemplate` uses features for standardized car spec assignment |
| **Firebase** | Feature changes sync to Firebase for offline mobile access |
| **c_post_car_options** | Junction table linking posts to features (`car_option_id` → `post_structured_data.id`) |
