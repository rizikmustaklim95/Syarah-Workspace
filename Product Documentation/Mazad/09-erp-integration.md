# Mazad — ERP Integration & Car Sync

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

ERPNext is the most critical external system for Mazad. It is the source of truth for car inventory — all cars that appear on the Mazad auction platform originate from ERPNext. The integration handles four key functions: fetching eligible aged inventory, downloading car images and inspection reports, processing Sadad deposit payments, and sending winner notifications after auctions conclude.

---

## Car Sync: The `fetch:cars` Command

The `fetch:cars` command is Mazad's primary data pipeline. It is the largest and most complex operation in the system (~42KB of code), responsible for pulling car data from ERPNext and Syarah.com, processing it, and storing it in Mazad's local database. The command runs on a scheduled basis (typically hourly) and tracks its own execution status for operational monitoring.

### How the Sync Works

```mermaid
graph TD
    A["fetch:cars runs<br/>(scheduled hourly)"] --> B["Step 1: Query ERPNext<br/>for aged cars"]
    B --> C["ERP returns car list<br/>with car_id + post_id"]
    C --> D{"Does car have<br/>a post_id?"}
    D -->|"Yes"| E["Step 2A: Fetch from<br/>Syarah.com API<br/>(batch mode)"]
    D -->|"No"| F["Step 2B: Fetch from<br/>ERPNext details API<br/>(parallel mode)"]
    E --> G["Extract car info<br/>from Syarah post"]
    F --> H["Extract car info<br/>from ERP details"]
    G --> I["Store/update<br/>in Mazad database"]
    H --> I
    I --> J["Queue background<br/>jobs for media"]
    J --> K1["DownloadCarImagesJob"]
    J --> K2["DownloadInspectionReportJob"]
    J --> K3["DownloadInspectionNotesJob"]
```

### Step-by-Step Process

**Step 1: Filter Cars from ERP**

The command calls ERPNext's `filter_cars` API with an `aging` parameter (number of days the car has been unsold). ERPNext returns a list of matching cars, each with a `car_id` and optionally a `post_id` (if the car has a corresponding listing on Syarah.com).

**Step 2: Two Processing Paths**

Cars are divided into two groups based on whether they have a `post_id`:

| Path | Source | When Used | Advantage |
|------|--------|-----------|-----------|
| **2A: Syarah.com** | Batch fetch via Syarah API using post IDs | Car has a matching Syarah.com listing | Richer data: full specifications, gallery images, inspection reports |
| **2B: ERPNext** | Parallel fetch via ERP API using car IDs | Car exists only in ERP (no Syarah listing) | Complete coverage — no car is left behind |

For **Syarah-sourced cars** (2A), the command uses batch fetching — sending multiple post IDs in a single API call — for efficiency. The response includes comprehensive car data: specifications, gallery images, inspection data, make/model information, and more.

For **ERP-only cars** (2B), the command uses parallel HTTP requests (configurable, default 5 concurrent requests) to fetch individual car details. This significantly reduces processing time compared to sequential fetching.

**Step 3: Data Extraction & Storage**

Each car's raw data is processed through the `CarSyncService`, which extracts and normalizes information including:

| Data Category | Fields Extracted |
|--------------|-----------------|
| **Identity** | External ID, VIN, plate number, post ID |
| **Classification** | Make, model, year, condition (new/used) |
| **Specifications** | Mileage, color, transmission, fuel type, engine, HP, drivetrain, seats, doors |
| **Descriptions** | Title (EN/AR), options, body type |
| **Inspection** | Accident status, inspection URL, inspection notes URL |
| **Origin** | Country of manufacture |

Cars without a valid `make_id` or `model_id` are skipped with a warning log.

**Step 4: Media Downloads (Background Jobs)**

After car data is stored, three separate background jobs are dispatched to download media asynchronously:

| Job | What It Downloads | Source |
|-----|-------------------|--------|
| **DownloadCarImagesJob** | Gallery photos (all images from Syarah post or ERP listing) | Syarah CDN or ERP storage |
| **DownloadSyarahInspectionReportJob** | PDF inspection report (Ta7akum) | Syarah CDN |
| **DownloadInspectionNotesJob** | Inspection notes document | ERP storage |

