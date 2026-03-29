# Onboarding & App Lifecycle

> **What the user experiences**: First launch onboarding, force update prompts, language selection, and terms/conditions consent.

---

## First-Time Onboarding

A **5-page horizontal pager** welcomes new users:

| Page | Theme | Content |
|------|-------|---------|
| 1 | 🔵 Brand Blue | Welcome/branding |
| 2 | 🟠 Brand Orange | Feature highlight |
| 3 | 🔵 Brand Blue | Feature highlight |
| 4 | 🟠 Brand Orange | Feature highlight |
| 5 | 🔵 Brand Blue | Final page with "Start Now" CTA |

- **Pages 1–4**: "Skip" text button to jump to home
- **Page 5**: Orange "Start Now" button completes onboarding
- Both buttons disabled while loading (spinner shown)

### What Happens Behind the Scenes
1. Device UUID generated and saved (permanent identifier)
2. Platform device ID captured (IDFA on iOS for Adjust attribution)
3. Firebase Remote Config initialized (feature flags + configuration)
4. JWT authentication credentials loaded
5. User marked as "returning" — onboarding won't show again

> **Critical**: The user cannot proceed until device UUID and Remote Config are fully loaded. This ensures analytics and feature flags are ready.

### iOS-Specific: IDFA Tracking
On iOS, the onboarding triggers the **App Tracking Transparency (ATT)** popup asking permission to track. If granted, the IDFA is captured for Adjust attribution.

---

## Force Update

When a mandatory update is required, a **blocking screen** prevents app usage:

| Type | What It Checks |
|------|---------------|
| **App version** | Current app version vs. `min_app_version` in Remote Config |
| **OS version** | Current Android/iOS version vs. `min_os_version` in Remote Config |

The screen shows:
- Custom icon (different for app vs. OS update)
- Bilingual title and description (Arabic / English)
- CTA button linking to App Store/Play Store (app update) or system settings (OS update)

---

## Language Selection

- Available languages: **Arabic** (default) and **English**
- Changing language instantly re-renders the entire app
- Layout direction switches: Arabic → RTL, English → LTR
- Accessible from: More tab → Language toggle

---

## Policy/Terms Consent

A **bottom sheet** auto-appears if the user hasn't accepted the latest terms:
- Content loaded from backend API
- User must tap "Accept" to dismiss
- Acceptance tracked per user
- Links also available from the login screen and More tab

> **Parent**: [← Platform Overview](./01-platform-overview.md)
