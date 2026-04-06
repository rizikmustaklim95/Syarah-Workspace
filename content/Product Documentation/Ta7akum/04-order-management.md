# Ta7akum — Order Management

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)

---

## Overview

Order management is the operational heart of Ta7akum. When a customer purchases a car on Syarah.com (or wins an auction on Mazad), the order appears in Ta7akum where sales agents process it through to completion. There are two distinct order types, each with its own process and team.

---

## Order Types

### Cash Orders

A cash order is when a customer pays the full car price upfront.

```mermaid
graph TD
    A["Customer places order<br/>on Syarah.com"] --> B["Order created in Ta7akum<br/>(Status: New)"]
    B --> C["Auto-assigned to<br/>sales agent"]
    C --> D["Agent contacts customer<br/>to confirm details"]
    D --> E["Payment confirmed"]
    E --> F["Car reserved"]
    F --> G["Delivery arranged<br/>(via ERPNext)"]
    G --> H["Ownership transfer<br/>(Tanazul document)"]
    H --> I["Car delivered<br/>to customer"]
    I --> J["Order completed"]
```

#### Verified Cash Order Status Lifecycle (18 statuses)

| # | Status | Arabic Label | Business Meaning |
|---|--------|-------------|------------------|
| 1 | Lead | فرصة بيع | Initial sales opportunity |
| 2 | Not Qualified | فرصة ضائعة | Lost opportunity |
| 3 | Down Payment | عربون | Deposit payment |
| 4 | Reserve Car | حجز السيارة | Car reserved for customer |
| 5 | Collect Payment | تحصيل المبلغ | Collecting remaining payment |
| 6 | Car Insurance | تأمين السيارة | Issuing insurance policy |
| 7 | Register Car | تسجيل السيارة | Ownership transfer |
| 8 | Deliver Car | شحن السيارة | Car shipping |
| 9 | Completed | مكتمل | Delivered successfully |
| 10 | Cancelled | ملغى | Order cancelled |
| 11 | Transfer Money | تحويل للمورد | Payment transfer to supplier |
| 12 | Return Deposit | ارجاع عربون | Refunding deposit |
| 13 | Ready For Deliver | جاهزة للتسليم | Ready for customer pickup |
| 14 | Car Request | طلب سيارة | Car request submitted |
| 15 | Receiving Car | استلام السيارة | Customer receiving car |
| 16 | Repair Car | — | Car undergoing repair |
| 17 | Cleaning Car | — | Car being cleaned |
| 18 | Accessories | الاكسسوارات | Add-ons being installed |

### Finance Orders

A finance order involves the customer applying for car financing (installments).

```mermaid
graph TD
    A["Customer applies for<br/>financing on Syarah.com"] --> B["Finance application<br/>created in Ta7akum"]
    B --> C["Auto-assigned to<br/>finance agent"]
    C --> D["Agent gathers<br/>required documents"]
    D --> E["Application submitted<br/>to bank(s)"]
    E --> F{"Bank decision"}
    F -->|Approved| G["Bank offers terms<br/>to customer"]
    F -->|Rejected| H["Customer notified<br/>of rejection"]
    G --> I["Customer accepts terms"]
    I --> J["Contract signed"]
    J --> K["Delivery arranged"]
    K --> L["Order completed"]
    H --> M["Explore alternative<br/>banks or options"]
```

---

## Finance Application Pipeline

Finance applications move through a defined pipeline:

| Status | What's Happening | Who's Responsible |
|--------|-----------------|-------------------|
| **Lead** | Initial application submitted | System |
| **Not Qualified** | Customer doesn't meet financing criteria | Finance agent |
| **Down Payment** | Customer paying initial deposit | Finance agent |
| **Request Papers** | Collecting required documents (ID, income proof) | Finance agent |
| **Preparing Transaction** | Building the financing application package | Finance agent |
| **Bank Review** | Application submitted to financing partner | Bank (external) |
| **Customer Approval** | Customer reviewing financing terms/offer | Finance agent → Customer |
| **Car Confirmation** | Car allocated and confirmed for the order | Finance agent |
| **Car Confirmation (Tawarq)** | Tawarq-specific car confirmation flow | Finance agent |
| **Signing Contract** | Legal financing agreement being signed | Finance agent + Customer |
| **Register Car** | Vehicle registration / ownership transfer | Operations |
| **Ready For Deliver** | Car prepped and waiting for pickup/delivery | Operations |
| **Accessories** | Add-on accessories being installed | Workshop |
| **Deliver Car** | Car being shipped to customer | Shipping team |
| **Receiving Car** | Customer physically receiving the car | Customer |
| **Completed** | Successfully delivered and closed | System |
| **Cancelled** | Order cancelled | Agent / Customer |
| **Return Deposit** | Refunding customer's deposit | Finance team |

### What the Finance Agent Sees

| Information | Description |
|------------|-------------|
| Application ID | Unique reference number |
| Customer details | Name, phone, email, national ID |
| Car requested | Which car the customer wants to finance |
| Bank(s) | Which banks received the application |
| Amount | Total financing amount requested |
| Down payment | Customer's deposit |
| Tenure | Requested financing period (months) |
| SIMAH status | Credit check result (Saudi Credit Bureau) |
| Assigned agent | Who's handling this application |

