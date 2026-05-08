# Inspection Branches

## What This Page Does

The **Inspection Branches** module manages the physical locations (branches) where Syarah performs car inspections. These branches are linked to inspectors and photographers through the user management system, determining where each field staff member can perform their work.

---

## Where to Find It

**Ta7akum → Inspection Module → Inspection Branches**

---

## Who Can Access

| Role | View | Create | Update | Delete |
|------|------|--------|--------|--------|
| Admin / New Admin | ✅ | ✅ | ✅ | ✅ |
| Content Team | ✅ | ❌ | ❌ | ❌ |

---

## Branch Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **ERP ID** | Text | ✅ | ERPNext warehouse/location ID — links the branch to the ERP system for task assignment |
| **Name (AR)** | Text | ✅ | Arabic branch name |
| **Name (EN)** | Text | ❌ | English branch name |
| **Status** | Dropdown | ✅ | Active (1) or Inactive (0) |

---

## Status Values

| Status | Value | Description |
|--------|-------|-------------|
| **Active** | 1 | Branch is operational and available for assignment |
| **Inactive** | 0 | Branch is closed/suspended — not available for assignment |

---

## Automatic Timestamps & Audit

Every branch record automatically tracks:

| Field | Description |
|-------|-------------|
| **Created At** | Date/time the branch was created |
| **Created By** | Admin who created the branch (auto-captured from logged-in user) |
| **Updated At** | Date/time of the last modification |
| **Updated By** | Admin who last updated the branch |

---

## Firebase Sync (Offline Data)

Branches implement the `HasSyncOfflineDataInterface`, which means:

1. **Active branches** are synced to Firebase for offline mobile app access
2. When a branch's key fields change (`erp_id`, `name_ar`, `name_en`, `status`), the system checks whether Firebase needs to be updated
3. The mobile app can access branch data even when offline, using the cached Firebase data
4. Only **active** branches (`status = 1`) are synced — inactive branches are excluded via `canSynced()`

### Synced Data Format

```
{
  "id": 1,
  "name_ar": "فرع الرياض",
  "name_en": "Riyadh Branch",
  "status": 1
}
```

---

## CRUD Operations

### Create
1. Navigate to Inspection Branches → Create
2. Fill in ERP ID (required), Arabic name (required), English name (optional)
3. Status defaults to Active
4. Click Save → redirects to the index list

### Update
1. Click Update on a branch
2. Modify fields as needed
3. Click Save → triggers Firebase sync if key fields changed → redirects to index

### Delete
1. Click Delete on a branch
2. This performs a **hard delete** — the branch record is permanently removed
3. ⚠️ If inspection users are assigned to this branch, the junction records (`InspectionUserBranch`) become orphaned

---

## Business Rules

1. **ERP ID is Mandatory** — Every branch must be linked to an ERPNext location for task routing
2. **Hard Delete** — Branches are permanently deleted, not soft-deleted. Exercise caution
3. **Firebase Auto-Sync** — Active branches are automatically synced to Firebase for mobile offline access
4. **Assignment Link** — Branches are linked to inspection users via `InspectionUserBranch`. Changing a branch's status to Inactive means it's no longer available for new assignments
5. **Audit Trail** — Created-by and updated-by fields are automatically captured using Yii2's BlameableBehavior
