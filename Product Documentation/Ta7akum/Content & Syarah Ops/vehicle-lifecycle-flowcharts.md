# Vehicle Lifecycle Flowcharts

Below are the 9 distinct lifecycle workflows for vehicles entering the Syarah platform, categorized by ownership, origin, and condition.

## 1. Owned Cars (Fleet / Auction) — Used

```mermaid
graph TD
    A[ERPNext<br>Purchase Requisition/Order] --> B[ERPNext<br>Pending Receival at Warehouse]
    B --> C[ERPNext Pricing Evaluator<br>Sets Cost Price]
    C --> D[Syarah Ops at Warehouse<br>Inspection & Photography]
    D --> E[Ta7akum Content Team<br>Sets Selling Price & Reviews]
    E --> F([Published on Syarah.com as Used])
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    A:::erp
    B:::erp
    C:::erp
    D:::ops
    E:::ta7akum
```

---

## 2. Owned Cars (Individual / Sell-to-Syarah) — Used

```mermaid
graph TD
    A[Syarah.com<br>Sell My Car Request] --> B[ERPNext<br>Generates Appointment]
    B --> C[Syarah Ops<br>Single Agent Dispatched]
    C --> D{Agent performs both<br>Inspection & Photography}
    D -->|Car Unfit| E([Agent Deletes Post])
    D -->|Car Fit| F[ERPNext Pricing Evaluator<br>Sets Price based on Inspection]
    F --> G[Ta7akum Content Team<br>Reviews Post]
    G --> H([Published on Syarah.com as Used])
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    B:::erp
    F:::erp
    C:::ops
    D:::ops
    G:::ta7akum
```

---

## 3. Owned Cars (Individual / Sell-to-Syarah) — New (Switched)

```mermaid
graph TD
    A[Syarah.com<br>Sell My Car Request] --> B[ERPNext<br>Generates Appointment]
    B --> C[Syarah Ops<br>Single Agent Dispatched]
    C --> D{Agent performs both<br>Inspection & Photography}
    D -->|Car Unfit| E([Agent Deletes Post])
    D -->|Car Fit| F[ERPNext Pricing Evaluator<br>Sets Price based on Inspection]
    F --> G[Ta7akum Content Team<br>Reviews Post]
    G --> H[Moderation actively switches<br>condition from Used to New]
    H --> I([Published on Syarah.com as New])
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    B:::erp
    F:::erp
    C:::ops
    D:::ops
    G:::ta7akum
    H:::ta7akum
```

---

## 4A. Owned Cars (Type A: Plated "Used-to-New") — New

```mermaid
graph TD
    A[ERPNext<br>Added 1-by-1 via specific VIN<br>No VAT Invoice, ODO > 0] --> B[Ta7akum<br>Initially added as Used]
    B --> C[Ta7akum<br>Switched to New]
    C --> D[Syarah Ops<br>Photography Only]
    D --> E[ERP/Ta7akum<br>Price Evaluated/Set]
    E --> F[Ta7akum Content Team<br>Reviews Post]
    F --> G([Published on Syarah.com as New])
    G --> H((On Order:<br>Specific VIN Reserved))
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    A:::erp
    B:::ta7akum
    C:::ta7akum
    D:::ops
    E:::erp
    F:::ta7akum
```

---

## 4B. Owned Cars (Type B: Shared SKU) — True New

```mermaid
graph TD
    A[ERPNext<br>Bulk Added by Make/Model/Trim + QTY<br>With VAT Invoice, ODO = 0] --> B[ERP/Ta7akum<br>Price Evaluated/Set]
    B --> C[Ta7akum<br>Uses existing Specs Templates<br>& Stock Photos]
    C --> D[Ta7akum Content Team<br>Reviews Post]
    D --> E([Published on Syarah.com as New])
    E --> F((On Order:<br>Checks QTY from ERP,<br>No VIN reserved))
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    A:::erp
    B:::erp
    C:::ta7akum
    D:::ta7akum
```

---

## 5. Consigned Cars (Individual / Sell-to-Syarah) — Used

```mermaid
graph TD
    A[Syarah.com<br>Sell My Car Request] --> B[ERPNext<br>Generates Appointment]
    B --> C[Syarah Ops<br>Single Agent Dispatched]
    C --> D{Agent performs both<br>Inspection & Photography}
    D -->|Car Unfit| E([Agent Deletes Post])
    D -->|Car Fit| F[Syarah Ops<br>Agent inputs Seller's<br>Requested Price]
    F --> G[Ta7akum Content Team<br>Reviews Post]
    G --> H([Published on Syarah.com as Used])
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    B:::erp
    C:::ops
    D:::ops
    F:::ops
    G:::ta7akum
```

---

## 6. Consigned Cars (Individual / Sell-to-Syarah) — New (Switched)

```mermaid
graph TD
    A[Syarah.com<br>Sell My Car Request] --> B[ERPNext<br>Generates Appointment]
    B --> C[Syarah Ops<br>Single Agent Dispatched]
    C --> D{Agent performs both<br>Inspection & Photography}
    D -->|Car Unfit| E([Agent Deletes Post])
    D -->|Car Fit| F[Syarah Ops<br>Agent inputs Seller's<br>Requested Price]
    F --> G[Ta7akum Content Team<br>Reviews Post]
    G --> H[Moderation actively switches<br>condition from Used to New]
    H --> I([Published on Syarah.com as New])
    
    classDef erp fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    B:::erp
    C:::ops
    D:::ops
    F:::ops
    G:::ta7akum
    H:::ta7akum
```

---

## 7. Consigned Cars (Commercial) — Used

```mermaid
graph TD
    A[Syarah Ops<br>Whoever starts first<br>creates post in Ta7akum] --> B{Photographer & Inspector<br>dispatched}
    B --> C{Perform respective tasks}
    C -->|Car Unfit| D([Agent Deletes Post])
    C -->|Car Fit| E[Syarah Ops<br>Photographer inputs Price]
    E --> F[Ta7akum Content Team<br>Reviews Post]
    F --> G([Published on Syarah.com as Used])
    
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    A:::ops
    B:::ops
    C:::ops
    E:::ops
    F:::ta7akum
```

---

## 8. Consigned Cars (Commercial) — New

```mermaid
graph TD
    A[New Cars Sales Team<br>Sources Car] --> B[Ta7akum<br>Post created manually via<br>Specs Templates]
    B --> C[Syarah Ops<br>Photography requested by<br>Sales Team]
    C --> D[Ta7akum<br>Ops team records Source Location<br>& Supplier Base Price]
    D --> E[Ta7akum<br>Selling Price is set]
    E --> F[Ta7akum Content Team<br>Reviews Post]
    F --> G([Published on Syarah.com as New])
    
    classDef ops fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef ta7akum fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    
    B:::ta7akum
    C:::ops
    D:::ta7akum
    E:::ta7akum
    F:::ta7akum
```
