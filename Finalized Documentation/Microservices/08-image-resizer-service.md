# Image Resizer Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The Image Resizer Service generates **dynamic photo thumbnails** for car images across all Syarah platforms. Instead of storing dozens of sizes per photo, this service creates any size on-demand and caches it for future requests.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Delivers optimized images at the right size for every screen, reducing page load times and storage costs |
| **Who uses it?** | Syarah.com, KMP app, Mazad — anywhere car photos are displayed |
| **What problem does it solve?** | A 5MB original photo doesn't need to load on a mobile listing card — this service delivers a 50KB thumbnail instead |

---

## How It Works

```mermaid
graph LR
    USER["👤 User's Browser"] --> CDN["☁️ CDN"]
    CDN --> IR["🖼️ Image Resizer<br/>(AWS Lambda)"]
    IR --> S3C{"S3 Cache?"}
    S3C -->|Hit| IR
    S3C -->|Miss| S3O["📦 S3 Original"]
    S3O --> IR
    IR --> CDN
    CDN --> USER
```

| Step | What Happens |
|------|-------------|
| 1 | User requests a car photo at a specific size |
| 2 | CDN checks if it has a cached version |
| 3 | If not cached, request hits Image Resizer Lambda |
| 4 | Lambda checks S3 for a cached thumbnail |
| 5 | If not cached, fetches original photo, resizes, and stores thumbnail |
| 6 | Resized image returned and cached at CDN + S3 levels |

---

## Available Sizes

The service has **preset thumbnail sizes** for common use cases:

| Size | Typical Use |
|------|------------|
| **0x99** | Tiny thumbnail (listing grid) |
| **0x154** | Small card thumbnail |
| **0x300** | Medium listing card |
| **0x480** | Large card / hero thumbnail |
| **0x960** | Full-width hero image |

---

## Image Format Support

| Feature | Details |
|---------|---------|
| **Input formats** | JPEG, PNG, HEIF/HEIC (iPhone photos), WebP |
| **Output formats** | WebP (default — smaller files), JPEG, AVIF |
| **Auto-rotation** | Corrects iPhone photo orientation automatically |
| **Quality compression** | Configurable quality vs. file size tradeoff |

---

## On-the-fly Customization

When enabled, images can be fine-tuned via URL parameters:

| Parameter | What It Does |
|-----------|-------------|
| **sharpen** | Increase image sharpness |
| **quality** | Adjust compression quality |
| **normalize** | Auto-adjust contrast |
| **brightness** | Increase/decrease brightness |

> Customized images bypass the cache and are generated fresh each time.

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Cost** | AWS Lambda charges per invocation — high-traffic images are cached to minimize cost |
| **Performance** | CDN caching means most users get sub-100ms load times |
| **Storage savings** | Only original photos stored; thumbnails generated on demand |
| **iPhone photos** | HEIF/HEIC support ensures iPhone uploads work correctly |