These run in the background queue so they don't block the main sync process. Images are stored in cloud storage and linked to the car record.

### Command Options

The `fetch:cars` command supports several operational flags:

| Flag | Purpose |
|------|---------|
| `--aging=N` | Filter cars by minimum days unsold (e.g., `--aging=80`) |
| `--force-full` | Re-process everything including images and inspection reports |
| `--force-data` | Re-process car data only (skip media downloads) |
| `--recheck-without-posts` | Re-check cars without post IDs for new Syarah listings |
| `--dry-run` | Preview what would happen without making changes |
| `--debug` | Enable verbose output showing raw API responses |
| `--batch-size=N` | Cars per batch (default: 50) |
| `--parallel=N` | Concurrent ERP API requests (default: 5) |
| `--seed` | Development mode for generating test data |

### Execution Tracking

Every run of `fetch:cars` creates or updates a `CommandExecution` record in the database, tracking:

| Field | Example |
|-------|---------|
| **Status** | Running → Completed / Failed |
| **Parameters** | `{aging: 80, batch-size: 50, parallel: 5}` |
| **Summary** | `{total: 120, processed: 115, errors: 5, skipped: 30}` |
| **Timestamps** | Started at, completed at |
| **Error** | Specific error message if failed |

This gives the operations team visibility from the admin panel into whether car syncing is healthy.

### Duplicate Prevention

The sync command uses `updateOrCreate` with `external_id` as the unique key. This means:
- **New cars**: Created in the database
- **Existing cars**: Updated with fresh data (unless `--force-full` is off, in which case they're skipped)
- **No duplicates**: The `external_id` ensures each ERP car appears exactly once in Mazad

### Recheck Without Posts

A special `--recheck-without-posts` mode exists for cars that were originally synced from ERP (path 2B) without a Syarah.com post. When run, the command:
1. Finds all cars in the database that have no `post_id`
2. Attempts to match them against Syarah.com using the "Ta7akum" lookup
3. If a matching post is found, updates the car with the richer Syarah data

This is useful because some cars may not have a Syarah listing when first synced but may gain one later.

---

## Sadad Integration (via ERPNext)

Sadad bank transfer payments for deposits are processed through ERPNext, not directly by Mazad.

### Flow

```mermaid
graph LR
    A["User selects<br/>'Pay by Sadad'"] --> B["Mazad requests<br/>invoice from ERP"]
    B --> C["ERP generates<br/>Sadad invoice"]
    C --> D["Invoice SMS sent<br/>to user's phone"]
    D --> E["User pays via<br/>banking app"]
    E --> F["ERP confirms<br/>payment"]
    F --> G["Webhook to Mazad:<br/>Deposit status = Paid"]
```

Mazad sends the user's details and deposit amount to ERPNext. ERPNext creates the Sadad invoice and sends an SMS with the invoice number. When the payment is confirmed by the banking system, ERPNext notifies Mazad via webhook, and the user's deposit status is updated.

---

## Winner Notification to ERPNext

When the admin selects a winner in the admin panel, Mazad sends a webhook to ERPNext containing:

| Field | Description |
|-------|-------------|
| **Winner phone** | The winning user's phone number |
| **Post ID** | The Syarah.com post ID for the car |
| **Final price** | The winning bid amount |
| **Winner name** | The user's display name |

ERPNext uses this information to update the car's sales record, create a delivery order, and initiate the post-auction handoff process.

---

## Data Flow Summary

```mermaid
graph LR
    subgraph "ERPNext"
        E1["Car inventory<br/>(aged stock)"]
        E2["Sadad invoices"]
        E3["Winner records"]
    end

    subgraph "Mazad"
        M1["fetch:cars<br/>(sync command)"]
        M2["Deposit flow"]
        M3["Winner selection"]
    end

    subgraph "Syarah.com"
        S1["Post data<br/>(rich car details)"]
    end

    E1 -->|"Hourly sync"| M1
    S1 -->|"Batch fetch<br/>(if post_id exists)"| M1
    M2 -->|"Generate invoice"| E2
    E2 -->|"Payment webhook"| M2
    M3 -->|"Winner webhook"| E3
```
