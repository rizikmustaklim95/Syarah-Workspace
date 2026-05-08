# Ta7akum — Order Management

> **Audience**: Operations Teams, Sales Agents, Finance Agents, Product Managers  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — OrderCarOnline model, OnlineFinanceOrder model, OnlineOrderController, Constants.php)

---

## Overview

Order management is the operational heart of Ta7akum. When a customer purchases a car on Syarah.com — whether paying cash or applying for financing — the order appears in Ta7akum where sales and finance agents process it through every step until the car is delivered. Orders can also originate from auction wins on Mazad.

There are **two distinct order types** (Cash and Finance), each with its own status pipeline, form fields, and operational workflows. This document details every field, status, rule, and automation an agent needs to know.

---

## 1. Order Types

### 1.1 Cash Orders

A **cash order** is when a customer pays the full car price upfront. Cash orders are stored in the `order_car_online` table and handled by the sales team.

Cash orders are classified by the car they reference:
- **New Car Cash** (order type = 1): A brand-new car from a dealer.
- **Used Car Cash** (order type = 2): A pre-owned car.

This distinction matters because different agent pools handle new vs. used car orders, and different business rules apply (inspection reports, registration fees, etc.).

### 1.2 Finance Orders

A **finance order** involves the customer applying for car financing (installments). Finance orders are stored in a separate `online_finance_order` table and handled by the finance team.

Finance orders are classified as:
- **New Car Finance** (order type = 3): Financing for a brand-new car.
- **Used Car Finance** (order type = 4): Financing for a pre-owned car.

Finance orders have significantly more fields than cash orders because they capture the customer's financial profile (salary, liabilities, employer) and track the bank application process.

---

## 2. Cash Order Status Lifecycle

Cash orders move through **18 verified statuses**. Each status represents a specific operational step that must be completed before the order can advance.

| # | Status | Arabic Label | What's Happening | Who's Responsible |
|---|--------|-------------|-----------------|-------------------|
| 1 | **Lead** | فرصة بيع | A new order has arrived from the website or app. The system has assigned it to an agent, but no action has been taken yet. This is the starting point for every cash order. | System (auto) |
| 2 | **Not Qualified** | فرصة ضائعة | The order has been evaluated and the customer does not meet the requirements, or the deal fell through before progressing. This is a terminal status — the order is effectively closed as a lost opportunity. | Sales agent |
| 3 | **Down Payment** | عربون | The customer is ready to pay the deposit (arboon). The agent must confirm the deposit amount and payment method. Once the deposit is confirmed, the order can move to car reservation. | Sales agent |
| 4 | **Reserve Car** | حجز السيارة | The car is being held exclusively for this customer. No other customer can order this car while it is reserved. The car listing's reserved status changes to "Reserved" automatically. The system begins confirming car availability. | Sales agent |
| 5 | **Collect Payment** | تحصيل المبلغ | The remaining balance (total price minus deposit) is being collected from the customer. Multiple payment methods may be used. The agent tracks incoming payments and confirms when the full amount is received. | Sales agent |
| 6 | **Car Insurance** | تأمين السيارة | An insurance policy is being issued for the car. The agent works with insurance partners to arrange coverage before the car can be registered. | Insurance agent |
| 7 | **Register Car** | تسجيل السيارة | Ownership transfer is in progress. This involves government registration, Taqeeb (field agent) services, and documentation. If the car is Syarah-owned or requires taqeeb services, a Moaqib (field agent) must be assigned at this step — the system validates that a Moaqib exists and has submitted required documents. | Operations / Moaqib |
| 8 | **Deliver Car** | شحن السيارة | The car is being shipped or transported to the customer's city. Shipping logistics, carrier assignment, and tracking happen at this step. | Shipping team |
| 9 | **Completed** | مكتمل | The car has been delivered successfully and the customer has confirmed receipt. This is the final positive outcome — the order is closed. | System |
| 10 | **Cancelled** | ملغى | The order has been cancelled. A cancellation reason is recorded. Any associated deposit refund process is initiated. | Agent / Customer |
| 11 | **Transfer Money** | تحويل للمورد | Payment is being transferred to the dealer/supplier. This status is used when Syarah needs to pay the car's source after collecting payment from the customer. | Finance team |
| 12 | **Return Deposit** | ارجاع عربون | The customer's deposit is being refunded. This could follow a cancellation or a change of mind within the allowed period. Refund processing tracks the refund method and amount. | Finance team |
| 13 | **Ready For Deliver** | جاهزة للتسليم | The car is prepared and waiting for customer pickup or delivery dispatch. All pre-delivery checks (cleaning, accessories, documentation) are complete. | Operations |
| 14 | **Car Request** | طلب سيارة | A car request has been submitted. This intermediate status is used when the exact car needs to be sourced or confirmed from the dealer before the order can proceed. When a car request is in "waiting" mode, an additional sub-status tracks this. | Sales agent |
| 15 | **Receiving Car** | استلام السيارة | The customer is physically receiving the car at the delivery point. The handover is in progress. | Customer / Agent |
| 16 | **Repair Car** | — | The car is undergoing repair before delivery (e.g., touch-up paint, minor mechanical fix discovered during pre-delivery inspection). | Workshop |
| 17 | **Cleaning Car** | — | The car is being cleaned and detailed before handover. | Workshop |
| 18 | **Accessories** | الاكسسوارات | Add-on accessories (tinting, protection film, dash cam, etc.) are being installed before delivery. | Workshop |

