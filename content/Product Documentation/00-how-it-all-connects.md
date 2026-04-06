# Syarah — High Level Platforms Integration

> A business-level overview of how all Syarah platforms work together to power the end-to-end car buying, selling, and after-sales experience.

---

## The Five Platforms

| Platform | Who Uses It | What It Does |
|----------|------------|--------------|
| **Syarah.com** | Customers (buyers & sellers) | The online marketplace where customers browse, buy, sell, and finance cars |
| **Mazad** | Customers (bidders) | The auction platform where customers bid on used cars |
| **Ta7akum** | Syarah operations & business teams | The admin panel for managing listings, orders, pricing, content, and configuration |
| **ERPNext** | Syarah operations, finance & warehouse teams | The back-office system for inventory, procurement, accounting, workshop, shipping, and warranty |
| **Syarah Ops** | Inspectors & photographers (field agents) | The mobile app used in the field for car inspections and photography |

---

## How They All Connect

```mermaid
graph TB
    subgraph "👤 Customer-Facing"
        SY["🌐 Syarah.com\nBrowse · Buy · Sell · Finance"]
        MZ["🔨 Mazad\nBid · Win · Pay Deposit"]
    end

    subgraph "👨‍💼 Internal Operations"
        TA["⚙️ Ta7akum\nManage Listings · Orders · Config"]
        OPS["📱 Syarah Ops\nInspect · Photograph · Checklist"]
    end

    subgraph "🏢 Back-Office"
        ERP["📊 ERPNext\nInventory · Finance · Workshop · Shipping"]
    end

    subgraph "🔗 Integration Hub"
        SV["SingleView API\n(Central Middleware)"]
    end

    SY <-->|"Orders, Cars, Pricing"| SV
    MZ <-->|"Auction Results, Deposits"| SV
    TA <-->|"Config, Orders, Listings"| SV
    OPS <-->|"Inspections, Photos"| SV
    SV <-->|"All Business Data"| ERP
```

---

## The Car Lifecycle — Across All Platforms

This is the journey of a car through the entire Syarah ecosystem, from sourcing to after-sales:

```mermaid
graph TD
    subgraph "1️⃣ SOURCING"
        A1["Fleet Dealer offers cars\nfor bulk purchase"]
        A2["Individual Seller wants\nto sell their car"]
        A3["Auction car unsold\nfor 80+ days"]
    end

    subgraph "2️⃣ EVALUATION"
        B1["Inspector dispatched\nvia Syarah Ops 📱"]
        B2["Inspection report\ncompleted with photos"]
        B3["Price evaluation\nin ERPNext"]
    end

    subgraph "3️⃣ PREPARATION"
        C1["Car received at\nSyarah warehouse"]
        C2["Workshop refurbishment\n& detailing"]
        C3["Professional photography\nvia Syarah Ops 📱"]
    end

    subgraph "4️⃣ LISTING"
        D1["Car published on\nSyarah.com 🌐"]
        D2["Car listed on\nMazad auction 🔨"]
        D3["Listing managed\nvia Ta7akum ⚙️"]
    end

    subgraph "5️⃣ SALE"
        E1["Customer buys\non Syarah.com"]
        E2["Bidder wins\non Mazad"]
        E3["Order created\nin ERPNext 📊"]
    end

    subgraph "6️⃣ DELIVERY"
        F1["Shipping arranged\nvia ERPNext"]
        F2["Ownership transfer\n(Tanazul document)"]
        F3["Car delivered\nto customer"]
    end

    subgraph "7️⃣ AFTER-SALES"
        G1["Warranty claim\nif issue arises"]
        G2["Workshop repair\nvia ERPNext"]
        G3["Return request\nif unsatisfied"]
    end

    A1 --> B3
    A2 --> B1
    A3 --> B3
    B1 --> B2
    B2 --> B3
    B3 --> C1
    C1 --> C2
    C2 --> C3
    C3 --> D1
    C3 --> D2
    D1 --> E1
    D2 --> E2
    D3 -.->|"manages"| D1
    D3 -.->|"manages"| D2
    E1 --> E3
    E2 --> E3
    E3 --> F1
    F1 --> F2
    F2 --> F3
    F3 --> G1
    F3 --> G3
    G1 --> G2
    G3 --> G2
```

---

## Platform Responsibilities by Business Function

### 🚗 Car Sourcing & Procurement

| Activity | Platform | Who Does It |
|----------|----------|-------------|
| Fleet dealer submits bulk offer | ERPNext (Fleet Sourcing) | Procurement team |
| Customer requests to sell their car | Syarah.com → ERPNext | Customer initiates, ops team processes |
| Inspect seller's car | Syarah Ops (mobile) | Field inspector |
| Generate inspection report | Syarah Ops → ERPNext | Inspector + system |
| Evaluate and price the car | ERPNext (Car Pricing) | Pricing team |
| Approve purchase | ERPNext | Procurement manager |
| Create purchase order | ERPNext (Buying) | Procurement team |

