# Multimedia Extractor AI

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — ImageAnalysisController.php, AudioAnalysisController.php, DashboardController.php, ProjectController.php, ApiKeyController.php, GeminiModelsController.php, ModelPricingController.php)  
> **Team**: SE Team

---

## What It Does

The Multimedia Extractor AI is an **AI-powered media analysis platform** that inspectors use during car inspections. Inspectors take photos and audio recordings of vehicles using the SyarahOps/KMP mobile app; this service analyzes those files using Google Gemini AI to automatically extract critical vehicle information — VIN numbers, odometer readings, license plate numbers, vehicle make/model/year/color, and structured inspection results. It replaces the need for manual data entry of vehicle details during inspections.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Eliminates manual data entry during car inspections. Instead of inspectors typing VIN numbers and reading odometer values, they photograph these details and AI extracts the data automatically |
| **Who uses it?** | Inspectors via SyarahOps/KMP app (primary users), Operations team via web dashboard (monitoring), inspection workflow automation |
| **What problem does it solve?** | Manual data entry is slow, error-prone, and frustrating. VIN numbers are 17 characters — easy to mistype. This service reads them from photos with AI accuracy and speed |
| **AI Model** | Google Gemini (configurable model per project — supports multiple Gemini versions) |

---

## How It Works

### The Inspection Photo Analysis Flow

```mermaid
sequenceDiagram
    participant Inspector as Inspector (SyarahOps/KMP)
    participant API as Multimedia Extractor API
    participant Queue as Job Queue (Horizon)
    participant AI as Google Gemini AI
    participant S3 as AWS S3

    Inspector->>API: POST /api/v2/images/analyze (photos[] + audios[] + prompt)
    API->>API: Authenticate via API key
    API->>API: Store files in local temp storage
    API->>API: Create ImageAnalysisJob (status: pending)
    API->>Queue: Dispatch AnalyzeImagesAction
    API-->>Inspector: 202 Accepted (job_id)

    Queue->>AI: Send images + prompt to Gemini
    AI-->>Queue: Extracted data (VIN, odometer, plate, etc.)
    Queue->>S3: Upload processed images
    Queue->>API: Update job → completed

    Inspector->>API: GET /api/v2/images/{job_id}/status
    API-->>Inspector: Job results with extracted vehicle data
```

### What Data Gets Extracted

When an inspector photographs a car, the AI extracts:

| Data Point | Where It Comes From | Use |
|------------|---------------------|-----|
| **VIN** | Dashboard photo, door sticker, or registration card | Unique vehicle identification |
| **Odometer** | Dashboard/instrument cluster photo | Mileage verification |
| **License Plate** | Front/rear plate photos | Identity verification |
| **Plate Text** | Arabic + English characters on plate | Plate decoding (3 separate fields) |
| **Make Year** | Registration or VIN decoding | Vehicle valuation |
| **Make ID** | AI + Syarah catalog matching | Catalog linking |
| **Model ID** | AI + Syarah catalog matching | Catalog linking |
| **Color ID** | Exterior photos | Listing accuracy |
| **Trim ID** | Badge/features identification | Specification matching |
| **Inspection Results** | Structured analysis per subcategory | Inspection report generation |

### Audio Analysis

The service also processes **audio recordings** from inspections:

| Feature | Detail |
|---------|--------|
| **Audio formats** | MP3, WAV, M4A, OGG (with FFmpeg for compression) |
| **Use case** | Engine sound analysis, inspector voice notes |
| **Queue** | Separate `AudioAnalysisJob` for audio-specific processing |
| **Compression** | Automatic audio compression before sending to Gemini (reduces API costs) |

---

## Multi-Tenant Project System

The service supports multiple projects and API keys for different use cases:

```mermaid
flowchart TD
    P1[Project: SyarahOps Inspection] --> K1[API Key: Production]
    P1 --> K2[API Key: Staging]
    P2[Project: Quality Audit] --> K3[API Key: QA Team]
    K1 --> S1[Settings: Gemini Model, Pricing, Quotas]
    K2 --> S2[Settings: Gemini Model, Pricing, Quotas]
```

| Component | Description |
|-----------|-------------|
| **Project** | A logical grouping (e.g., "SyarahOps Inspection", "Quality Audit") |
| **API Key** | Authentication key tied to a project, with its own settings, quotas, and usage tracking |
| **Merged Settings** | Each API key has Prism/AI settings that define which Gemini model to use, quality thresholds, etc. |
| **Usage Tracking** | Every API call records usage (input tokens, output tokens, thinking tokens, estimated cost) |

---

## Mobile-First Design

The API is designed specifically for mobile inspector workflows:

| Header | Purpose |
|--------|---------|
| `X-Username` | Inspector's username |
| `X-User-Email` | Inspector's email |
| `X-Inspection-Id` | The inspection this analysis belongs to |
| `X-Client-Platform` | `ios` or `android` |
| `X-App-Version` | SyarahOps/KMP app version |

These headers are captured as **metadata** on each job, enabling:
- Tracing which inspector submitted which photos
- Linking analysis results back to specific inspections
- Platform-specific debugging

---

## API Endpoints