### Status Flow Logic

Not every order goes through all 18 statuses. The typical path depends on the car type and source:

**Typical new car cash order**: Lead → Down Payment → Reserve Car → Collect Payment → Car Insurance → Register Car → Ready For Deliver → Deliver Car → Receiving Car → Completed

**Typical used car (Syarah-owned)**: Lead → Down Payment → Reserve Car → Collect Payment → Transfer Money → Car Insurance → Register Car → Repair Car → Cleaning Car → Accessories → Ready For Deliver → Deliver Car → Receiving Car → Completed

### Sub-Statuses

Cash orders have a `sub_status` field for more granular tracking within certain statuses:

| Sub-Status | Used Within | What It Means |
|-----------|------------|--------------|
| **Car Request — Waiting** | Car Request | The order is in car-request mode and waiting for sourcing confirmation. |
| **Car Request — Not Waiting** | Car Request | Car has been identified but not yet confirmed. |
| **Down Payment — Finance Request** | Down Payment | The customer initially requested financing but switched to cash. |
| **Down Payment — Not Finance Request** | Down Payment | Standard cash down payment with no finance history. |
| **Completed** | Completed | Order is fully closed. |
| **Not Completed** | Completed | Order reached a late stage but could not be finalized. |

---

## 3. Finance Order Status Lifecycle

Finance orders move through **17 verified statuses**, reflecting the more complex bank application process:

| # | Status | Arabic Label | What's Happening | Who's Responsible |
|---|--------|-------------|-----------------|-------------------|
| 1 | **Lead** | فرصة بيع | A new finance application has arrived. The system has assigned it to a finance agent. | System (auto) |
| 2 | **Not Qualified** | فرصة ضائعة | The customer doesn't meet financing criteria (income too low, credit issues, etc.). Terminal status. | Finance agent |
| 3 | **Down Payment** | عربون | The customer's initial deposit is being processed. | Finance agent |
| 4 | **Request Papers** | طلب الأوراق | The agent is collecting required documents from the customer: national ID, income certificate, bank statements, employer letter. | Finance agent |
| 5 | **Preparing Transaction** | تجهيز المعاملة | The agent is building the complete financing application package to submit to the bank. All documents are compiled, customer data verified, and the application is formatted per the bank's requirements. | Finance agent |
| 6 | **Bank Review** | مراجعة البنك | The application has been submitted to a financing partner (bank or leasing company). The agent monitors the bank's decision. If the bank is Aljabr Liltawheel, an order number is required at this step. | Bank (external) |
| 7 | **Customer Approval** | موافقة العميل | The bank approved the financing, and the customer is reviewing the terms (monthly payment, tenure, down payment, conditions). The customer must accept or reject the offer. | Finance agent → Customer |
| 8 | **Car Confirmation** | تأكيد السيارة | The car has been confirmed and allocated for this order. The car listing's reserved status changes to "Reserved." This is where the car is physically set aside for the customer. | Finance agent |
| 9 | **Signing Contract** | توقيع العقد | The legal financing agreement is being signed between the customer, the bank, and Syarah. This may happen digitally or in person. | Finance agent + Customer |
| 10 | **Register Car** | تسجيل السيارة | Vehicle registration and ownership transfer are in progress, same as cash orders. | Operations / Moaqib |
| 11 | **Ready For Deliver** | جاهزة للتسليم | The car is prepped and waiting for pickup or delivery. | Operations |
| 12 | **Deliver Car** | شحن السيارة | The car is being shipped to the customer. | Shipping team |
| 13 | **Completed** | مكتمل | Successfully delivered and closed. | System |
| 14 | **Cancelled** | ملغى | Order cancelled. | Agent / Customer |
| 15 | **Return Deposit** | ارجاع عربون | Customer's deposit being refunded. | Finance team |
| 16 | **Receiving Car** | استلام السيارة | Customer physically receiving the car. | Customer |
| 17 | **Car Confirmation (Tawarq)** | تأكيد السيارة (تورق) | A variant of car confirmation specific to Tawarq (Shariah-compliant commodity murabaha) financing. The car confirmation follows different rules because the financing structure involves the bank purchasing the car first. | Finance agent |
| 18 | **Accessories** | الاكسسوارات | Add-on accessories being installed. | Workshop |

