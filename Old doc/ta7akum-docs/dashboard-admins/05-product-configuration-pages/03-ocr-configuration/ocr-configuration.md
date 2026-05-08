# OCR Configuration

> **What it is**: Configure **Optical Character Recognition (OCR)** settings — how the system automatically reads and extracts data from uploaded documents.

---

## What Gets OCR'd

| Document | Data Extracted |
|----------|---------------|
| **National ID** | Name, ID number, date of birth, expiry |
| **Car Registration** | Plate number, chassis/VIN, owner name |
| **Bank Transfer Receipt** | Amount, date, sender, reference number |
| **Insurance Policy** | Policy number, coverage dates, insured vehicle |

---

## Configuration

| Setting | Description |
|---------|-------------|
| **Enabled/Disabled** | Turn OCR on/off per document type |
| **Confidence Threshold** | Minimum OCR accuracy to auto-accept data (e.g., 90%) |
| **Manual Review** | Below threshold → flag for human review |
| **Field Mapping** | Which extracted fields map to which order fields |

---

## Business Value

- **Speed**: No manual data entry for common documents
- **Accuracy**: Reduces human transcription errors
- **Efficiency**: Agents spend less time on paperwork

---

> **Parent**: [← Product Configuration](../product-configuration-pages.md)
