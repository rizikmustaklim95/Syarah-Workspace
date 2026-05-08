# Onboarding, Force Update & App Lifecycle

> **What this covers**: Everything that happens before and during the customer's first moments in the app — onboarding, version checks, terms consent, and session management.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## First-Time Onboarding — 5-Page Welcome Pager

When a brand-new user downloads and opens the Syarah app for the first time, they are greeted with a 5-page horizontal pager that introduces the platform. Each page uses full-screen imagery with alternating brand colors to create a visually engaging first impression.

**Page 1 (Brand Blue)** — Welcome and Syarah branding. The title image has horizontal padding and a top margin.

**Page 2 (Brand Orange)** — First feature highlight. Title image is centered with wider horizontal padding.

**Page 3 (Brand Blue)** — Second feature highlight. Both title and content images have padding, with the content image having a significant bottom margin.

**Page 4 (Brand Orange)** — Third feature highlight. Similar layout to page 3 with top padding and bottom margin on the content image.

**Page 5 (Brand Blue)** — Final page with the "Start Now" call-to-action. This page has the same layout pattern as pages 3 and 4.

**Navigation controls**: Pages 1 through 4 display a "Skip" text button that jumps directly to the home screen. Page 5 replaces it with an orange "Start Now" button. Both buttons are disabled and show a loading spinner while the app initializes in the background.

### What Happens Behind the Scenes During Onboarding

While the customer swipes through the onboarding pages, the app performs five critical initialization tasks in parallel:

1. **Device UUID generation.** A permanent, unique identifier is created for this device and saved to local storage. This UUID is used as the anonymous identity for all analytics events, regardless of whether the customer ever logs in. The UUID is generated using the platform's native capabilities and persists permanently — it survives app reinstalls on some platforms.

2. **Platform device ID capture.** On iOS, the app captures the IDFA (Identifier for Advertisers) through the App Tracking Transparency (ATT) popup. If the customer grants permission, the IDFA is saved and used by the Adjust SDK for install attribution — connecting this app install to the marketing campaign that drove it. On Android, the GAID (Google Advertising ID) is captured automatically. Both UUIDs and platform IDs are read in parallel using concurrent coroutines to minimize loading time.

3. **Firebase Remote Config initialization.** The app fetches its entire configuration from Firebase Remote Config — 38+ keys that control feature flags, payment URLs, contact numbers, UI behavior, and analytics pipeline settings. This step is critical because many features depend on these values.

4. **JWT authentication setup.** Once Remote Config loads, the app reads four JWT parameters (issuer, audience, secret, expiration) and initializes the JWT authentication system. All subsequent API calls to the backend are authenticated using these JWT tokens.

5. **Visitor status recording.** The app marks this device as a "returning visitor" by calling the `UpdateUserVisitorUseCase`. Once marked, the onboarding pager will never appear again.

**Critical gate**: The "Skip" and "Start Now" buttons remain disabled until both the UUID generation is complete AND Remote Config is initialized. The `NavigationToHome` action explicitly checks these two conditions: `!isUserUUIDGenerating && isRemoteConfigInitialized`. This ensures the customer never enters the app without a working analytics identity and proper feature configuration.

---

## iOS-Specific: App Tracking Transparency (IDFA)

On iOS, the onboarding flow includes an additional step that is invisible on Android. The `readUniqueDeviceIdIfNeeded` function (an `expect`/`actual` platform-specific implementation) triggers Apple's App Tracking Transparency (ATT) permission popup, asking the customer whether to allow tracking.

If the customer approves, the IDFA is captured and saved via `deviceIdentifierUseCase.saveDeviceUniqueID()`. This IDFA is then sent to Adjust for install attribution, allowing Syarah's marketing team to measure which ad campaigns are driving app installs and purchases.

If the customer denies, the IDFA is not collected. Analytics and core features continue to work — only Adjust's attribution becomes limited. The denial is saved, and the app never asks again (per Apple's policy).

---

## Force Update — Blocking Screen

