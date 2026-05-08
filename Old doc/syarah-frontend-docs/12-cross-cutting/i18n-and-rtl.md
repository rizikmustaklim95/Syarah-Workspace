# i18n & RTL

> **How Syarah.com handles Arabic and English** — language switching, right-to-left layout, and translation.

---

## Language Support

| Language | URL | Direction | Primary |
|----------|-----|-----------|---------|
| **Arabic** | `syarah.com/` | RTL (Right-to-Left) | ✅ Yes |
| **English** | `syarah.com/en/` | LTR (Left-to-Right) | No |

---

## How It Works

### Translation System
- **Framework**: i18next with `react-i18next`
- **Translation files**: Built at deploy time via `npm run build-translations`
- **Scanner**: `i18next-scanner` extracts translatable strings from source code
- **Namespaces**: Translations grouped by feature (e.g., `web_home`, `web_search`)

### RTL Layout
- Arabic pages render in **right-to-left** direction
- Tailwind CSS handles most RTL via `dir="rtl"` on `<html>`
- Some components have explicit RTL/LTR logic via `useLang()` hook

### Language Detection
- **Browser**: `i18next-browser-languagedetector` detects preferred language
- **Server**: `i18next-http-middleware` handles SSR language detection
- Default: Arabic (Saudi audience is primary market)

---

## Content that Changes by Language

| Content | AR | EN |
|---------|----|----|
| Meta titles | سيارات للبيع في السعودية | Cars for Sale in Saudi Arabia |
| OG images | Arabic promotional image | English promotional image |
| Structured data | Arabic breadcrumbs | English breadcrumbs |
| USPs | Arabic text | English text |

---

> **Parent**: [← Cross-Cutting](../README.md)