---

## 4. Cash Order Form — All Fields

When viewing or editing a cash order, the agent sees a comprehensive form. Below is every field, organized by section.

### 4.1 Customer Information

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Full Name** | Text | ✅ Yes | The customer's full name (max 100 characters). |
| **First Name** | Text | No | First name component (when broken out from full name). |
| **Father's Name** | Text | No | Second name component. |
| **Grandfather's Name** | Text | No | Third name component. |
| **Family Name** | Text | No | Last name / surname. |
| **Phone Number** | Text | ✅ Yes | Must be 10 digits starting with "05" (Saudi mobile format). Validated throughout the order lifecycle. |
| **Email** | Text | No | Customer's email address, used for order communications. |
| **Gender** | Dropdown | No | Male or Female. |
| **Nationality** | Dropdown | No | Customer's nationality. |
| **Identity Number** | Text | No | Saudi national ID or Iqama number. |
| **Birth Date** | Date | No | Date of birth. |
| **Source of Identification** | Dropdown | No | How the customer first heard about Syarah (TV, social media, referral, etc.). |
| **Owner Name** | Text | Conditional | The name that will appear on the car registration. Required when "buyer is same as owner" is unchecked — meaning someone else's name will be on the registration (e.g., buying for a family member). |

### 4.2 Order Details

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Post ID** | Number | ✅ Yes | The car listing associated with this order. Links to the full listing details. |
| **City** | Dropdown | ✅ Yes | The customer's city. Drives shipping calculation and agent assignment. |
| **City (Shipping)** | Dropdown | No | The delivery destination city, if different from the customer's location. |
| **Sub-City** | Dropdown | No | Specific district or sub-city for delivery routing. |
| **Status** | Dropdown | N/A | The current order status (see Section 2). Changing this triggers cascade validations. |
| **Sub-Status** | Dropdown | No | Additional granularity within certain statuses (see Section 2). |
| **Agent** | Dropdown | Auto | The assigned sales agent. Auto-set by the assignment algorithm but can be manually reassigned. |
| **Sales User** | Dropdown | No | May differ from the primary agent — tracks who closed the sale. |
| **Source** | Auto | Auto | Where the order originated: website, mobile app (iOS/Android), or Ta7akum dashboard. |

### 4.3 Pricing & Payments

