# Vehicle Lifecycle (Post Type & Condition)

This document breaks down the vehicle lifecycle categorized by **Post Type** (Owned, Consigned) and **Condition** (New, Used). The lifecycle generally moves through sourcing, pricing, media/inspection (Syarah Ops), and moderation (Ta7akum) before going live on Syarah.com.

---

### 1. Owned Cars (Fleet / Auction) — Used
These are vehicles Syarah purchases in bulk or via auction and brings to its own warehouses.

*   **First Entry Point**: **ERPNext**. Cars enter via Fleet deals or Auctions as a Purchase Requisition/Order and arrive at the warehouse as "Pending Receival."
*   **Inspection & Photography**: Happens in the warehouse via the **Syarah Ops** app. An inspector completes the technical evaluation, and a photographer captures the media. *(Note: Because Syarah owns the car, field staff cannot delete these posts).*
*   **Pricing**: There is a strict separation of duties. The **Pricing Evaluator** sets the purchased/cost price in **ERPNext**. The **Content Team** sets the final selling price in **Ta7akum**. Each can only edit their respective price.
*   **Post-listing cost updates**: After the car is live, the **Pricing Evaluator can update the cost price from their side at any time**. The change does not reflect on Ta7akum immediately — it lands as a pending update and **only takes effect on Ta7akum after the moderation team approves it**.
*   **Moderation**: The Content Team reviews the submission in the **Ta7akum** pending queue before publishing.

### 2. Owned Cars (Individual / Sell-to-Syarah) — Used
These are cars acquired directly from individual sellers (C2B) and sold as used.

*   **First Entry Point**: **ERPNext**. The "Sell your car" request is recorded in ERPNext, which automatically generates an appointment.
*   **Inspection & Photography**: If the appointment is at the customer's location, **only one resource is dispatched**. This field agent has access to both the Inspector and Photographer apps to complete both tasks during the single visit. The agent will submit a recommendation on whether Syarah should purchase the car. *If the car is found to be unfit during this process, the agent has the ability to delete the post directly.*
*   **Pricing**: The car is priced based on the inspection results by the **Pricing Evaluator** in **ERPNext**.
*   **Moderation**: Reviewed and published as Used by the Content Team in **Ta7akum**.

### 3. Owned Cars (Individual / Sell-to-Syarah) — New
These are identical to Type 2 in their acquisition flow but are reclassified during moderation.

*   **First Entry Point**: **ERPNext**. The request is recorded in ERPNext, generating an appointment.
*   **Inspection & Photography**: A single field agent is dispatched to complete both the inspection and photography via **Syarah Ops**. *The agent has the ability to delete the post directly if unfit.*
*   **Pricing**: Evaluated and priced by the **Pricing Evaluator** in **ERPNext**.
*   **Moderation & Reclassification**: During review in **Ta7akum**, the Moderation Team actively **switches the condition from "Used" to "New"**. This happens because the vehicle has exceptionally low mileage and is practically new, despite technically being pre-owned and plated.
*   **Preowned flag**: When the moderator switches the condition to New, they **must also check the "preowned" flag**. This prevents VAT from being added one more time on top of a price that already includes VAT (the price came in through the Used flow). Without this flag, the system would treat the same number as without-VAT and multiply by 1.15 again on display, effectively double-charging VAT.

### 4. Owned Cars — New
These are brand-new vehicles purchased by Syarah in bulk. There are two distinct workflows depending on how they are sourced:

*   **Type A: Plated / "Used-to-New" (ملوحة)**
    *   **First Entry**: Added one by one in **ERPNext** by their specific VIN.
    *   **Characteristics**: Purchased in bulk *without* a VAT invoice. They have a plate number, possess an inspection record, and the odometer is not exactly 0. 
    *   **System Behavior**: Added to Ta7akum initially as "Used" and then switched to "New". When an order is received, the specific VIN gets reserved (we do not check quantity from ERP).
*   **Type B: Shared SKU / True New**
    *   **First Entry**: Added in **ERPNext** as a Make/Model/Year/Trim combination with a bulk quantity (no specific VINs).
    *   **Characteristics**: Purchased in bulk *with* a VAT invoice. They share an SKU, have no plate numbers, have no inspection records, and the odometer is exactly 0.
    *   **System Behavior**: Because they share an SKU, specific cars do not get reserved when an order is received; instead, the system checks the available quantity from ERP.
*   **Inspection & Photography**: Photography only via Syarah Ops. *(Field staff cannot delete these posts).*
*   **Moderation**: Reviewed by the Content Team in **Ta7akum**.

### 5. Consigned Cars (Individual / Sell-to-Syarah) — Used
A private seller submits a "Sell My Car" request. After evaluation, **Syarah chooses not to purchase the car** — we deliberately keep liquidity by **not** buying high-priced individual cars. Instead, we list the car on syarah.com on the seller's behalf and earn a commission when it sells.

*   **First Entry Point**: **ERPNext**. The "Sell your car" request is recorded and creates an appointment.
*   **Inspection & Photography**: **Only one resource is dispatched**. The agent handles both the Inspector and Photographer tasks during the single visit. *The agent has the ability to delete the post directly if the car is unfit.*
*   **Pricing**: The customer **does not enter an asking price**. The flow is:
    1. The **Field Inspector** submits a price recommendation to the Pricing team after the visit (no price input on the Syarah Ops mobile app itself).
    2. The **Pricing Evaluator** reviews the recommendation and **sends an offer to the customer** — this is the actual seed price, not the customer's.
    3. The offer (and any haggling rounds) is logged in the **Estimated Price Logs** screen, then flows into the post once agreed.
