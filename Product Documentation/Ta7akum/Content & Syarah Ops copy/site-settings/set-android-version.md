# Set Android Version

## What This Page Does

The **Set Android Version** (also referenced as mobile app version management) controls the minimum required Android version for the Syarah Ops mobile application. When the Content & Syarah Ops team or engineering team pushes a critical update to the Syarah Ops Android app, this setting determines:

- Whether users see a **soft update** prompt (optional, can be dismissed)
- Whether users see a **force update** prompt (mandatory, blocks app usage)

---

## Where to Find It

**Ta7akum → Site Settings → Set Android Version**

Internally managed via: `SiteController`

---

## Who Can Access

| Role | View | Update |
|------|------|--------|
| Admin / New Admin | ✅ | ✅ |
| Content Team | ✅ | ❌ |

---

## Fields

| Field | Description |
|-------|-------------|
| **Current Version** | The latest version number deployed to production |
| **Minimum Supported Version** | The oldest version that is allowed to function without a force update |
| **Force Update Version** | If the user's app version is below this number, they see a mandatory update screen and cannot proceed |
| **Soft Update Version** | If the user's app version is below this number but above the force update threshold, they see an optional update prompt |

---

## How It Works

1. When the Syarah Ops app launches, it calls the API to check the version requirements
2. The API compares the installed app version against the configured thresholds
3. Response determines the app behaviour:

| Scenario | App Behaviour |
|----------|---------------|
| App version ≥ Current Version | Normal operation, no prompt |
| App version < Soft Update threshold | Shows optional update dialog (user can dismiss) |
| App version < Force Update threshold | Shows mandatory update screen (user cannot proceed) |

---

## Business Rules

1. **Force Update Blocks Usage** — If a user's app is below the force update threshold, they cannot access any app features until they update
2. **Soft Update is Dismissible** — Users below the soft threshold can skip the update and continue using the app
3. **Version Format** — Version numbers follow standard semantic versioning (e.g., 1.2.3)
4. **Coordination Required** — Changing version thresholds should be coordinated with the mobile engineering team to ensure the new version is available on the app store before enforcing updates
