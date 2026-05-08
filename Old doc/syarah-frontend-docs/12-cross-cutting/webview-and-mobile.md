# Webview & Mobile App

> **How syarah.com runs inside the Syarah mobile app** and handles app-specific behavior.

---

## What is Webview?

Certain pages of the website run **inside the mobile app** as embedded web views — appearing like native screens but actually loading the React website.

---

## Webview-Supported Pages

Routes with `webViewSupported: true` in the route config:
- `/user/signup` and `/user/login` — auth flow
- Finance calculator
- Other specific pages as needed

Pages **not** marked as webview-supported will trigger `webview.closeScreen()` — the app closes the webview and returns to a native screen.

---

## Webview Detection

```javascript
const isWebView = useIsWebView();
// Returns true if site is loaded inside the mobile app
```

When in webview mode:
- Certain UI elements are hidden (navbar, footer) — `disableOnWebView`
- GTM may be conditionally hidden (`useHideGTM`)
- Navigation uses app-native deep links instead of URL routing
- Close/back actions send `app://close` protocol

---

## iOS vs Android

```javascript
const isIos = useIsIOS();
// Used for platform-specific behavior
```

Differences:
- Keyboard detection behavior (`useKeyboardDetector`)
- Payment methods (Google Pay availability: `useSupportGooglePay`)
- Scroll behavior

---

## Deep Linking

The mobile app can open specific website pages via deep links:
- `syarah.com/car/12345` → Opens car detail in webview
- Payment links → Open payment flow in webview
- Notification links → Route to specific content

---

> **Parent**: [← Cross-Cutting](../README.md)
