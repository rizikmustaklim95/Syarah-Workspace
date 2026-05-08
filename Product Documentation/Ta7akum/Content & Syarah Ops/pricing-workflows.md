# Syarah Pricing Scenarios Matrix

This document outlines the **9 distinct business scenarios** for car pricing across Syarah's platforms, structured by the car's condition (New vs Used), ownership status (Owned vs Consigned), plating status, and source (Company vs Individual).



---

## Part A: NEW CARS (جديد)

### 1. Consigned (معروض) -> Company (شركة) -> Non-Plated (غير ملوح)
- **Scenario:** Syarah lists a brand new, unregistered car on behalf of a dealer. Syarah does not own it.
- **Platform:** Ta7akum Dashboard / Automated Feed.
- **Who Sets Price:** External dealer sets the price, or it is pushed via an automated feed.
- **Pricing & VAT Logic:** 
  - The inputted price (`base_price`) is treated as **exclusive of VAT**. 
  - The system automatically calculates and adds 15% VAT to generate the final customer price (`sale_price`).

### 2. Consigned (معروض) -> Company (شركة) -> Plated (ملوح)
- **Scenario:** Syarah lists a brand new but already registered (plated) car on behalf of a dealer.
- **Platform:** Ta7akum Dashboard / Automated Feed.
- **Who Sets Price:** External dealer or automated feed.
- **Pricing & VAT Logic:** 
  - The inputted price is treated as **inclusive of VAT** (because VAT was paid when plated).
  - The system does not calculate or add any additional VAT. The input price equals the final `sale_price`.

### 3. Owned (مملوك) -> Company (شركة) -> Cash Showrooms (معارض كاش)
- **Scenario:** Syarah purchases new cars in bulk from cash showrooms for its own inventory.
- **Platform:** ERPNext -> Ta7akum.
- **Who Sets Price:** Syarah Operations/Purchasing Team via ERPNext.
- **Pricing & VAT Logic:** 
  - ERPNext acts as the single source of truth, pushing the base price and internal cost to Ta7akum. 
  - The input price is **exclusive of VAT**. The system calculates 15% VAT to reach the `sale_price`. 
  - *Internal Cost (`cost`)* is tracked to calculate gross margin.

### 4. Owned (مملوك) -> Company (شركة) -> Credit Companies (شركات كريديت)
- **Scenario:** Syarah acquires new cars through credit/financing companies for its own inventory.
- **Platform:** ERPNext -> Ta7akum.
- **Who Sets Price:** Syarah Operations via ERPNext.
- **Pricing & VAT Logic:** 
  - Similar to Cash Showrooms. ERP pushes the price.
  - Price is **exclusive of VAT**, 15% VAT is added automatically. 
  - Distinct financing structures or margins may apply internally via ERPNext before sync.

### 5. Owned (مملوك) -> Individual (فرد)
- **Scenario:** Syarah purchases a "New" car directly from an individual (e.g., prize winner selling zero-mileage car).
- **Platform:** Syarah Ops Mobile App -> Ta7akum.
- **Who Sets Price:** Syarah Inspector / Pricing Team.
- **Pricing & VAT Logic:** 
  - Because it is sourced from an individual, it is typically plated. 
  - The price is entered **inclusive of VAT**. No VAT is added.
  - The inspector's `suggested_cost` becomes the internal `cost`.

---

## Part B: USED CARS (مستعمل)

### 6. Consigned (معروض) -> Company (شركة)
- **Scenario:** Syarah lists a used car on behalf of a company or fleet operator.
- **Platform:** Ta7akum Dashboard.
- **Who Sets Price:** Syarah Operations (on behalf of the company) via Ta7akum.
- **Pricing & VAT Logic:** 
  - No VAT is applied to used cars. 
  - The input price equals the `sale_price`. 
  - Operations may apply a "Global Used-Car Discount" (`total_price_discount`) which visually subtracts from the sale price to create a deal banner.

### 7. Consigned (معروض) -> Individual (فرد)
- **Scenario:** A customer lists their used car on the Syarah marketplace (C2C).
- **Platform:** Syarah Ops App / Ta7akum.
- **Who Sets Price:** The individual seller (entered by Syarah Photographer via Ops App).
- **Pricing & VAT Logic:** 
  - No VAT is applied. The customer’s requested price is the final base price.
  - Syarah does not track an internal `cost` because it is not Syarah-owned.

### 8. Owned (مملوك) -> Company (شركة)
- **Scenario:** Syarah buys used cars in bulk from a corporate fleet or rental company for its inventory.
- **Platform:** ERPNext / Ta7akum Dashboard.
- **Who Sets Price:** Syarah Purchasing Team.
- **Pricing & VAT Logic:** 
  - No VAT is applied. 
  - Internal purchase `cost` is strictly logged for BNPL eligibility and margin reporting.

### 9. Owned (مملوك) -> Individual (فرد)
- **Scenario:** Syarah buys a used car directly from an individual customer (C2B trade-in/purchase).
- **Platform:** Syarah Ops App -> Ta7akum.
- **Who Sets Price:** Syarah Inspector / Pricing Team.
- **Pricing & VAT Logic:** 
  - An inspector evaluates the car via the Syarah Ops app and submits a `suggested_cost`. This is locked as the internal `cost`.
  - The Pricing Team sets the selling price. No VAT is applied.

---

## Price Drops & Discounts (Global Logic)
Across all Owned workflows (where Syarah manages the price via ERPNext or Ta7akum):
- If a price update is pushed that is *lower* than the previous price, the system generates a Strikethrough discount badge (saving the old price as `drop_price`).
- If a price update is *higher*, this badge is cleared.
- A manual `price_saving` tag ("Below market by X") can be applied by agents in Ta7akum regardless of actual price drops.