### 🏭 Car Preparation & Publishing

| Activity | Platform | Who Does It |
|----------|----------|-------------|
| Receive car at warehouse | ERPNext (Stock) | Warehouse team |
| Track SLA: purchase-to-post time | ERPNext (Tracking Dashboard) | Operations manager |
| Send car to workshop for refurbishment | ERPNext (Workshop) | Workshop coordinator |
| Manage spare parts for refurbishment | ERPNext (Spare Parts) | Parts manager |
| Polish and detail the car | ERPNext (Publishing Pipeline) | Detailing team |
| Photograph the car professionally | Syarah Ops (mobile) | Photographer |
| Verify photos and car details | Ta7akum (Online Cars Admin) | Content team |
| Publish the car listing | Ta7akum → Syarah.com | Content team |
| List car in auction | Ta7akum → Mazad | Auction manager |

### 💰 Sales & Payments

| Activity | Platform | Who Does It |
|----------|----------|-------------|
| Customer browses cars | Syarah.com | Customer |
| Customer bids on auction car | Mazad | Customer |
| Customer pays deposit (Sadad) | Mazad → ERPNext | Customer + system |
| Customer pays for car (cash) | Syarah.com | Customer |
| Customer applies for financing | Syarah.com (via Arib) | Customer |
| Sales order created | ERPNext | Automatic |
| Invoice generated | ERPNext (Accounting) | Finance team |
| Payment reconciled | ERPNext (Payments) | Finance team |
| Order tracked and managed | Ta7akum (Orders Admin) | Operations team |

### 🚚 Delivery & Logistics

| Activity | Platform | Who Does It |
|----------|----------|-------------|
| Shipping order created | ERPNext (Shipping) | Logistics team |
| Inbound shipping (supplier → warehouse) | ERPNext | Logistics team |
| Outbound shipping (warehouse → customer) | ERPNext | Logistics team |
| Internal transfer between warehouses | ERPNext | Logistics team |
| Ownership transfer document (Tanazul) | ERPNext (Documents) | Legal/operations team |
| Customer tracks delivery status | Syarah.com (Order Tracking) | Customer |

### 🔧 After-Sales (Warranty, Returns, Maintenance)

| Activity | Platform | Who Does It |
|----------|----------|-------------|
| Customer reports issue | Syarah.com | Customer |
| Warranty claim created & reviewed | ERPNext (Warranty) | Warranty team |
| Car sent to workshop for repair | ERPNext (Workshop) | Workshop coordinator |
| Customer requests return | Syarah.com → ERPNext | Customer initiates, ops processes |
| Return inspected and processed | ERPNext (Returns) | Returns team |
| Refund issued | ERPNext (Accounting) | Finance team |
| Post-sale maintenance request | ERPNext (Workshop) | Customer service team |

---

## What Each Team Uses

| Team | Primary Platform | Also Uses |
|------|-----------------|-----------|
| **Buyer (Customer)** | Syarah.com | Mazad (for auctions) |
| **Seller (Customer)** | Syarah.com | — |
| **Content Team** | Ta7akum | — |
| **Procurement Team** | ERPNext | — |
| **Pricing Team** | ERPNext | — |
| **Warehouse Team** | ERPNext | — |
| **Workshop Team** | ERPNext | — |
| **Logistics Team** | ERPNext | — |
| **Finance Team** | ERPNext | Ta7akum (for order review) |
| **Operations Manager** | Ta7akum | ERPNext (for dashboards) |
| **Customer Service** | Ta7akum | ERPNext (for warranty/returns) |
| **Field Inspector** | Syarah Ops (mobile) | — |
| **Photographer** | Syarah Ops (mobile) | — |
| **CRM / Sales Team** | ERPNext (Frappe CRM) | Ta7akum |
| **Auction Manager** | Ta7akum | Mazad admin, ERPNext |

---

## Key Business Flows (Cross-Platform)

### Flow 1: Customer Buys a Car on Syarah.com

```mermaid
sequenceDiagram
    participant C as 👤 Customer
    participant S as 🌐 Syarah.com
    participant T as ⚙️ Ta7akum
    participant E as 📊 ERPNext

    C->>S: Browses and selects a car
    C->>S: Pays deposit / full amount
    S->>E: Sales Order created (with Ta7akum Order ID)
    E->>T: Order visible in admin panel
    T-->>C: Order confirmation sent
    E->>E: Shipping order created
    E->>E: Tanazul (ownership transfer) prepared
    E-->>C: Car delivered
    Note over C,E: After-sales: warranty, returns handled via ERPNext
```

### Flow 2: Customer Sells a Car to Syarah