When the app opens (not just the first time — every time), the `SharedUIViewModel.checkForceUpdate()` function runs. It waits for Remote Config to finish loading, then reads the `force_update` JSON configuration, which contains:

- `minAppVersion` — The minimum app version allowed to run (e.g., "2.3.0").
- `minOsVersion` — The minimum iOS/Android version supported.

The app compares the customer's current app version and OS version against these minimums using a version comparison function (`isVersionLowerThan`). If either is below the minimum, a force update screen blocks all interaction.

**The force update screen** displays:
- A custom icon (different for app update vs. OS update — controlled by the Remote Config JSON)
- A bilingual title (Arabic and English, selected based on the customer's language)
- A bilingual description explaining why the update is needed
- A CTA button that links to:
  - The Apple App Store or Google Play Store (for app updates)
  - System settings (for OS updates)

This screen replaces the entire navigation stack — the customer cannot navigate back or bypass it. They must update to continue using the app. The force update content (titles, descriptions, icons) are all configurable from Firebase without requiring a new app release.

---

## Terms & Conditions Consent

After the main screen loads and the customer's login status is determined, the app checks whether the customer needs to accept updated terms and conditions.

**How it works**:
1. The app waits 2.5 seconds after login state confirmation. This delay is a backend requirement to ensure server-side user data has synced.
2. It calls the `PolicyTermsUseCase` with the current terms version and privacy version numbers.
3. If the response indicates `requiresConsent == true`, a bottom sheet slides up from the bottom of the screen.
4. The bottom sheet displays the full terms content (loaded from the backend API) and a prominent "Accept" button.
5. The customer must tap "Accept" to dismiss the sheet. There is no "Decline" option — acceptance is mandatory to use the app.
6. Upon acceptance, the app calls `acceptedPolicyTerms()` which sends the consent to the backend.

The terms consent check only runs for logged-in customers. Anonymous visitors are not shown the bottom sheet. If the backend call fails, the bottom sheet is dismissed gracefully — the check will repeat on the next app launch.

---

## Language Selection

The app supports two languages: Arabic (default) and English. Language switching is accessible from the More tab and works instantly — the entire app re-renders with correct text and layout direction.

When the customer switches language:
1. The language preference is saved to persistent storage via `AppPref`.
2. The `App.kt` root composable observes the language flow and re-composes with the new `LayoutDirection`.
3. Arabic uses RTL (right-to-left) layout; English uses LTR (left-to-right).
4. The locale is set via `PlatformLocale.setLocale()` — this is done before the first Remote Config fetch in the ViewModel's init block, so Firebase evaluates language-specific conditions correctly.

---

## Deep Linking

The app supports deep links — URLs that, when tapped from push notifications, emails, or other apps, open the Syarah app directly to a specific screen.

**How deep links are processed**:
1. The operating system intercepts the deep link URL and opens the Syarah app.
2. The `DeepLinkEffect` composable captures the link.
3. It calls `sharedUIViewModel.setAppReadyCallback()` — which queues the navigation action.
4. If the app is already ready (`isAppReady == true`), the action executes immediately.
5. If not (still loading Remote Config, etc.), the action is stored as `pendingDeepLinkAction` and executed as soon as the app signals readiness.
6. The `navigateToScreen` function resolves the deep link to the correct app destination.
7. A `deep_link_opened` analytics event fires with both the URL schema and the destination.

**Known deep link destinations**:
- Order tracking pages → Opens in-app WebView
- Offline payment pages → Opens in-app WebView
- Car inspection reports → Navigates to car detail with report tab
- Marketing landing pages → Opens in-app WebView

---

## Notification Permission

On the main screen's first launch, the app requests notification permission from the operating system. This is done with a deliberate 500ms delay after the `onAppReady()` call to avoid overwhelming the customer with permission dialogs immediately on entry.

On iOS, this permission request is separate from the ATT tracking popup (which happens during onboarding). On Android, depending on the OS version, this may show a system dialog or may be granted by default.

---

> **Previous**: [← Platform Overview](./01-platform-overview.md)  
> **Next**: [Home Screen & Discovery →](./03-home-screen-and-discovery.md)