| Field | Type | What It Does |
|-------|------|-------------|
| **Original Car Price** | Number | The full price of the car at the time of order. |
| **Sell Car Price** | Number | The final selling price after any negotiation or adjustments. |
| **Total Price** | Number | The total amount the customer must pay, including all fees. |
| **Price Discount** | Number | Any discount applied (coupon, promotion, referral). |
| **Total Discount** | Number | Aggregate of all discount types. |
| **Registration Fees** | Number | Government registration and transfer fees. Split into two sub-fields: **Gov Fees** (government registration cost) and **Taqeeb Fees** (field agent service fee). |
| **Shipping Fees** | Number | Delivery/transport cost to the customer. |
| **Insurance Fees** | Number | Car insurance premium cost. |
| **Warranty Fees** | Number | Extended warranty cost. |
| **Road Service Fees** | Number | Roadside assistance plan cost. |
| **Accessories Fees** | Number | Total cost of add-on accessories. |
| **Accessories Shipping Fees** | Number | Separate shipping cost for accessories if shipped independently. |
| **VAT** | Number | Value-Added Tax component. |
| **Remaining Price** | Number | How much the customer still owes (total minus payments received). |
| **Unrefunded Arboon** | Number | Portion of the deposit that is non-refundable. |
| **Coupon Fees** | Number | Value of any applied coupon code. |

### 4.4 Payment & Billing

| Field | Type | What It Does |
|-------|------|-------------|
| **Payment Type** | Text | The payment method used. Possible values include: **tamara** (Buy Now Pay Later), **tabby** (BNPL), **amwal** (BNPL). |
| **Payment Amount** | Number | The amount paid in the most recent transaction. |
| **Payment ID** | Text | The payment gateway transaction reference. |
| **Payment Completed** | Boolean | Whether the full payment has been received. |
| **Is Offline Payment** | Boolean | Whether payment was made outside the online gateway (bank transfer, cash). |
| **BNPL Status** | Dropdown | Tracks the Buy Now Pay Later order status (if applicable). |
| **Full Payment Sadad** | Boolean | Indicates whether the full payment was via Sadad billing. |

### 4.5 Shipping & Delivery

| Field | Type | What It Does |
|-------|------|-------------|
| **No Shipping** | Boolean | The customer opted out of shipping (self-pickup). |
| **No Shipping Reason** | Dropdown | Why shipping was declined (nearby showroom, customer preference, etc.). |
| **No Shipping Reason Note** | Text | Free-text explanation if the standard reasons don't apply. |
| **Delivered By** | Dropdown | Which delivery company is handling transport. |
| **Delivery On Customer** | Boolean | Whether the customer bears the delivery cost. |
| **Customer Pays Express Shipping** | Boolean | Whether express shipping cost is customer's responsibility. |
| **Shipping Location** | Dropdown | Specific delivery point (showroom, customer address, etc.). |
| **Booked Date** | Date | The scheduled delivery date. |
| **Expected Delivery Date** | Date | The estimated arrival date shown to the customer. |
| **Order Delivery Date** | Date | The actual delivery date recorded when the car is handed over. |

### 4.6 Insurance & Warranty

| Field | Type | What It Does |
|-------|------|-------------|
| **Self Insurance** | Boolean | The customer is arranging their own insurance (not through Syarah). |
| **Insurance Companies** | Dropdown | Which insurance provider is being used. |
| **Warranty ID** | Dropdown | The selected warranty package. |
| **Road Service ID** | Dropdown | The selected roadside assistance package. |

### 4.7 Referral & Discounts

| Field | Type | What It Does |
|-------|------|-------------|
| **Referral Code ID** | Number | Links to the referral code used (if any). |
| **Code** | Text | The actual referral code string. |
| **Referral Type** | Dropdown | Type of referral (customer, affiliate, etc.). |
| **Referral Discount** | Number | The discount amount from the referral program. |

### 4.8 Agent Assignments

Cash orders support multiple specialized agent roles:

| Field | Role |
|-------|------|
| **Agent ID** | Primary sales agent handling the order. |
| **Sales User** | The agent who closed the sale (may differ from assigned agent). |
| **Booking Agent** | Agent handling reservation logistics. |
| **Finance Agent** | Agent handling any finance-related aspects of the cash order. |
| **Insurance Agent** | Agent managing insurance issuance. |
| **Shipping Agent** | Agent coordinating delivery. |
| **Taqeeb Agent (Moaqib)** | The field agent handling registration and paperwork at government offices. |
| **Converted By** | Who converted the lead to a sale (useful for tracking sales performance). |

### 4.9 Flags & Toggles

