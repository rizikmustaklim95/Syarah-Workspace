# Reasons

> **What it is**: The **master catalog of standardized reasons** used across the platform — delete reasons, reject reasons, comment reasons, and more.

---

## What Are Reasons?

Throughout the Syarah system, when an admin takes an action (reject a photo, delete a listing, cancel an order), they must select a **standardized reason** from a predefined list. This page manages all those reason codes.

---

## Reason Dimensions

Each reason has three classification dimensions:

| Dimension | Options | Purpose |
|-----------|---------|---------|
| **Type** | Delete / Reject / Comment | What kind of action does this reason describe? |
| **Per** | Per Post / Per Image | Is this reason for an entire listing or a specific image? |
| **Platform** | Dashboard / Photographer App / Pending Inventory / Other | Where in the system is this reason used? |

---

## Sub-Reasons (Image-Specific)

For image-related reasons on the **Pending Inventory** platform, reasons can have **sub-reasons** — more specific explanations:

```
Reason: "Photo Quality Issue" (Type: Reject, Per: Image, Platform: Pending Inventory)
├── Sub-Reason: "Blurry image"
├── Sub-Reason: "Wrong angle"
├── Sub-Reason: "Object blocking the car"
├── Sub-Reason: "Incorrect lighting"
└── Sub-Reason: "Wrong car side"
```

> Sub-reasons are only available for Image reasons on the Pending Inventory platform with type Reject or Comment.

---

## Why Standardized Reasons Matter

- **Consistent communication**: Photographers and dealers get clear, specific feedback
- **Analytics**: Track the most common rejection reasons → fix systemic issues
- **Training**: Frequent rejection reasons → create training materials
- **Automation**: System can auto-suggest fixes based on reason codes

---

> **Parent**: [← Content](../README.md)
