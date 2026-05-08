# Purchase Report

> **What it is**: The **inspection-based purchase report** — a detailed, downloadable PDF showing the full condition assessment of a car that Syarah is purchasing (or has purchased).

---

## What This Report Contains

This is NOT a financial purchase ledger. It's the **inspection PDF report** generated when Syarah sources and buys a used car. It documents:

| Section | Content |
|---------|---------|
| **Car Details** | Make, model, year, VIN, color, mileage |
| **Inspection Findings** | All normal damage assessments by category |
| **Body Canvas** | Visual diagram showing damage locations on the car body |
| **Damage Points** | Specific point findings mapped on the canvas |
| **NAAA Grade** | Overall condition score |
| **Photos** | Inspection photos linked to findings |

---

## Multi-Language Support

The report can be generated in **Arabic** or **English**, with proper RTL/LTR formatting.

---

## PDF Download

The report generates a full PDF document using:
1. Admin clicks "Download" 
2. System renders the report as HTML
3. HTML is sent to a PDF conversion service (Api2Pdf via headless Chrome)
4. PDF is returned as a downloadable file

The PDF is formatted for A4 paper with minimal margins, making it suitable for printing and archiving.

---

## Who Uses This

| Role | Why |
|------|-----|
| **Sourcing team** | Evaluate car condition before making a purchase offer |
| **Accounting** | Document the condition at time of purchase for asset records |
| **Legal** | Evidence of condition if disputes arise after purchase |
| **Quality** | Track consistency of cars being sourced |

---

> **Parent**: [← Accounting](../accounting.md)