---

## Agent Assignment Rules

Orders are automatically distributed to available agents based on configurable rules. This ensures workload balance and specialization:

| Rule Set | Covers |
|----------|--------|
| **Cash New Car Agents** | New car cash purchases |
| **Cash Used Car Agents** | Used car cash purchases |
| **Finance New Car Agents** | New car financing applications |
| **Finance Used Car Agents** | Used car financing applications |
| **Business Order Agents** | B2B / business customer orders |
| **Back-office & Aftersales Agents** | Post-delivery support, returns, warranty |

### How Auto-Assignment Works

1. A new order or application arrives
2. System checks the order type (cash/finance) and car condition (new/used)
3. Matches to the appropriate agent pool
4. Assigns to the next available agent based on rotation/workload rules
5. The order appears in the agent's **My Tasks** queue

---

## My Tasks (Agent Task Queue)

Each agent has a personal task queue showing:
- Orders assigned to them that need attention
- Priority-sorted by urgency and age
- Quick actions to view order details, contact customer, or update status

---

## Order Management Views

### Cash Orders

Accessible from **All Orders → Cash Orders**, this is a full-featured order management view:

| Feature | Description |
|---------|-------------|
| **Search & filter** | Find orders by customer, car, status, date, agent, city |
| **Order detail view** | Full order information, customer details, payment status, delivery tracking |
| **Status updates** | Move orders through the pipeline |
| **Communication log** | Record of all customer interactions |
| **Call integration** | Five9 and Maqsam call center integration — call recording, status tracking |
| **Freshdesk tickets** | Linked customer support tickets |

### Finance Orders

Accessible from **All Orders → Finance Orders** (separated into New Car Finance and Used Car Finance):

| Feature | Description |
|---------|-------------|
| **Application tracking** | Full pipeline visibility from submission to contract |
| **Document management** | Track required documents (ID, income proof, etc.) |
| **Bank communication** | Track which banks received the application and their responses |
| **Terms management** | Record approved financing terms |

---

## Returns & After-Sales

### Returned Orders

When a customer wants to return a purchased car:

```mermaid
graph TD
    A["Customer requests return<br/>(via Syarah.com or support)"] --> B["Return request appears<br/>in Ta7akum"]
    B --> C["Agent reviews<br/>return eligibility"]
    C --> D{"Within return policy?"}
    D -->|Yes| E["Return approved<br/>Car pickup arranged"]
    D -->|No| F["Return denied<br/>with explanation"]
    E --> G["Car received back<br/>at warehouse"]
    G --> H["Car inspected for<br/>condition"]
    H --> I["Refund processed<br/>(via ERPNext)"]
    I --> J["Car re-listed or<br/>sent to auction"]
```

### Update Returned Car

Once a returned car is received, the operations team:
1. Updates the car's condition and status
2. Records any damage or changes
3. Decides whether to re-list the car on Syarah.com, send to auction (Mazad), or disposition otherwise

---

## Moaqib (Field Agent) Payments

Sales agents who perform field work (customer visits, car deliveries) can request payment through:
- **Request Moaqib Payment** — agents submit payment requests for field activities
- Payments are reviewed and approved by operations managers

---

## Cross-Platform Order Flow

### Orders from Syarah.com

```mermaid
sequenceDiagram
    participant C as Customer
    participant S as Syarah.com
    participant T as Ta7akum
    participant E as ERPNext

    C->>S: Places order (cash/finance)
    S->>T: Order created
    T->>T: Auto-assigned to agent
    T->>E: Sales Order created via SingleView API
    T->>C: Confirmation notification
    E->>E: Shipping & delivery arranged
    E->>C: Car delivered
    T->>T: Order marked complete
```

### Orders from Mazad (Auctions)

```mermaid
sequenceDiagram
    participant C as Customer
    participant M as Mazad
    participant E as ERPNext
    participant T as Ta7akum

    C->>M: Wins auction bid
    M->>E: Winner notification sent
    E->>E: Saddad deposit invoice created
    E->>C: SMS with payment details
    C->>C: Pays deposit via bank
    E->>M: Payment confirmed
    E->>E: Sales Order created (with Mazad ID)
    E->>T: Order visible in admin panel
    E->>E: Delivery process begins
```

### ERPNext Integration

Each order in Ta7akum is linked to ERPNext through the **SingleView API**:

| Ta7akum Data | ERPNext Record |
|-------------|---------------|
| Ta7akum Order ID | Linked in ERPNext Sales Order |
| Order Type (Cash/Finance) | Recorded as order classification |
| Order completion status | Synced as processing milestone |
| Mazad ID (if auction) | Cross-reference to auction system |

---

## Business Rules

1. **One car, one active order** — A car can only have one active order at a time (reserved status prevents double-selling)
2. **Refund expiry** — Refund requests have a configurable expiration period (set in Price Configurations)
3. **Auto-assignment** — Orders are auto-assigned based on type and agent pool; managers can manually reassign
4. **Audit trail** — Every status change and action on an order is logged with who/when
5. **Call recording** — Customer calls made through Five9 or Maqsam are recorded and linked to the order record