| Field | What It Does |
|-------|-------------|
| **Freeze** | Freezes the order, preventing any status changes until unfrozen. Used when investigations or disputes are in progress. |
| **Finance Request Flag** | Indicates the customer initially wanted financing before switching to cash. |
| **Order Waiting Flag** | The order is in a waiting state (e.g., waiting for car sourcing). Tracks start and end dates of the waiting period. |
| **Serious Customer** | Flags high-intent customers who have demonstrated strong purchase commitment. |
| **Is Verified Lead** | Indicates the lead has been verified through a phone confirmation or OTP process. |
| **Return Status Flag** | Tracks whether the customer has indicated they want to return the car post-delivery. |
| **Called** | Tracks whether the agent has made initial contact with the customer. |
| **WhatsApp Optin** | Whether the customer opted in to receiving WhatsApp messages. |

---

## 5. Finance Order Form — Key Differences

Finance orders contain all the fields from cash orders plus additional financial fields unique to the lending process:

### 5.1 Financial Profile

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Salary** | Number | ✅ Yes | The applicant's monthly salary in SAR. Maximum 1,000,000. Must be at least 1 SAR. |
| **Salary Transfer Method** | Dropdown | ✅ Yes | How the salary is received — bank transfer, cash, etc. Affects bank eligibility. |
| **Work Sector** | Dropdown | ✅ Yes | The applicant's employment sector: Government (حكومي), Private (أهلي), Retired (متقاعد), Semi-Government (شبه حكومي), Military (عسكري), Self-employed (حر), or other. When certain sectors are selected, the **Employer Name** field becomes required. |
| **Employer Name** | Text | Conditional | The name of the employer. Required for Government, Private, Retired, and Semi-Government sectors. Max 100 characters, min 2 characters. |
| **Traffic Fine** | Dropdown | Conditional | Whether the applicant has outstanding traffic fines. |
| **Traffic Fine Value** | Number | Conditional | The amount of outstanding fines (max ~2.1 billion SAR for system limits). |
| **Other Financial Liabilities** | Number | Conditional | Monthly payments for other debts (car loans, credit cards, personal loans). |
| **Total Financial Liabilities** | Number | No | System-calculated sum of all monthly obligations. Max ~2.1 billion SAR. |
| **Monthly Qualified Installment** | Number | No | The maximum monthly installment the customer qualifies for, based on salary and liabilities. |
| **Customer Score** | Number | No | A score from 0 to 100 representing the customer's creditworthiness based on the Syarah scoring system. |
| **ID Number** | Text | ✅ Yes | Saudi national ID (starts with 1), Iqama number (starts with 2), or GCC ID (starts with 7). Must be exactly 10 digits. |
| **Birth Date** | Date | Conditional | Required for Arib (digital bank) applications. Format: YYYY-MM-DD. |

### 5.2 Bank & Financing Details

| Field | Type | What It Does |
|-------|------|-------------|
| **Finance by Bank** | Dropdown | ✅ Required | Which financing institution is handling the application. For Aljabr Liltawheel, an Aljabr Order Number is also required at the Bank Review stage. |
| **Bank Application ID** | Text | The bank's internal reference number for this application. |
| **Bank Agent** | Text | Name of the bank representative handling this application. |
| **Bank Agent Mobile** | Text | Bank representative's phone number (same Saudi format validation). |
| **Bank Employee** | Dropdown | The bank's assigned employee, from the Financial Institutions Employee directory. |
| **Bank Employee Status** | Text | The bank employee's current handling status. |
| **Bank Response Status** | Dropdown | The bank's decision: approved, rejected, pending, or conditional. |
| **Bank Rejection Reason** | Text | If rejected, the bank's stated reason. |
| **Aljabr Order Number** | Text | Required when the bank is Aljabr Liltawheel and the order is at Bank Review status. Max 50 characters. |

### 5.3 Installment Terms

| Field | Type | What It Does |
|-------|------|-------------|
| **Monthly Installment** | Number | The agreed monthly payment amount. Cannot be zero unless using 50/50 financing. |
| **First Payment** | Number | The down payment amount. |
| **Last Payment** | Number | The balloon/final payment (may be zero for standard amortization). |
| **Installment Period** | Number | Duration in months. Must be 1–60 months. |
| **Total Price** | Number | The total financed amount. |
| **50/50 Financing** | Dropdown | Whether the customer is using the 50/50 financing model (pay half now, half at end). This field is validated — it cannot be empty for new car finance orders created via Ta7akum at certain statuses. |
| **Dealer Request** | Boolean | Defaults to yes (1). Indicates whether the order involves a dealer-sourced car. |

