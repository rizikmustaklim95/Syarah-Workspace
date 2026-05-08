# Tokens Admin (FCM Tokens)

> **What it is**: The admin view of **Firebase Cloud Messaging (FCM) device tokens** — every device that can receive push notifications from Syarah.

---

## What Are FCM Tokens?

Every time a user installs the Syarah app and grants notification permission, their device registers a **unique token** with Google's Firebase Cloud Messaging service. This token is Syarah's "address" for sending push notifications to that specific device.

---

## What the Admin Sees

| Field | Description |
|-------|-------------|
| **Token** | The FCM device token string |
| **User** | Which Syarah user this device belongs to |
| **Device Type** | iOS or Android |
| **App Version** | Which version of the app is installed |
| **Status** | Active / Expired / Invalid |
| **Last Active** | When the token was last used |
| **Created** | When the token was first registered |

---

## Why This Matters

| Scenario | Action |
|----------|--------|
| **Invalid tokens** | Device uninstalled app or token expired → clean up to avoid failed deliveries |
| **Multiple tokens per user** | User has app on phone + tablet → both get notifications |
| **Token refresh** | Apps periodically renew tokens → system updates automatically |
| **Debugging** | "User says they don't get notifications" → check if their token is active |

---

> **Parent**: [← Notification](../notification.md)
