# Inspections Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: CP Team

---

## What It Does

The Inspections Service is the **engine behind car evaluations**. It manages the templates, inspection points, findings, ratings, and damage records that inspectors use when evaluating a vehicle. It's the largest microservice in the Syarah ecosystem.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Separates inspection logic from the monolith, enabling faster iteration on inspection templates and evaluation criteria |
| **Who uses it?** | Syarah Ops (inspectors), ERPNext (scheduling), Content Dashboard (quality review) |
| **What problem does it solve?** | Pre-defined templates ensure every car is evaluated consistently, with structured findings and severity ratings |

---

## How It Relates to Other Systems

> [!NOTE]
> **Important distinction**: ERPNext handles **appointment scheduling** (when/where inspections happen). The Inspections Service handles **what inspectors evaluate** (templates, points, findings).

```mermaid
graph LR
    ERP["📋 ERPNext<br/>(Appointments)"] --> OPS["🔧 Syarah Ops<br/>(Mobile App)"]
    OPS --> IS["🔍 Inspections Service<br/>(Templates & Findings)"]
    IS --> CD["📊 Content Dashboard<br/>(Quality Review)"]
```

---

## Core Concepts

### Templates

Templates define **what to inspect** for each type of evaluation.

| Concept | Description |
|---------|-------------|
| **Template** | A blueprint for an inspection type (e.g., "Pre-purchase Inspection") |
| **Template Type** | Category of template with recommendation reasons |
| **Group** | Sections within a template (e.g., "Exterior", "Engine", "Interior") |
| **Point** | Individual thing to check within a group (e.g., "Front bumper condition") |

### Findings

Findings are **what inspectors report** at each point.

| Concept | Description |
|---------|-------------|
| **Finding** | A specific observation at an inspection point |
| **Finding Type** | Category of finding (e.g., "Damage", "Wear", "Modification") |
| **Finding Severity** | How serious it is (e.g., "Minor", "Major", "Critical") |
| **Damage** | Specific damage record with details |

### Ratings

| Concept | Description |
|---------|-------------|
| **Inspection Rating** | Overall score for the completed inspection |
| **Recommendation** | Buy / Don't Buy recommendation based on findings |

---

## Data Model Overview

The service manages **18 data entities**:

| Entity | Purpose |
|--------|---------|
| **Inspection** | Core inspection record (4.3KB model) |
| **InspectionMetadata** | Additional inspection context data |
| **Template** | Inspection template blueprint |
| **TemplateType** | Template categorization |
| **Group** | Sections within a template |
| **Point** | Individual inspection checkpoints |
| **Finding** | Inspector observations |
| **FindingType** | Finding categorization |
| **FindingSeverity** | Severity levels |
| **Damage** | Specific damage records |
| **Media** | Photos/videos attached to findings |
| **InspectionRating** | Overall rating |

> The service also has **MongoDB support** for flexible document storage alongside the relational database.

---

## Content Dashboard

A separate admin interface for quality review:

| Feature | Description |
|---------|-------------|
| **Review inspections** | Quality team reviews completed inspections |
| **Template management** | Create and modify inspection templates |
| **Analytics** | Inspection quality metrics |