### 5.4 Finance-Specific Agent Roles

Finance orders have more specialized agent assignments:

| Field | Role |
|-------|------|
| **Agent ID** | Primary finance agent handling the application. |
| **First Step Assigned Agent** | The agent initially assigned at the Lead stage. |
| **Sourcing Agent** | Agent responsible for car sourcing/allocation. |
| **Sales Agent** | Agent handling the sales relationship. |
| **Financial Agent** | Agent managing the accounting and invoice side. |
| **Shipping Agent** | Agent coordinating delivery logistics. |
| **Back Office** | Back-office support agent. |
| **After Sales** | After-sales support agent (post-delivery). |
| **Accounting Agent** | Agent handling financial reconciliation. |
| **Customer Car Agent** | Agent managing the customer's existing car (if trade-in). |
| **Taqeeb Agent (Moaqib)** | Field agent for registration and paperwork. |

---

## 6. Agent Assignment Rules

Orders are automatically distributed to agents when they arrive in the system. The assignment algorithm ensures workload balance and matches orders to agents with the right specialization.

### 6.1 Agent Pools

| Pool | Handles |
|------|---------|
| **Cash New Car Agents** | New car cash purchases |
| **Cash Used Car Agents** | Used car cash purchases |
| **Finance New Car Agents** | New car financing applications |
| **Finance Used Car Agents** | Used car financing applications |
| **Business Order Agents** | B2B / business customer orders |
| **Back-office & Aftersales Agents** | Post-delivery support, returns, warranty claims |

### 6.2 How Auto-Assignment Works

1. A new order or application arrives in Ta7akum.
2. The system checks the **order type** (cash vs. finance) and **car condition** (new vs. used).
3. It matches to the appropriate agent pool.
4. Within the pool, it assigns to the next available agent using a **rotation/round-robin** model balanced by workload.
5. The order appears in the assigned agent's **My Tasks** queue.
6. For finance orders, the assigned agent is recorded in `first_step_assigned_agent` for performance tracking.

### 6.3 Manual Reassignment

Managers can manually reassign any order to a different agent via the order form. When `assign_new_agent` is set, the system re-runs the assignment for the new agent and updates the record.

### 6.4 Five9 Auto-Dialer Integration

Cash orders are integrated with the Five9 auto-dialer for outbound customer calls. The system calculates the time elapsed since the order was created and matches it against **Five9 Auto-Dialer Configurations** to determine call cadence:
- Configuration rules are set per order type (new cash vs. used cash).
- Only active configurations apply.
- The dialer targets orders where sufficient time has passed since creation.

---

## 7. My Tasks (Agent Task Queue)

Each agent has a personal task queue showing:
- All orders assigned to them that require action.
- Priority-sorted by urgency (e.g., time since last status change) and order age.
- Quick-action buttons to view order details, contact the customer, or update status.
- Notification badges for orders requiring immediate attention.

---

## 8. Order Status Change — Validations & Automations

When an agent moves an order to a new status, the system performs extensive validations and triggers side-effects:

### 8.1 Cash Order Validations

#### Moving to Register Car
- If the car is Syarah-owned OR requires taqeeb services, a **Moaqib (field agent)** must be assigned.
- If a Moaqib is assigned, any pending Moaqib documents must be reviewed.
- If a Moaqib has submitted a taqeeb request, the **payment receipt** must be uploaded (for used cars).

#### Moving to Completed
- All mandatory documents must be uploaded.
- Payment must be fully collected.
- The system triggers closure jobs: finalizing the Moaqib order, updating the customer record, and closing ERP tasks.

#### Moving to Cancelled
- A cancellation reason must be provided.
- The system initiates deposit refund if applicable.
- Insurance policies are cancelled (via Yasmina API).
- ERP tasks are closed.
- Coupon statuses are updated.

### 8.2 Finance Order Validations

