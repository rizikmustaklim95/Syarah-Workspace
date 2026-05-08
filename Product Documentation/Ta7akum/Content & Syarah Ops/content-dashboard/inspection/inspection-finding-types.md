# Inspection Finding Types

**What is this?**
**Inspection Finding Types** provide descriptive context about *why* a specific condition exists on a car part. While a damage type might say "Scratch" or "Dent", a Finding Type explains the structural history of the part—for example, whether the part is "Original", "Repainted", "Replaced", or "Modified".

> [!NOTE]
> **Read-Only List**
> The list of Finding Types is managed by the system and cannot be created, edited, or deleted from the Content Dashboard. You can only view them for reference.

**When do I use this?**
*   When you are configuring **Inspection Points** and need to set a "Default Finding Type" (e.g., setting the default for a bumper point to "Original").
*   When reviewing historical inspection reports to understand the exact terminology the inspector selected on the mobile app.

---

## Step-by-Step Guide

### 1. Viewing Finding Types
1. Navigate to **Content Dashboard > Inspection Settings > Finding Types**.
2. This screen provides a read-only view of all available finding types in the system.
3. You can review the Arabic and English names, as well as their display order in the mobile app dropdowns.

### 2. Using Finding Types in Inspection Points
While you cannot edit the Finding Types themselves, you *use* them when setting up Inspection Points:
1. Navigate to **Content Dashboard > Inspection Settings > Inspection Points**.
2. Edit an existing point (or create a new one).
3. Look for the **Default Finding Type** dropdown.
4. Select a finding type (e.g., "Original") from the system list.
5. **Result:** In the Syarah Ops app, when the inspector evaluates this point, the app will pre-select "Original". This saves the inspector time, as they only need to change it if the part is *not* original.

---

## Common Finding Types Explained

| Finding Type | What it means on the report |
|-------------|-------------|
| **Original** | The part is in its original factory condition. |
| **Repainted** | The part has been repainted (it no longer has the original factory paint). |
| **Replaced** | The part has been swapped out for an aftermarket or new part. |
| **Worn** | The part shows normal, acceptable wear and tear. |
| **Modified** | The part has been altered from its factory specification. |
| **Missing** | The part is entirely missing from the vehicle. |
| **Damaged** | The part is visibly damaged (usually accompanied by a specific Damage Type like "Dent"). |
| **Repaired** | The part has been repaired (e.g., welded, bonded). |

---

## Important Notes

> [!WARNING]
> **System-Managed**
> Because Finding Types are deeply tied to the logic of the final consumer vehicle history report, adding new ones requires a backend database update. If the operations team needs a new Finding Type, a Jira ticket must be created for the engineering team.

> [!TIP]
> **Context vs. Score**
> Finding types generally provide *context* for the final consumer report rather than heavily impacting the internal inspection numerical score (which is primarily driven by Severities and Damages).