| Method | Endpoint | Purpose | Auth |
|:------:|----------|---------|:----:|
| **POST** | `/api/v2/images/analyze` | Submit images + audio for AI analysis | API Key |
| **GET** | `/api/v2/images/{jobId}/status` | Get analysis results | API Key |

### Submit Analysis Request

**Input**: Up to N images and/or audio files + a text prompt  
**Output**: Job ID with queue confirmation (HTTP 202 Accepted)  
**Processing**: Asynchronous via Laravel Horizon queue

### Get Analysis Results

When the job completes, the response includes:

| Field | Description |
|-------|-------------|
| `data.vin` | Extracted VIN number |
| `data.odometer` | Extracted odometer reading |
| `data.plate_number` | Extracted plate number |
| `data.plate_text_1/2/3` | Plate text segments |
| `data.make_year` | Vehicle manufacture year |
| `data.make_id`, `model_id`, `color_id`, `trim_id` | Vehicle catalog IDs |
| `data.inspection_subcategory.Results[]` | Structured inspection findings |
| `data.images[]` | Temporary S3 URLs (1-hour expiry) for uploaded images |
| `data.audios[]` | Temporary S3 URLs (1-hour expiry) for uploaded audio |
| `data.usage` | Token consumption and estimated cost |
| `data.metadata` | Project, API key, mobile user info |

### Job Statuses

| Status | Meaning |
|--------|---------|
| **pending** | Job created, queued for processing |
| **processing** | AI is analyzing the files |
| **completed** | Analysis finished — results available |
| **failed** | Processing error occurred |

---

## Web Dashboard

Beyond the API, the service includes a full web dashboard for monitoring and management:

### Dashboard Features

| Feature | Controller | Purpose |
|---------|-----------|---------|
| **Overview** | DashboardController (7.7KB) | Statistics, recent jobs, success rates |
| **Projects** | ProjectController (4.2KB) | Create/manage analysis projects |
| **API Keys** | ApiKeyController (5.4KB) | Generate/revoke API keys per project |
| **Gemini Models** | GeminiModelsController (4.2KB) | Configure which AI models are available |
| **Model Pricing** | ModelPricingController (3.6KB) | Track costs per model |
| **Activity Log** | ActivityLogController (4.2KB) | Audit trail of all actions |
| **Image Jobs** | ImageAnalysisJobController (4.8KB) | Browse/manage analysis jobs |
| **Audio Jobs** | AudioAnalysisJobController (3.1KB) | Browse/manage audio analysis jobs |
| **Users** | UserController (3.7KB) | User management |

---

## Cost Tracking

Each analysis job tracks AI usage costs:

| Metric | Description |
|--------|-------------|
| **input_tokens** | Tokens consumed reading images/audio |
| **output_tokens** | Tokens in the AI's response |
| **thinking_tokens** | Tokens used for reasoning (Gemini thinking mode) |
| **total_tokens** | Sum of all tokens |
| **estimated_cost** | Monetary cost estimate for this analysis |
| **model_used** | Which Gemini model processed this request |

This enables:
- Per-project cost allocation
- Budget monitoring and alerts
- Model selection optimization (cheaper models for simple tasks)

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **SyarahOps / KMP** | Inbound | Inspection photos and audio → analysis requests |
| **Google Gemini** | Outbound | Images/audio → extracted vehicle data |
| **AWS S3** | Both | Store uploaded media, retrieve processed results |
| **Inspection Workflow** | Outbound | VIN, odometer, plate data flows back to inspection record |
| **Image Resizer Service** | Related | Thumbnails for inspected car photos |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Accuracy** | AI-extracted VIN numbers eliminate manual typing errors (17-character codes) |
| **Speed** | Analysis typically completes in 5-15 seconds vs. manual entry taking 2-5 minutes |
| **Asynchronous** | Non-blocking — inspector can continue working while analysis runs |
| **Multi-modal** | Handles images AND audio in a single request |
| **Cost awareness** | Full token/cost tracking per job enables budget management |
| **Audit trail** | Activity logging tracks who submitted what and when |
| **Mobile-optimized** | Custom headers capture inspector identity and inspection context |
| **Model flexibility** | Different Gemini models can be assigned per project (fast vs. accurate) |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [SyarahOps](../SyarahOps/) | Inspector mobile app that submits photos for analysis |
| [Image Resizer Service](08-image-resizer-service.md) | Processes thumbnails for inspection photos |
| [Ta7akum — Inspections](../Ta7akum/05-inspections.md) | Inspection workflow that receives AI-extracted data |

---

*Verified against: `multimedia-extractor-ai` repository — `app/Http/Controllers/Api/ImageAnalysisController.php` (427 lines: analyze with image+audio upload, job creation with mobile headers, AnalyzeImagesAction dispatch, status with VIN/odometer/plate/make extraction), `app/Http/Controllers/Api/AudioAnalysisController.php` (9.8KB: audio-specific analysis), `app/Http/Controllers/DashboardController.php` (7.7KB), `app/Http/Controllers/ProjectController.php` (4.2KB), `app/Http/Controllers/ApiKeyController.php` (5.4KB), `app/Http/Controllers/GeminiModelsController.php` (4.2KB), `app/Http/Controllers/ModelPricingController.php` (3.6KB), `app/Http/Controllers/ActivityLogController.php` (4.2KB).*
