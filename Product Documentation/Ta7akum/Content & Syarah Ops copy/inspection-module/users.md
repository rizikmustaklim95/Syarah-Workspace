# Inspection Users (Inspectors & Photographers)

## What This Page Does

The **Inspection Users** module manages all field staff accounts — inspectors and photographers — who use the Syarah Ops mobile application. Unlike Ta7akum admin users (who are managed in the Administrators module), inspection users are a separate identity system designed specifically for field operations. Each inspection user gets credentials for the Syarah Ops mobile app and is configured with their coverage area, team assignment, and branch association.

---

## Where to Find It

**Ta7akum → Inspection Module → Users**

---

## Who Can Access

| Role | View | Create | Update | Deactivate |
|------|------|--------|--------|------------|
| Admin / New Admin | ✅ | ✅ | ✅ | ✅ |
| Content Team | ✅ | ❌ | ❌ | ❌ |

---

## User Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Username** | Text | ✅ | Login username for the Syarah Ops app |
| **Password** | Password | ✅ (Create) | App login password |
| **Name** | Text | ✅ | Full name |
| **Phone** | Text | ✅ | Contact phone number |
| **ERP ID** | Text | ❌ | Linked ERPNext employee/user ID |
| **City** | Dropdown | ✅ | Coverage city |
| **Area** | Dropdown | ❌ | Coverage area within the city |
| **User Teams** | Multi-Select | ✅ | Team assignments (see below) |
| **Branches** | Multi-Select | ❌ | Linked inspection branches |
| **Dealer** | Dropdown | ❌ | Assigned dealer (dynamically filtered by team and city) |
| **Template Types** | Multi-Select | ❌ | Inspection template types this user can perform |
| **Active** | Boolean | ✅ | Active (1) or Inactive (0) |

---

## Team Types

Inspection users are assigned to one or more teams that determine what type of tasks they receive:

| Team ID | Team Name | Description |
|---------|-----------|-------------|
| **1** | Individuals | Handles individual/private seller cars |
| **2** | External | External inspection requests |
| **3** | Owned | Syarah-owned inventory |
| **4** | Dealers | Dealership cars |

> **Team determines dealer filtering.** When a user selects their team(s), the dealer dropdown is dynamically filtered:
> - **Individuals/External** → Shows dealers where `individuals = 1`
> - **Owned** → Shows dealers where `owned_by_syarah = 1`
> - **Dealers** → Shows dealers that are NOT owned by Syarah and NOT individuals

---

## Branch Assignment

Each inspection user can be linked to one or more **inspection branches** (see [Inspection Branches](./inspection-branches.md)). Branches define physical locations where inspections can take place.

### How Branch Assignment Works

- On **Create**: Selected branches are saved as `InspectionUserBranch` records
- On **Update**: 
  - New branches are added
  - Removed branches are deleted from the junction table
  - Existing branches remain untouched

---

## Team Assignment Logic

Similar to branches, team assignments use a junction table (`InspectionUsersTeam`):

- On **Create**: Selected teams are saved as new junction records
- On **Update**:
  - New teams are added
  - Deselected teams are removed (`deleteAll` where team_id NOT IN selected teams)
  - This is a full reconciliation on each save

---

## Soft Delete

When an inspection user is "deleted":
- `active` is set to `0` (Constants::INACTIVE)
- The user can no longer log into the Syarah Ops app
- Their historical data and past assignments remain intact

---

## Dealer Filtering AJAX

The system provides a dynamic dealer dropdown (`actionGetDealers`) that is filtered in real-time based on:
1. **Selected team(s)** — Controls which type of dealers are shown
2. **Selected city** — Only dealers in the user's city
3. **Selected area** — Further narrows to the specific area

---

## Firebase Sync

Inspection user data is synced to **Firebase** for offline access by the mobile app. Changes to key fields (`name`, `phone`, `active`, `branches`) trigger a Firebase sync via the `SyncOfflineBehaviour`.

---

## Business Rules

1. **Separate Identity** — Inspection users are NOT Ta7akum admin users. They have separate credentials for the Syarah Ops mobile app
2. **Team Controls Visibility** — The assigned team determines which tasks and dealers the user can see in their mobile app
3. **Branch Required for Scheduling** — A user must be assigned to at least one branch to receive inspection tasks at physical locations
4. **Soft Delete Only** — Deactivation sets `active = 0` instead of removing the record
5. **City/Area Coverage** — The city and area fields determine the geographic scope of the user's task assignments
6. **Dynamic Dealer Filter** — The dealer dropdown updates automatically when team, city, or area selections change