*   **Moderation**: Reviewed and published as Used by the Content Team in **Ta7akum**.

### 6. Consigned Cars (Individual / Sell-to-Syarah) — New
Identical to Type 5, but reclassified due to condition.

*   **First Entry Point**: **ERPNext**. Appointment generated from a "Sell your car" request.
*   **Inspection & Photography**: Single field agent completes both roles via **Syarah Ops**. *Can delete post if unfit.*
*   **Pricing**: Same flow as Type 5 — **Field Inspector recommends → Pricing Evaluator sends an offer to the customer → offer is logged in Estimated Price Logs**. The customer does not enter an asking price.
*   **Moderation & Reclassification**: During review in **Ta7akum**, the Moderation Team explicitly **switches the condition from "Used" to "New"** because the vehicle has very low mileage and is pre-owned (plated).
*   **Preowned flag**: As in Scenario 3, the moderator **must check the "preowned" flag** when flipping to New, to prevent VAT being added one more time to a price that already includes VAT.

### 7. Consigned Cars (Commercial) — Used
Used inventory belonging to commercial third-parties.

*   **First Entry Point**: **Syarah Ops**. The post is created directly on Ta7akum by the Syarah Ops field staff when they begin their work (whoever starts the job first). 
*   **Inspection & Photography**: Both a photographer and an inspector are dispatched. *If the car is found to be unfit, either the inspector or photographer has the ability to delete the post directly.*
*   **Pricing**:
    1. The **Photographer** inputs the price into Ta7akum *through the Syarah Ops app* during their visit (this is the originating entry).
    2. The **Content Team** then **edits the Selling Price on Ta7akum and negotiates the purchase price with the dealer**. This is an active part of their workflow — they own the commercial back-and-forth with dealers and reflect the agreed numbers on the post.
*   **Moderation**: Reviewed by the Content Team in **Ta7akum**.

### 8. Consigned Cars (Commercial) — New
Brand new third-party inventory.

*   **First Entry Point**: **Ta7akum**. Sourced commercially by the **New Cars Sales Team** (supplier relationships, deal terms), but **the post itself is created by the Content Team** manually from the Ta7akum admin panel using pre-existing specs templates.
*   **Source Tracking**: The Ops team records the "source" (the physical location where the vehicle can be retrieved when an order is placed) and logs the base price the supplier will sell it to Syarah for, on the **Sourcing-by-Dealer** screen.
*   **Inspection & Photography**: Photographed through photography tasks requested when needed. *(Field staff cannot delete these posts).*
*   **Pricing**: Set directly inside **Ta7akum** by the Content Team on the post.
*   **Moderation**: Reviewed by the Content Team in **Ta7akum**.

---

### Comprehensive Summary Matrix

| Post Type | Condition | First Entry Point | Price Input Location | Inspection & Photography | Post Deletion Rights |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Owned (Fleet/Auction)** | **Used** | **ERPNext** (Procurement) | **Cost**: ERP (Evaluator)<br>**Sell**: Ta7akum (Content) | **Syarah Ops** (Warehouse) | **None** |
| **2. Owned (Individual)** | **Used** | **ERPNext** (Appointment) | **ERP** (Evaluator based on inspection) | **Syarah Ops** (1 agent does both roles) | **Yes** (by Agent) |
| **3. Owned (Individual)** | **New** *(Switched in T7km)* | **ERPNext** (Appointment) | **ERP** (Evaluator based on inspection) | **Syarah Ops** (1 agent does both roles) | **Yes** (by Agent) |
| **4. Owned (Type A: Plated)** | **New** | **ERPNext** (1-by-1 by VIN) | **ERP/Ta7akum** | **Syarah Ops** (Photography only) | **None** |
| **4. Owned (Type B: SKU)** | **New** | **ERPNext** (By Make/Model + Qty) | **ERP/Ta7akum** | **None** (Uses templates/stock photos) | **None** |
| **5. Consigned (Individual)** | **Used** | **ERPNext** (Appointment) | **ERP / Estimated Price Logs** (Pricing Evaluator sends offer to customer; inspector recommends) | **Syarah Ops** (1 agent does both roles) | **Yes** (by Agent) |
| **6. Consigned (Individual)** | **New** *(Switched in T7km)* | **ERPNext** (Appointment) | **ERP / Estimated Price Logs** (Pricing Evaluator sends offer to customer; inspector recommends) | **Syarah Ops** (1 agent does both roles) | **Yes** (by Agent) |
| **7. Consigned (Commercial)**| **Used** | **Syarah Ops** (App) | **Syarah Ops** (Photographer enters initial price) → **Ta7akum** (Content team edits Selling Price & negotiates with dealer) | **Syarah Ops** (Whoever starts first creates post) | **Yes** (by Inspector/Photographer) |
| **8. Consigned (Commercial)**| **New** | **Ta7akum** (Post created by **Content Team** from Specs Template; commercially sourced by New Cars Sales) | **Ta7akum** (Plus Supplier base price on Sourcing-by-Dealer screen) | **Syarah Ops** (By photography request when needed) | **None** |