```mermaid
sequenceDiagram
    participant C as 👤 Customer
    participant S as 🌐 Syarah.com
    participant E as 📊 ERPNext
    participant O as 📱 Syarah Ops

    C->>S: Submits "Sell My Car" request
    S->>E: Individual Opportunity created
    E->>O: Inspector dispatched (appointment scheduled)
    O->>O: Inspector performs physical inspection
    O->>E: Inspection report uploaded with photos
    E->>E: Car evaluated and priced
    E-->>C: Price offer sent to customer
    C->>S: Accepts the offer
    E->>E: Purchase order created
    E->>E: Car enters publishing pipeline
    Note over E: Polish → Photograph → Publish
    O->>E: Photographer captures professional photos
    E->>S: Car listed on Syarah.com
```

### Flow 3: Customer Wins an Auction on Mazad

```mermaid
sequenceDiagram
    participant C as 👤 Customer
    participant M as 🔨 Mazad
    participant E as 📊 ERPNext
    participant T as ⚙️ Ta7akum

    C->>M: Places winning bid on a car
    M->>E: Set Winner notification sent
    E->>E: Sadad deposit invoice created
    E-->>C: SMS with Sadad payment details
    C->>C: Pays deposit via bank (Sadad)
    E->>M: Payment confirmed webhook
    M-->>C: Bidder status updated to "Paid"
    E->>E: Sales Order created (with Mazad ID)
    E->>T: Order visible in admin panel
    E->>E: Delivery process begins
```

### Flow 4: Car Refurbishment Pipeline

```mermaid
sequenceDiagram
    participant E as 📊 ERPNext
    participant W as 🔧 Workshop
    participant O as 📱 Syarah Ops
    participant T as ⚙️ Ta7akum
    participant S as 🌐 Syarah.com

    E->>E: Car received at warehouse
    E->>W: Refurbishment work order created
    W->>W: Spare parts requested & issued
    W->>W: Mechanical & cosmetic work done
    W->>E: Refurbishment complete
    E->>O: Photography task assigned
    O->>O: Photographer captures car photos
    O->>E: Photos uploaded
    E->>T: Car data ready for publication
    T->>S: Car listing published on website
    Note over E: SLA tracked: avg 14.95 days purchase→post
```

### Flow 5: Warranty Claim

```mermaid
sequenceDiagram
    participant C as 👤 Customer
    participant S as 🌐 Syarah.com
    participant E as 📊 ERPNext
    participant W as 🔧 Workshop

    C->>S: Reports issue with purchased car
    S->>E: Warranty Request created
    E->>E: Claim reviewed (coverage check)
    alt Covered by Warranty
        E->>W: Workshop repair order created
        W->>W: Car repaired
        W-->>C: Car returned to customer
    else Not Covered
        E-->>C: Claim rejected with explanation
    end
```

---

## Data Ownership Summary

| Data | Owned By | Consumed By |
|------|----------|-------------|
| Car Listings (what customers see) | Ta7akum + ERPNext | Syarah.com, Mazad |
| Car Inventory (stock, location, cost) | ERPNext | All platforms |
| Customer Orders | ERPNext | Ta7akum, Syarah.com |
| Pricing & Evaluations | ERPNext | Syarah.com, Mazad |
| Customer CRM Data | ERPNext (Frappe CRM) | Ta7akum |
| Inspection Reports | Syarah Ops → ERPNext | Ta7akum, Syarah.com |
| Car Photos | Syarah Ops → ERPNext → S3 | Syarah.com, Mazad, Ta7akum |
| Financial Records | ERPNext | — |
| Workshop / Repair Records | ERPNext | — |
| Shipping & Logistics | ERPNext | Syarah.com (tracking) |
| Warranty Claims | ERPNext | Syarah.com, Ta7akum |
| Auction Bids & Results | Mazad | ERPNext |
| Site Configuration & Feature Flags | Ta7akum | Syarah.com |
| Analytics Events | Syarah.com (Mixpanel) | — |

---

## Related Documentation

| Doc Set | Contents |
|---------|----------|
| **Syarah.com Frontend** | Customer journeys, UX flows, analytics, integrations (12 docs) |
| **KMP Mobile App** | Mobile buying/selling experience, payment, analytics (10 docs) |
| **Mazad Auction** | Bidder experience, admin panel, ERP integration (8 docs) |
| **Ta7akum Admin** | All admin panel features, configuration, order management (11 docs) |
| **ERPNext** | Inventory, procurement, finance, workshop, shipping, integrations (10 docs) |
| **Syarah Ops** | Mobile app for inspectors, photographers, warehouse staff (6 docs) |
| **Microservices** | Payment, notifications, inspections, search, e-signature services (14 docs) |
| **Moaqib** | External partner portal for vehicle ownership transfers (1 doc) |