#### Moving to Bank Review
- A financing institution (`finance_by_bank`) must be selected.
- For Aljabr Liltawheel, the Aljabr Order Number is required.

#### Moving to Car Confirmation
- The car must be available and not reserved by another order.
- Auto-reservation logic may apply based on `FinanceAutoReservationControl`.

#### Moving to Completed
- Sales invoice completion status is verified.
- All required documents are uploaded.
- The system triggers: Moaqib order closure, customer record update, ERP task closure, customer scoring recalculation.

### 8.3 Automated Side-Effects on Status Change

Every status change automatically triggers:

| What Happens | Details |
|-------------|---------|
| **MongoDB logging** | The old and new status (plus all changed fields) are logged in both `MongoLog` and `MongoSpecifiedLog` (cash) or `MongoSpecifiedFinanceLog` (finance). |
| **Status timestamp** | The specific date/time when this status was reached is recorded. |
| **ERP sync** | Relevant changes are pushed to ERPNext (reservation status, order completion, cancellation). |
| **Customer notifications** | SMS, email, and/or WhatsApp notifications are sent based on the Notification Configuration for this status transition. |
| **Invoice generation** | At certain statuses, sales invoices are automatically generated: Taxable, Profit Margin, or Netting invoices depending on the dealer's invoice type. |

---

## 9. Returns & After-Sales

### 9.1 Returned Orders

When a customer wants to return a purchased car:

1. The customer initiates a return request (via Syarah.com or customer support).
2. The return request appears in Ta7akum's **Pending Inventory → Returns** tab.
3. An agent reviews return eligibility (within return policy window).
4. If approved:
   - Car pickup is arranged.
   - The car is received back at the warehouse.
   - The car is inspected for condition changes.
   - Refund is processed via ERPNext.
   - The car may be re-listed on Syarah.com, sent to Mazad auction, or dispositioned.
5. If denied, the customer is notified with an explanation.

### 9.2 Return Tracking Fields

| Field | What It Does |
|-------|-------------|
| **Pending Return** | Flag on the car listing indicating a return request is active. |
| **Is Returned** | Confirms the car has been physically returned. |
| **Return Status Flag** | Tracks the return process on the order side. |

### 9.3 Update Returned Car

After a returned car is received, the operations team:
1. Updates the car's condition and listing status.
2. Records any damage or condition changes.
3. Decides whether to re-list on Syarah.com, send to Mazad auction, or pursue alternative disposition.

---

## 10. Moaqib (Field Agent) Management

Moaqib agents are field operatives who handle physical tasks: government office visits for registration, document collection, and car handover.

### 10.1 Moaqib Integration

Orders integrate with the **Moaqib Portal Service** for task management:

| Feature | Details |
|---------|---------|
| **Assignment** | A Moaqib is assigned to the order via the `taqeebAgent` field. |
| **Order creation** | When a Moaqib is assigned and the order progresses to registration, a Moaqib order is created in the Moaqib Portal. |
| **Document tracking** | The Moaqib uploads completion documents. Pending documents trigger validation warnings. |
| **Status sync** | The Moaqib order status (`moaqib_order_status`) is synced back to the Ta7akum order. Possible states include: Pending Approval, In Progress, Completed. |
| **Payment** | Moaqib payment requests are submitted and approved through the system. |
| **Cancellation** | When an order is cancelled, the associated Moaqib order is also cancelled. |

### 10.2 Moaqib Payment Requests

Sales agents who perform field work can request payment through:
- **Request Moaqib Payment** — Agents submit payment requests for field activities.
- Payments are reviewed and approved by operations managers.
- Payment receipts must be uploaded before progressing past certain order statuses.

---

## 11. Order Documents

### 11.1 Customer Documents (Cash)

Cash orders track several document types:

| Document Type | What It Is |
|--------------|-----------|
| **Car Form** | The official vehicle registration form. |
| **Customer Car Form** | Customer-signed version of the car form. |
| **Card ID** | Copy of the customer's national ID or Iqama. |
| **Customs Card** | Customs clearance document (for imported cars). |
| **Stamped Invoice** | The official stamped sales invoice. |
| **Service Stamped Invoice** | Stamped invoice for services (warranty, road service, etc.). |
| **Shipping Request** | Shipping authorization documents. |
| **Accessories Shipping Docs** | Documents for separately shipped accessories. |

