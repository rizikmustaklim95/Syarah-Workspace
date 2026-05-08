# Mobile Translate Manager

> **What it is**: Manage **mobile app translations** — control text strings in the iOS and Android Syarah apps, separate from the website translations.

---

## Why Separate from Web?

The mobile apps have different UI elements, screen labels, and error messages from the website. While many strings overlap, the apps need their own translation management for:
- **App-specific screens** (push notification settings, camera permissions, etc.)
- **Platform-specific wording** (iOS vs. Android terminology)
- **Version-specific text** (different text for different app versions)

---

## Same Structure as Web Translate Manager

| Field | Description |
|-------|-------------|
| **Key** | Unique string identifier |
| **Arabic** | Arabic text |
| **English** | English text |
| **Platform** | iOS / Android / Both |
| **App Section** | Where in the app this string appears |
| **Status** | Translated / Needs Translation |

---

> **Parent**: [← Online Cars Admin](../README.md)
