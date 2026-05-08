# Syarah KMP — Onboarding & App Launch

> What happens when a user opens the Syarah mobile app for the first time (and on every subsequent launch).

## App Launch Decision Tree

```
App Opens
  ↓
Is this a first-time visitor?
  ├── YES → OnBoarding Screen (5 pages)
  └── NO  → MainGraph (Home Screen with bottom nav)
              ↓
          Check App Version (Firebase Remote Config)
              ├── Outdated → Force Update Screen
              └── Current  → Continue to Home
              ↓
          Check Policy/Terms acceptance
              ├── Not accepted → Show Terms Bottom Sheet
              └── Accepted     → Continue normally
```

---

## First-Time Onboarding Flow

### What the user sees

A **5-page horizontal pager** with swipeable screens:

| Page | Theme Color | Content |
|------|-------------|---------|
| 1 | 🔵 Brand Blue (`#0D0DB5`) | Welcome/branding image |
| 2 | 🟠 Brand Orange (`#FD551B`) | Feature highlight |
| 3 | 🔵 Brand Blue | Feature highlight |
| 4 | 🟠 Brand Orange | Feature highlight |
| 5 | 🔵 Brand Blue | Final page |

### Navigation Controls

- **Dot indicators** at the bottom show current page (active dot is wider)
- Pages 1-4: **"Skip" button** (text link) to jump to home
- Page 5: **"Start Now" button** (orange CTA) to complete onboarding
- Both buttons disabled while loading (shows spinner)

### What happens behind the scenes during onboarding

1. **Device UUID generation** — A unique device identifier is created and saved
2. **Device ID reading** — Platform-specific unique ID (e.g., IDFA on iOS) is captured
3. **Firebase Remote Config initialization** — Waits for Remote Config to load before allowing "Start Now"
4. **JWT Authentication setup** — Reads JWT issuer, audience, secret, and expiration from Remote Config
5. **User marked as returning** — `UpdateUserVisitorUseCase` is called so onboarding won't show again

> **Important**: The user cannot proceed to the home screen until both device UUID generation and Remote Config initialization are complete. This ensures analytics tracking and feature flags are ready.

### iOS-Specific: IDFA Tracking

On iOS, the onboarding flow also handles the **App Tracking Transparency (ATT)** prompt for IDFA (Identifier for Advertisers), saving it for attribution tracking (Adjust).

---

## Force Update Screen

When a mandatory update is required, users see a blocking screen that prevents app usage until they update.

### Two Types of Force Update

| Type | Trigger | What it checks |
|------|---------|----------------|
| **App Version** | `min_app_version` from Remote Config | Current app version vs minimum required |
| **OS Version** | `min_os_version` from Remote Config | Current Android/iOS version vs minimum required |

### Screen Contents (all configured via Remote Config)

| Field | Description |
|-------|-------------|
| **Icon** | Custom image (different for app vs OS update) |
| **Title** | Bilingual (AR/EN) — e.g., "تحديث التطبيق مطلوب" / "App Update Required" |
| **Description** | Bilingual explanation of why update is needed |
| **CTA Button** | Bilingual text — redirects to App Store/Play Store (app) or settings (OS) |

### Redirection Links

- **App update CTA** → Links to the app store listing (`app_cta_link`)
- **OS update CTA** → Links to system update settings (`os_cta_link`)

---

## Language Selection

- The app supports **Arabic** and **English**
- Language preference is stored in `AppPref` (local preferences)
- When language changes:
  - Layout direction flips (RTL ↔ LTR)
  - All strings update via Compose resource system
  - The entire UI re-renders with the correct direction

---

## Policy/Terms Consent

On the main screen, a **bottom sheet** may appear for policy/terms acceptance:
- Shows if the user hasn't accepted the latest terms
- Data loaded from `PolicyTermsUseCase`
- User must tap "Accept" to dismiss
- Acceptance state is tracked per user