### 11.2 Customer Documents (Finance)

Finance orders additionally track:

| Document Type | What It Is |
|--------------|-----------|
| **Income Certificate** | Proof of salary from employer. |
| **Bank Statements** | Recent bank account statements. |
| **SIMAH Report** | Saudi Credit Bureau check result. |
| **Proforma Invoice** | Pre-sale price quotation for the bank. |
| **Price Offer** | Formal price offer generated for the customer. |
| **New Car Form** | The finance-specific car registration form. |

### 11.3 Order Documents Configuration

Document requirements vary by order type:
- **Used Cash** and **New Cash** have different required document sets.
- Documents have a **role** (Requested = required from customer) and a **status** (Active, Archived).
- The system tracks which documents have been uploaded and which are still pending.

---

## 12. Accessories

### 12.1 Order Accessories

Accessories (tinting, protection film, dash cams, mats, etc.) can be added to any order:

| Field | What It Does |
|-------|-------------|
| **Accessories IDs** | The specific accessory items added to this order. |
| **Total Accessories Fees** | The total cost of all accessories. |
| **Accessories Shipping Fees** | Shipping cost if accessories are delivered separately. |
| **No Accessories Shipping** | Whether accessories will not be shipped (included with car delivery). |

The order status includes a dedicated **Accessories** step (status 18 for cash, status 18 for finance) where the workshop installs add-ons before the car moves to "Ready For Deliver."

---

## 13. Cross-Platform Order Flow

### 13.1 Orders from Syarah.com

1. Customer places an order (cash or finance) on Syarah.com.
2. Order is created in Ta7akum with status = Lead.
3. System auto-assigns to the appropriate agent pool.
4. A Sales Order may be created in ERPNext via the SingleView API.
5. Agent processes the order through the status pipeline.
6. Delivery is arranged.
7. Order marked complete.

### 13.2 Orders from Mazad (Auctions)

1. Customer wins an auction bid on Mazad.
2. ERPNext creates a Saddad deposit invoice.
3. Customer pays deposit via bank transfer.
4. ERPNext creates a Sales Order with the Mazad ID.
5. The order becomes visible in Ta7akum.
6. The regular delivery pipeline continues.

### 13.3 Order-to-ERP Linking

Each order in Ta7akum is linked to ERPNext through the SingleView API:

| Ta7akum Field | ERPNext Record |
|--------------|---------------|
| Order ID | Linked in ERPNext Sales Order |
| Order Type (Cash/Finance) | Recorded as order classification |
| BNPL Status (Tamara/Tabby/Amwal) | Payment method reference |
| Reservation status | Synced for inventory control |
| Cancellation | Triggers cancellation in ERPNext |

### 13.4 Finance Order ↔ Cash Conversion

A finance order can be converted to a cash order mid-process (e.g., if the bank rejects financing but the customer decides to pay cash). The system tracks this via:
- `converted_cash_order_id` on the finance order (pointing to the new cash order).
- `converted_finance_order_id` on the cash order (pointing back to the original finance application).

---

## 14. Business Rules Summary

1. **One car, one active order** — A car can only have one active order at a time. The reserved status mechanism prevents double-selling.
2. **Refund expiry** — Refund requests have a configurable expiration period set in Price Configurations.
3. **Auto-assignment** — Orders are auto-assigned based on type plus agent pool. Managers can manually override.
4. **Audit trail** — Every status change, field update, and document action is logged with who/when.
5. **Call recording** — Customer calls through Five9 and Maqsam are recorded and linked to the order record.
6. **Moaqib required for registration** — Syarah-owned and taqeeb-required orders cannot pass the Register Car status without an assigned Moaqib.
7. **VIN tracking** — The chassis number is recorded on the order for cross-referencing with the car listing.
8. **Order freezing** — Orders can be frozen during disputes or investigations, preventing any status changes.
9. **Lead verification** — Orders can be marked as "verified lead" after phone or OTP confirmation, improving conversion tracking accuracy.
10. **BNPL integration** — Orders paid via Tamara, Tabby, or Amwal have their BNPL status tracked independently alongside the main order status.
