# Multimedia Extractor AI

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: CP Team

---

## What It Does

The Multimedia Extractor AI is the **intelligence engine behind car inspections**. It uses Google's Gemini AI to analyze inspection photos and voice recordings — automatically detecting damage, labeling findings, and extracting structured data from inspector voice notes.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Automates damage detection and finding documentation, reducing inspector workload and improving consistency |
| **Who uses it?** | Syarah Ops inspectors (via mobile app → server-side processing) |
| **What problem does it solve?** | Inspectors take photos and record voice notes — AI automatically identifies damage and transcribes findings instead of manual data entry |

> [!NOTE]
> **This is the server-side AI** referenced in Syarah Ops docs. The mobile app captures photos/audio and uploads them; this service runs the AI analysis. There is no on-device AI processing.

---

## AI Capabilities

### Image Analysis (Gemini Vision)

| Feature | Description |
|---------|-------------|
| **Damage detection** | Automatically identifies dents, scratches, cracks from photos |
| **Damage labeling** | Classifies damage type and location on the vehicle |
| **Severity assessment** | Rates damage severity (minor, moderate, severe) |
| **Multi-point analysis** | Analyzes multiple inspection points simultaneously |

### Audio Analysis (Voice Recognition)

| Feature | Description |
|---------|-------------|
| **Voice transcription** | Converts inspector voice notes to text |
| **Finding extraction** | Identifies specific findings from spoken descriptions |
| **Audio compression** | Compresses recorded audio before processing |
| **Format support** | M4A, WAV, OGG audio formats |

---

## How It Works

```mermaid
graph LR
    OPS["📱 Syarah Ops<br/>(Inspector)"] -->|Upload photo/audio| API["🤖 Multimedia Extractor<br/>(Laravel API)"]
    API --> Q["📋 Job Queue<br/>(Laravel Horizon)"]
    Q --> GEM["✨ Gemini AI"]
    GEM --> API
    API --> DASH["📊 Vue.js Dashboard<br/>(Quality Review)"]
```

| Step | What Happens |
|------|-------------|
| 1 | Inspector takes photos and records voice notes in Syarah Ops |
| 2 | Mobile app uploads media to Multimedia Extractor API |
| 3 | Media is queued for background processing (Laravel Horizon) |
| 4 | Gemini AI analyzes images for damage and transcribes audio |
| 5 | Results stored and available for review in Vue.js dashboard |

---

## Three-Part Architecture

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Backend API** | Laravel | Receives uploads, manages jobs, stores results |
| **Dashboard** | Vue.js | Quality review UI for operations team |
| **Mobile client** | KMP (part of Syarah Ops) | Capture and upload from the field |

---

## Administration Dashboard

The Vue.js dashboard allows the operations team to:

| Feature | Description |
|---------|-------------|
| **Review AI findings** | Verify or correct AI-generated damage labels |
| **View media** | Browse uploaded photos and audio with analysis results |
| **Job monitoring** | Track processing queue status |
| **Analytics** | AI accuracy metrics and processing volumes |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **AI accuracy** | Gemini vision is highly capable but requires human review for edge cases |
| **Processing time** | AI analysis is async — results not immediate |
| **Cost** | Gemini API has per-request pricing based on image/audio size |
| **Offline support** | Mobile app stores media locally if no connectivity; syncs later |
| **Quality gate** | Dashboard enables human-in-the-loop verification |
