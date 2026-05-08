# Pricing & Cost — Stakeholder Guide & Revamp Plan

> **Audience**: the people who actually use Ta7akum, ERPNext, and Syarah Ops every day — Pricing Evaluators, Content Moderators, New Cars Sales, Photographers, Inspectors, Sales Agents, Finance, Procurement, Workshop, and the leadership who oversee them.
> **Companion docs**: [`vehicle-lifecycle.md`](./vehicle-lifecycle.md) (the 8 vehicle journeys), [`pricing-cost-fields-audit.md`](./pricing-cost-fields-audit.md) (the technical version of this same story for your developers).
> **What this document does**: explains in plain language *which boxes you type prices into, on which screens, in which scenarios*, what those numbers mean today, why teams keep getting confused, and the exact plan to fix it without breaking the business.

---

## 1. The problem in one paragraph

Right now, every price you see on Syarah.com — the price the customer pays — is built by combining a **base number** that someone on our team typed in, plus VAT (15 %), plus government and processing fees. The trouble is that "the base number" lives in **one box** that **different teams interpret differently**: some teams enter it *with* VAT already added, others enter it *without* VAT. The system itself flips between those two interpretations automatically based on whether the car is new (and not "preowned") versus used. That's why a Pricing Evaluator in the Fleet App, a Photographer in the field, and a Content Moderator on Ta7akum can each look at the same car and disagree about what its price "means". This guide explains exactly where every price lives, who enters it, and how we are going to fix it so that **everyone enters prices the same way (without VAT) and the system always shows the with-VAT number automatically.**

> 📌 **Important note about scope**: The VAT-flip problem is **specific to Ta7akum**. ERPNext stores prices cleanly without VAT internally — the issue is that Ta7akum and ERP exchange with-VAT numbers when they sync, and Ta7akum's interpretation of the resulting `base_price` differs by car condition. The fix below targets that interpretation, and after it ships, the messages between the two systems will also be normalized to without-VAT. You don't need to remember any of that — just know the bug is on the Ta7akum side and the fix puts the convention in the open.

---

## 2. The pricing words you need to know

| Term | What it really means |
|---|---|
| **Without VAT** ("net" price) | The number *before* the 15 % is added. This is what we want every team to enter, going forward. |
| **With VAT** ("gross" price, total price) | The number *after* the 15 % is added. This is what the customer sees and pays on Syarah.com. |
| **VAT (Value Added Tax)** | Saudi Arabia's 15 % tax. Charged on most car sales. We collect it from the customer and remit it to ZATCA. |
| **VAT-exempt / Zero-VAT** | A small number of transactions don't carry VAT (specific government cars, certain cross-border deals). Today we mark these manually on the post. |
| **Base price** | The number that *someone on our team typed in*. Today its meaning depends on the car's condition. After the revamp it will always mean "without VAT". |
| **Selling price (or "Sale price")** | What we charge the customer. Always with VAT. |
| **Cost / Purchase price** | What Syarah pays to acquire the car. Used to calculate profit. |
| **Drop price** | An old, higher price shown with a strike-through ("was 100,000, now 90,000"). Used for marketing campaigns. |
| **Profit margin** | The markup we add on top of the cost to get to the selling price. |
| **Government Fee (or "Gov Fee")** | The official Saudi registration fee per car. Varies by license-plate shape. |
| **Taqeeb Fee** | Syarah's processing fee for handling registration paperwork. Varies by plate shape. |
| **Maintenance / Refurbishment cost** | What we spend in our workshops to get the car ready for sale. |
| **Added cost** | Anything else loaded onto a car: shipping, polish, spare keys, etc. |
| **Standard Selling Price** (in ERP) | A behind-the-scenes "official price" we keep in ERP for accounting. Always stored without VAT. |

> 💡 **Rule of thumb after the revamp**: "Whenever you see a price box, the number you type goes in **without VAT**. The screen will show you, right next to it, what that becomes with VAT. You never have to do the calculation yourself."

---

## 3. The three platforms — who uses what

| Platform | Main users | What they do with prices |
|---|---|---|
| **Ta7akum** | Content Team, Moderators, **New Cars Sales**, **New Cars Sourcing**, **Sales Agents**, **Finance**, **Pricing Evaluators**, Operations, Marketing | The day-to-day workspace for almost every business team. Sets the selling price the customer sees, manages discounts and "drop" prices, configures Government/Taqeeb fees and finance calculator parameters. The **Fleet App** (a sister tool reached at `fleet.ta7akum.com`) is where Pricing Evaluators and Procurement actually type their numbers. |
| **ERPNext** | Workshop / After-sales, Accounting (read-only mostly), Compliance (ZATCA), and the systems behind the Fleet App | Holds the *records of truth* for accounting, inventory, taxes, and invoices. Most of these records get there because Ta7akum or the Fleet App pushed them; very few business users type directly into ERPNext forms. |
| **Syarah Ops (mobile)** | Photographers, Inspectors, Field Agents | The **Photographer** module has a Price box (used for Scenario 7 — consigned-commercial used cars — and for occasional price updates on already-active posts). The **Inspector** module has **no price input at all** — inspectors evaluate condition and submit findings; the asking/buying price is decided later through Ta7akum and the Estimated Price Logs flow on the back end. |

> **Why this surprises people**: many roles say "I work in ERP" because that's where the records are kept and the numbers eventually appear in reports. In practice, almost everyone *types* into Ta7akum (or the Fleet App), and Ta7akum is the surface where the VAT confusion happens.

---

## 4. The 8 vehicle scenarios — who enters which price, where

> Each scenario uses the same shape: **What happens → Who enters prices → Which screen, which box → What the system does with that number today → What's confusing today**.

---

### Scenario 1 — Owned (Fleet / Auction) — Used

> Syarah buys a batch of used cars in bulk from a dealer or auction. We bring them to our warehouse, photograph and inspect them, then list them on Syarah.com.

**Who enters prices, in order:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **Procurement Agent** | The **Fleet App** (`fleet.ta7akum.com`) → the auction page → **Cars** grid | The **purchase rate** (what we'll pay per car). |
| 2 | **Pricing Evaluator** | Same Fleet App grid (the "Estimated Selling" column is editable inline) | The planned **selling rate** for each car, using the Car Pricing Evaluator reference (criteria-based percentages over a market-value baseline). |
| 3 | **Procurement Manager** | ERPNext → "Used Cars Purchase Requisition" record (assembled from the Fleet App) | Reviews the Cars table and the **Added Costs** table (shipping, polish, etc.) — each Added Costs row has a **Rate before tax** box and a **Taxable** checkbox. Approves the requisition. |
| 4 | **Photographer / Inspector** | Syarah Ops mobile, at the warehouse | Photos and inspection only. **They do not touch any price** in this scenario. |
| 5 | **Content Team** | Ta7akum → "Online" → "Cars Admin" → "Edit" on the imported post | Reviews the post once it appears. **Cost was supplied by Procurement upstream — Content does not adjust it** (the box is technically editable, but it isn't part of the Content workflow). May fine-tune the **Selling Price** box (currently labelled "Price excluding VAT or other fees"). |
| 6 | **Pricing Evaluator** (post-listing updates) | Fleet App / pricing-side UI | Can **update the cost price from their side at any time after the car is live**. The change does not take effect on Ta7akum immediately — it lands as a pending update and **reflects on Ta7akum only after the moderation team approves the change**. |

**What the system does today:**
- The Fleet App + ERP calculate the **Total Cars Cost**, **Total Added Costs**, and **Requisition Total**.
- When the car is later synced to Ta7akum, the post shows the selling price that flowed in. Behind the scenes, a 15 % multiplier is applied (or not) depending on whether the system thinks `base_price` is "with VAT" or "without VAT".

**What's confusing today:**
- The "Selling Price" box on Ta7akum is *labelled* "without VAT" — but for Used cars the system actually treats this number as **with VAT** behind the scenes. So when a Content Moderator (or a sync push from ERP, which carries with-VAT numbers) writes 100,000, the customer-facing display matches a with-VAT interpretation, and any without-VAT report that compares against ERP's stored Standard Selling Price reads ≈ 13 % lower.
- The Fleet App screens have no "before/after VAT" labels — the convention is "without VAT" but it's institutional knowledge, not enforced.

---

### Scenario 2 — Owned (Individual / Sell-to-Syarah) — Used

> A private seller submits a "Sell My Car" request on Syarah.com. An inspector visits, evaluates, and we decide whether to buy. If we do, we own the car and resell as Used.

**Who enters prices, in order:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **Customer (the seller)** | Syarah.com → "Sell My Car" form | The **asking price** they want for their car. This is the seed value for the negotiation. |
| 2 | **Field Inspector** (single agent dispatched) | Syarah Ops mobile → during the visit | Inspection findings and photos. **No price input on the mobile app — the inspector module has no price box.** Inspector submits a "buy / don't buy" recommendation in free-text or via a separate web form, but does not type a number into Syarah Ops. |
| 3 | **Pricing Evaluator** | The **Estimated Price Logs** screen (in ERP, but typically reached through the Ta7akum-tied UI / Fleet App) | The **offer price** Syarah is willing to pay, plus an Approved/Rejected status. Multiple rounds may be logged as the seller and the team haggle. |
| 4 | **Pricing Evaluator** | ERPNext → "Individual Purchase Request" form (assembled after agreement) | The **Rate (SAR)** (final purchase price), **Selling Rate (SAR)** (planned selling price), and the **Estimated Profit (SAR)** is auto-calculated. In day-to-day use these numbers are typed via the Fleet App / Ta7akum-side UI, not directly into the raw ERP form. |
| 5 | **Procurement Manager** | ERPNext approval workflow | No new prices entered — just approves or rejects. |
| 6 | **Content Team** | Ta7akum → "Cars Admin" once the car syncs in | Reviews and may fine-tune the Selling Price box. |

**What the system does today:**
- Once approved, ERP creates a Purchase Order, then a Purchase Receipt when the car arrives, then the car becomes an **Item** in ERP with its own Standard Selling Price (stored without VAT), and finally appears in Ta7akum for content review (Ta7akum then re-interprets that value with VAT for display).

**What's confusing today:**
- The Fleet App screens used by Pricing Evaluators have no clear marker telling them whether the number is with or without VAT. The de-facto convention is "without VAT", and ERP's downstream calculations match — but it's institutional knowledge, not labelled.

---

### Scenario 3 — Owned (Individual) — New (re-classified during moderation)

> Same as Scenario 2 in how the car is acquired, but during Ta7akum review the moderator notices it's effectively brand-new (very low mileage) and switches the condition from Used to New.

**Who enters prices, in order:**
- Same as Scenario 2 (steps 1–6).
- Then **Content Moderator** in Ta7akum flips the Condition flag from Used to New on the post **and at the same time checks the "preowned" flag** (because the car has been previously plated, even if the mileage is essentially zero).

**Why the preowned flag matters:**
- When the moderator switches the vehicle to New, they check the **preowned** flag specifically **to avoid VAT being added one more time on top of the price**. The price already carries VAT (it came in through the Used flow), so without the preowned flag the system would treat the same number as without-VAT and multiply it by 1.15 again on display — effectively double-charging VAT to the customer.
- Checking **preowned** keeps the post on the same VAT-handling branch it was on as a Used car. The customer-facing price stays the same. **This is a workaround the moderation team has internalized**, not an automatic safety net.

**What's confusing today:**
- New moderators or anyone covering for the team has to remember the rule "if I flip Used→New, I must also check preowned" — there is no warning if they forget, and the customer-facing price will silently change.

---

### Scenario 4A — Owned (Plated, "Used-to-New" / ملوحة) — New

> We buy a brand-new car that has been plated (so technically it's "used" on paper) but its mileage is **low** (not zero — the car has been driven, just very lightly). We list it as New.

**Who enters prices:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **Pricing Evaluator** | Fleet App / ERPNext → "Item" form (one-by-one, by VIN) | Sets the **Standard Rate** and confirms the cost numbers. |
| 2 | **Content Team / New Cars Sales** | Ta7akum → Cars Admin | Sets the **Selling Price** ("without VAT" label) **and checks the preowned flag** (because the car is plated). |

**What's confusing today:**
- Because **preowned is checked**, the system interprets the Selling Price as **with VAT** (same as a Used car would be). The screen label still says "without VAT", but the moderator has been trained to type the with-VAT number to make the customer-facing display come out right. Same trap as Scenarios 1, 6, 8.

---

### Scenario 4B — Owned (Shared SKU, true New) — New

> A bulk batch of brand-new cars sharing one Make/Model/Trim. No plates. No VIN-by-VIN tracking. We pay VAT to the supplier on the purchase invoice.

**What's different about this scenario today:**
- **Currently we do not run a purchasing flow for new cars at all.** The "New Cars Purchase Requisition" record technically supports a Cash/Credit branch that *would* create a Purchase Order, but in practice today only the **Consignment branch** is used: it just creates the cars as stock items (with their own Item Price record) and a Specs Template for the post.

**Who enters prices:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **New Cars Sourcing** | The internal admin (records the cars as stock with quantity per Make/Model/Trim) | The "stock-only" rate per car (without VAT, by convention). |
| 2 | **Content Team / New Cars Sales** | Ta7akum → uses a **Specs Template** to create the post | The **Selling Price** ("without VAT" label) **with preowned unchecked** (the cars are genuinely new and unplated). |

**What the system does today (good news):**
- Because the car is genuinely new and **preowned is left unchecked**, the Selling Price box really *does* mean "without VAT", and the system multiplies by 1.15 for the customer view. This is one of the few scenarios where the screen label and the system behaviour agree today.

---

### Scenario 5 — Consigned (Individual / Sell-to-Syarah) — Used

> A private seller submits their car through "Sell My Car". **We choose not to purchase it** — we deliberately keep liquidity by **not** buying high-priced individual cars. Instead, we display the car on syarah.com on the seller's behalf and earn a commission when it sells.

**Who enters prices:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **Customer (the seller)** | Syarah.com → "Sell My Car" form | Submits a request to sell. **The customer does not enter an asking price** at this stage — pricing happens after we evaluate the car. |
| 2 | **Field Inspector** (single agent — handles both photography and inspection roles in one visit) | Syarah Ops mobile | Inspection findings + photos. **No price input.** The inspector then submits a **price recommendation** to the Pricing team through a separate web form / channel. |
| 3 | **Pricing Evaluator** | The **Estimated Price Logs** screen (ERP / Ta7akum-tied UI) | Reviews the field inspector's recommendation, then **sends an offer to the customer** (this is the actual seed price, not the customer's). Logs the offer plus any approval/rejection rounds during the negotiation with the seller. |
| 4 | **Content Team** | Ta7akum → reviews the post | Publishes the post once the offer is agreed. Usually does not change the price. |

**What the system does today:**
- Once the offer is agreed in Estimated Price Logs, it flows into the post. Because the car is Used (and not preowned), the system treats the number as **with VAT** and back-calculates a without-VAT version for receipts and reports.

**What's confusing today:**
- The Estimated Price Logs screen has no with-VAT / without-VAT marker. The convention varies by who is logging the round.
- The inspector in the field has no view of what number is going to land on the post — they only submit the recommendation.

---

### Scenario 6 — Consigned (Individual) — New (re-classified during moderation)

> Same as Scenario 5, but the moderator flips Used → New during Ta7akum review.

**Who enters prices:**
- Same as Scenario 5 (the asking-price flow runs through the website and Estimated Price Logs).
- Then the **Content Moderator** in Ta7akum flips Condition Used → New **and at the same time checks the "preowned" flag**.

**What's confusing today:**
- Same workaround as Scenario 3: the moderator must remember to check **preowned** when flipping to New, otherwise the customer-facing price would silently jump 15 %. Nothing in the system warns them.

---

### Scenario 7 — Consigned (Commercial) — Used

> A commercial dealer wants their used inventory listed on Syarah while keeping ownership. We display the cars on syarah.com **without buying them**. Two field staff (a photographer and an inspector) are dispatched; the first to arrive creates the post.

**Who enters prices:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **Photographer** | Syarah Ops mobile → Car Information screen | The **Price** box (the dealer's list price for that car). This is the only scenario in which the mobile Price box is the originating entry point for the customer-facing number. |
| 2 | **Content Team** | Ta7akum → Cars Admin | **Edits the Selling Price** on the post and **negotiates the purchase price with the dealers**. This is an active part of the Content team's workflow in Scenario 7 — they don't just review, they own the commercial back-and-forth with dealers and reflect the agreed numbers on the post. |

**What's confusing today:**
- Because the vehicle is **Used**, the price the dealer quotes (and the price the customer must eventually see) **always includes VAT** — Saudi commercial used-car deals are quoted gross. The trap is that on Ta7akum the team **inputs this with-VAT number into the field that is labelled "price without VAT"**. The label and the actual content of the box disagree on every Scenario 7 post by design today.
- The photographer hears the dealer say a number. Whatever the photographer types, the system assumes "with VAT" because the car is Used — so the customer-facing display matches, but every report that compares this field against ERP's without-VAT Standard Selling Price reads ≈ 13 % low.
- This is the highest-volume entry path for the consigned-commercial channel, so it's where the most inconsistency accumulates.

---

### Scenario 8 — Consigned (Commercial) — New

> A commercial supplier offers brand-new cars. **The Content team creates the post on Ta7akum from a Specs Template** (not the New Cars Sales team) — the legacy "Add Car" button is no longer used.

**Who enters prices:**

| # | Who | Where | What they enter |
|---|---|---|---|
| 1 | **Content Team** | Ta7akum → Specs Template flow | Only the **Selling Price** is entered on the post. **The Cost box is left at 0** — supplier-side cost is not stored on the post itself. The moderator also decides whether to **check the "preowned" flag**: tick it if the car has been plated; leave it unchecked if the car is genuinely new and unplated. |
| 2 | **Operations / Sourcing** | Ta7akum → **Sourcing-by-Dealer** screen | Records **which dealer can supply this car**, **the supplier's asking price** for it, and **the physical location** where the car can be picked up. This is where the cost-side information lives, separately from the post. |
| 3 | **Photographer** | Syarah Ops mobile, when a photography task is requested | Photos only. **No price entry** in this scenario. |
| 4 | **Content Team** | Ta7akum review | No new prices. Just publishes. |

**The "preowned" lever in this scenario:**
- **Plated new car** → moderator **checks** the preowned flag → the system treats the Selling Price as **with VAT** (no extra 15 % multiplier on display). The number Sales typed is what the customer sees.
- **Non-plated true new car** → moderator **leaves preowned unchecked** → the system treats the Selling Price as **without VAT** and multiplies by 1.15 for the customer view.
- The team has internalized this — but it relies on every moderator remembering to set the flag correctly.

**What's confusing today:**
- Two valid behaviours for the same Selling Price box, controlled by a checkbox elsewhere on the form. Easy to get wrong by anyone learning the workflow.

---

## 5. The "user manual" — every box you type prices into, in plain words

Below is a screen-by-screen tour. Each row tells you what the box is called on screen, what it really means, and what the system does with it.

### 5.1 Ta7akum — the Cars Admin form (the offer / post page)

> Path: Ta7akum admin → **Online** → **Cars Admin** → click any car row → **Edit**. This is the main screen for all post-related editing.

| What you see on screen | What it really means | Who normally fills it |
|---|---|---|
| **"Price excluding VAT or other fees"** ("السعر بدون الضريبة المضافة أو أي رسوم أخرى") — single-line number | The base selling price. **The label is misleading today**: the actual rule is "treat as without VAT (i.e. multiply by 1.15 for the customer view) **only when the car is New AND the preowned checkbox is unchecked**". For **all Used cars** (because Condition = Used is on its own enough to flip the system to the with-VAT branch — preowned isn't even consulted) and for **New-but-preowned cars** (Scenarios 4A, 3, 6, plated-8), the system treats this same box as **with VAT** and shows the customer the typed number unchanged. The team has been trained around this; the box label stays the same, but the meaning depends on Condition + Preowned. | Content Team (Scenarios 1, 4A, 4B, 8, plus reviews of 2, 3, 5, 6, 7); Photographer via the Syarah Ops mobile app for Scenario 7 |
| **Preowned** (checkbox) | The lever that decides whether VAT is multiplied on the customer view, **but only for New cars**. The full rule is: VAT is multiplied on the customer-facing display **only when the car is New AND the preowned box is unchecked**. For Used cars (`Condition = Used`), the system already treats the Selling Price as with-VAT regardless of this checkbox — so **moderators do not need to set Preowned for Used cars**. The flag is only meaningful when a car is **New AND plated** (Scenarios 4A, 8-plated, 3, 6) — in those cases the moderator **checks** Preowned to keep the post on the with-VAT branch and avoid the 15 % being applied a second time. | Content Team / Moderator (only for plated New cars) |
| **"Cost of purchasing the car"** ("كلفة شراء السيارة") | What Syarah paid (or will pay) to acquire the car. **Content Team never types into this box.** The value is populated automatically based on which of the 8 scenarios the car came through: for **owned scenarios sourced through ERP / procurement** (Scenarios 1, 2, 3, 4A) the cost flows in from the ERP / Fleet App; for scenarios where the **photographer app** carries the cost (e.g. owned cars whose data is uploaded together with the photo job) it comes from there. The Pricing Evaluator can also **update the cost price from their side after the car is live**; that change lands as a pending update and **reflects on Ta7akum only after the moderation team approves it**. In **Scenario 8 (Consigned Commercial New) the box is deliberately left at 0** — supplier cost lives on the Sourcing-by-Dealer screen instead. | Auto, depending on scenario: from ERP / Fleet App, or from the photographer app upload. Pricing Evaluator updates require moderation approval. |
| **Drop Price** | The "old" price for strike-through display. Should be higher than the current Price. | Content Team / Marketing, when running discount campaigns |
| **Profit Margin** | The markup the system adds to the cost to compute the displayed selling price (mostly used for cars imported by automated dealer feeds). | Auto-computed; admin can override |
| **Registration Fees** | Combined Government + Taqeeb fees pre-loaded onto the post. | Auto-derived from the city + plate-shape configuration |
| **Taqeeb Customs Fee** | Extra customs-related processing fee for imported cars. | Content Team, when relevant |
| **VAT** | The actual SAR amount of VAT for this car. Auto-computed. | System (auto) |
| **Zero VAT** | A flag that marks this specific post as VAT-exempt. | Content Team (rare) |
| **Zero Registration** | A flag that skips registration fees for this car (e.g. dealer-handled). | Content Team (rare) |
| **Monthly Installment / First Payment / Last Payment / Installment Period** | Pre-computed numbers shown on the customer's "Finance" tab. | Auto-computed from the global Finance Calculator settings |
| **Maintenance Cost** | What the workshop has spent on this specific car. | Auto-fed from ERPNext maintenance records, can be manually adjusted |

### 5.2 Ta7akum — the Bulk Inventory Update screen

> Path: Ta7akum → **Online** → **Update New Cars Inventory**.

The Content Team uses this to update many cars at once (e.g. a price change across a whole make/model). It shows a grid of cars with one editable Price column per row. The Price box obeys the same **preowned-controlled** with-VAT / without-VAT rule as the Cars Admin form — and because bulk operations span multiple cars with different `preowned` settings, this is one of the easier places for the convention to go wrong.

### 5.3 Ta7akum — the Pricing & Finance Configuration screens

> Path: Ta7akum → **Online** → **Price Configurations** / **Finance Configuration**.

These don't price individual cars — they set the **rules** that prices get plugged into:

- **Government Fee per plate shape** (per Used vs. New)
- **Taqeeb Fee per plate shape** (per Used vs. New)
- **Down Payment defaults** per condition × currency
- **Finance Calculator inputs**: installment period, profit rate, insurance rate, our margin, first/last payment %, minimum monthly deduction
- **For Used cars**: Price Type (whether to display drop or current price), Increase Rate, Decrease Rate
- **Hide 10-Day Warranty Card threshold price**
- **Refund Expiry Period** in days

These changes are **logged with who/when/before/after** automatically.

### 5.4 Ta7akum — the Order Detail page

When a customer places an order, a new "snapshot" of the price is stored on the order (so the customer's quote can never silently change). On the Online Order Detail page you'll see boxes for:

- **Original car price** (what the post was selling for)
- **Car price** (the one applied to the order)
- **VAT amount**
- **Government fees**, **Taqeeb fees**
- **Shipping fees** (and a checkbox "customer pays shipping in cash")
- **Warranty fees** (and a checkbox "customer pays warranty in cash")
- **Road service fees**
- **Discount, coupon discount, referral-code discount**
- **Total**

These are all read-only on most pages (the order is locked once confirmed).

### 5.5 Syarah Ops mobile — the Photographer's Add/Edit Car screen

> Used **only in Scenario 7** (Consigned Commercial Used) for first-time post creation. Scenarios 5 and 6 do **not** use this price input — those flows do not give the field agent a price box at all; the asking/offer price flows through the Estimated Price Logs screen on the back end. The screen is also reachable for occasional price updates on already-active posts of any owned scenario via the *Update Active Post* bottom sheet (see 5.6 below). Path inside the app: Home → My Tasks → Open task → **Start Photography** → **Car Information**.

Today the screen has **one** price-related box:

- **"السعر" / "Price"** — a numeric field, up to 8 digits, no decimals.
- *No other label, no live preview of what the customer will see.*

**Why the photographer keeps inputting with-VAT, even after the revamp:**
- The photographer only ever lists **Used** vehicles (Scenario 7 is the only first-time-creation flow that touches this screen). Used vehicles in Saudi commercial dealing are always quoted **with VAT** — that's how dealers price.
- Because the system already treats the Selling Price as with-VAT for any Used car (Condition = Used is enough; the preowned flag isn't even consulted), there is no value in forcing the photographer to do mental math to convert to without-VAT.
- **What changes after the revamp**: the box is **re-labelled** to say "Price (with VAT)" so the screen finally matches what the photographer is actually typing, and a small read-only line below shows the implied "Without VAT (≈ × 1/1.15)" so anyone reading the post can see both. The input behaviour does not change.

### 5.6 Syarah Ops mobile — the Update Active Post screen

> Path: Home → Photographer → **Active Posts** → tap a card → **Update Post** → **Update Price**.

Today shows two rows: "Current Price" (read-only) and "New Price" (editable). Same VAT confusion as the Add screen.

### 5.6b Ta7akum — the Sourcing-by-Dealer screen

> Path: Ta7akum admin → **Sourcing by Dealer**. Used heavily in **Scenario 8** (Consigned Commercial New) and any time a post needs supplier-side info.

For each car-post, this screen captures:
- **Which dealer** can supply this car.
- **The supplier's asking price** (what the dealer wants Syarah to pay when an order comes in).
- **The physical location** where the car can be retrieved.
- A **Cost** label (separate from the post's Cost box, which stays 0 in Scenario 8).

Multiple dealers can be linked to the same post — the team can compare supplier prices and pick the best one when an order is placed.

### 5.7 ERPNext / Fleet App — the Used Cars Purchase Requisition form

> Path: in practice, you reach this through the **Fleet App** (`fleet.ta7akum.com`) on the auction page. Direct ERPNext access at "Used Cars Purchase Requisition" → New is reserved for managers and audit.

| Section | Box | What it means |
|---|---|---|
| **Cars table** | **Purchase Rate** | Per-car purchase price. Pulled from the linked Purchase Opportunity by default; editable. |
| **Cars table** | **Estimated Cost** | Read-only, comes from the Purchase Opportunity. Includes any pre-loaded extra cost. |
| **Cars table** | **Selling Rate** | The intended customer price (will eventually flow to Ta7akum's Selling Price). |
| **Cars table** | **Profit %** | Auto-computed: (Selling − Purchase) ÷ Purchase. |
| **Added Costs table** | **Rate Before Tax** | The cost line item *before* VAT. **This is the only place in the whole system where the without-VAT meaning is already explicit**. |
| **Added Costs table** | **Taxable** (checkbox) | If ticked, the system multiplies by 1.15 to compute Total Amount; otherwise Total Amount = Rate × Qty. |
| **Added Costs table** | **Total Amount** | Auto-computed from Rate Before Tax × Qty × (1.15 if Taxable). |
| **Totals section** | **Total Cars Cost / Total Added Costs / Requisition Total** | All read-only, all auto-computed. |

### 5.8 ERPNext — the New Cars Purchase Requisition form

> For Scenario 4B (bulk new cars).

| Section | Box | What it means |
|---|---|---|
| **Items table** | **Rate** | Per-line per-unit purchase rate. |
| **Items table** | **Selling Rate** | Per-line selling rate. |
| **Items table** | **Qty** | Number of cars in this line. |
| **Items table** | **VIN Numbers** | Comma-separated VINs (when known). |
| **Added Costs table** | Same shape as the Used flow | |

### 5.8b Estimated Price Logs (the haggle screen)

> Used in **Scenarios 2, 3, 5, 6** — the four scenarios where a private seller comes through the "Sell My Car" website form. The seller does **not** type a price; this screen is where the Pricing Evaluator (after reading the field inspector's recommendation) records the offer Syarah is prepared to make and any subsequent rounds. Reached through the Ta7akum-tied UI / Fleet App rather than directly inside ERPNext.

| Box | What it means | Who fills it |
|---|---|---|
| **Date** | When this offer round happened. | Auto |
| **Asking Price** | The number being proposed in this round. *Today this is used for Syarah's offer to the seller, not the seller's ask — the seller never typed a price upfront.* | Pricing Evaluator |
| **Offer Price** | The price Syarah is offering to pay. Read-only after submission. | Pricing Evaluator |
| **Offer Price Status** | Approved / Rejected / Approval Pending / Rejection Pending | Pricing Evaluator (final) |
| **Contract / Consignment Signature Document IDs and statuses** | Links to the signed paperwork once the seller agrees. | Auto (set by the e-signature service when the seller signs) |
| **Offered By / Offered By Name** | Which Pricing-team user logged the round. | Auto |

**Confusing today**: no with-VAT / without-VAT marker on either Asking Price or Offer Price. The convention is "without VAT" but it's institutional knowledge — and because Scenarios 5/6 are consignments (we don't actually buy), the implicit semantics shift between scenarios.

### 5.9 ERPNext — the Individual Purchase Request form

> Used **only in Scenarios 2 and 3** (where Syarah actually purchases the car from a private seller). **Scenarios 5 and 6 do not reach this form** — those flows are list-without-purchase consignments, so there's no Purchase Request to create. The asking/offer price for 5 and 6 lives in the Estimated Price Logs screen instead.

| Section | Box | What it means |
|---|---|---|
| **Purchase Request Items** | **Rate (SAR)** | What we'll pay the seller. |
| **Purchase Request Items** | **Selling Rate (SAR)** | What we plan to sell for. |
| **Purchase Request Items** | **Estimated Profit (SAR)** | Auto-computed. |
| **Purchase Request Items** | **Inspection Appointment ID** | Links back to the inspection that priced the car. |
| **Bank Account** tab | **IBAN, Bank Account, National ID** | For paying the seller. |

### 5.10 ERPNext — the Item form (the "car as a stock item")

Each individual car becomes an Item in ERP. The price-related boxes are:

| Box | What it means |
|---|---|
| **Standard Rate** | The "official" selling price for this Item, used by ERP's standard pricing flow. |
| **Valuation Rate** | What we have on the books as the cost basis (used for accounting). |
| **Last Purchase Rate** | The most recent purchase price for this item. |
| **Tax Code, Is Zero Rated, Is Exempt** | Tax-treatment flags for invoicing. |

The Standard Selling Price for the customer-facing flow lives in a separate place, **Item Price** (in ERP), where one row holds the "Standard Selling" rate **without VAT**.

### 5.11 ERPNext — the Maintenance & Workshop screens

| Form | Box | What it means |
|---|---|---|
| **Maintenance Expense** (one row per workshop expense) | **Cost** | Read-only after import; comes from the Purchase Invoice line. Used in the per-car cost roll-up. |
| **Sales Maintenance Request** | (no direct price; links to maintenance Items with their own prices) | |
| **Spare Parts Purchase Request** | per-line **Rate** | What the workshop pays for a spare part. |
| **Spare Parts Maintenance Invoice / Maintenance Expenses Invoice** | (aggregates of Cost lines) | |

### 5.12 ERPNext — the Sales side (when a customer order is created)

| Form | Box | What it means |
|---|---|---|
| **Sales Order / Sales Invoice** header | **Total** (without VAT), **Total Taxes & Charges** (the VAT amount), **Grand Total** (with VAT), **Discount Amount**, **Coupon Code** | All auto-computed from line items + tax templates. |
| **Sales Order Item / Sales Invoice Item** (per line) | **Rate** (the per-unit selling price), **Tax Code, Tax Rate, Tax Amount, Net Rate, Net Amount, Total Amount, Discount Amount, Discount Percentage, Net Amount Cost** | Net Rate / Net Amount = without VAT. Tax Amount = the VAT. Total Amount = Net + VAT. |
| **Outward Payment Request / Customer Payment Requests / Recurring Payment Request** | **Amount** | Always with VAT (matches the invoice grand total). |

### 5.13 ERPNext — the Pricing Evaluator tools

| Form | What it does |
|---|---|
| **Car Pricing Evaluator** | The market-value reference per Make/Model/Trim. Holds a year-by-year **Market Value** table and a Criteria table where each row has an Amount and a Percentage adjustment. Every change is logged automatically. |
| **Car Pricing Collection** | Snapshots of competitor / dealer prices for the same Make/Model/Trim. |
| **Car Pricing Evaluator Bulk Adjustment** | Lets the analyst apply one criterion change to many cars at once. |
| **Item Price Suggestion** + **Item Price Adjustment** | The auto-discount engine. The analyst sets a Suggested Selling Price (with VAT) and a Listing-Days threshold; the system divides by 1.15 and writes the new without-VAT Standard Selling Price for the car. |

---

## 6. Why the same number means different things today — three concrete examples

### Example A — A Photographer and a Finance analyst disagree

> A used Toyota Camry from a commercial dealer (Scenario 7).

- The dealer tells the **Photographer** "I want 100,000 for this car." Photographer types `100,000` in the Syarah Ops mobile Price box (the field is labelled "Price" in the app, but on Ta7akum it lands in a column whose label says "without VAT or other fees").
- Because the car is **Used** (Condition = Used is enough on its own — the preowned flag is **not** checked for Used cars and isn't even consulted), the system treats `100,000` as **with VAT**, derives the without-VAT version (≈ 86,956) for receipts, and shows the customer 100,000.
- Now a **Finance analyst** runs a profitability report that joins this post against ERP's Standard Selling Price (which is stored without VAT, ≈ 86,956). The report compares costs (without VAT) against the wrong column from Ta7akum and shows a margin that's roughly 13 % off.
- The customer-facing display is correct; the internal margin numbers are not.

**Today's outcome**: nobody is wrong on their own screen, but the company's overall margin and GP reports are 13 % off when they cross Ta7akum and ERP.

### Example B — Moderator forgets to check "preowned" when flipping Used → New

> Scenario 6: a low-mileage car came in as Used; Content Moderator decides it's actually New.

- Selling Price was `100,000`. Customer was being shown `100,000` (the post is currently treated as with VAT because it's Used).
- The right way: Moderator switches Condition to New **and at the same time checks the preowned flag**. The post stays on the with-VAT branch; the customer keeps seeing 100,000. This is the workaround the team has been trained on.
- The wrong way: Moderator flips Condition to New but **forgets to check preowned**. The system now interprets the same `100,000` as without VAT and multiplies by 1.15 — the customer-facing display silently jumps to `115,000`. Marketing posts on social media at the old price get angry replies.
- The moderator sees no warning either way. The whole correctness of the customer-facing price hinges on a checkbox elsewhere on the form that nothing forces them to set.

### Example C — Bulk inventory update is run on a mixed batch

> Content Team runs a 5 % price increase across "all 2023 sedans" using the Update New Cars Inventory grid.

- The grid edits `base_price` row by row. Some rows are New, some are Used.
- For New rows, +5 % means the customer-facing price goes up by ≈ 5 % (because the without-VAT base is what's edited).
- For Used rows, +5 % means the customer-facing price goes up by exactly 5 % too — but the *without-VAT cost-comparison number* used by the GP report goes up by ≈ 5 % / 1.15 ≈ 4.35 %.
- Profitability reports show different percentages for cars that supposedly received the same campaign uplift.

---

## 7. The plan to fix it — a single-shot cutover

We're going to standardise on **"every price you ever type in is without VAT, and the system shows you the with-VAT number live."** This is delivered as a **single-shot cutover** — one coordinated release where every screen, every system, every label, and every behind-the-scenes calculation flips together. There is no in-between state where some teams use the old way and others use the new way.

### Why single-shot

A phased rollout (old box + new box living side by side) tempted us at first, but with three platforms, multiple sync paths, and overlapping fields, a long dual-state period would create *more* opportunities for divergence between Ta7akum and ERPNext, not fewer. A single coordinated cutover, prepared well, is faster and safer.

### 7.1 Pre-cutover preparation (the 4 weeks leading up to the date)

Engineering and Product run these tracks in parallel so everything is ready before we flip the switch.

| Track | What it produces | Owner |
|---|---|---|
| **Code changes** | All Ta7akum forms re-labelled; all ERP custom doctypes get explicit "(without VAT)" labels; the `is_new && !preowned` rule is replaced with a simple "Selling Price is always without VAT for this scenario, with VAT for that one" deterministic mapping; Sourcing-by-Dealer screen gets a "Supplier price (without VAT)" label; mobile photographer screen gets the new "Price (with VAT)" label + live without-VAT preview line; sync APIs (`update_selling_price`, `update_item`, `Create_sales_invoice_net_profit`) switch to without-VAT on the wire. | All engineering squads |
| **Data backfill rehearsal** | Twice (in QA and pre-prod) the team runs the one-time backfill that copies the correct without-VAT figure into the new canonical column for every active post and reconciles it against ERP's Standard Selling Price. | LO + ERP squads |
| **Reconciliation report** | A daily job that flags any post where `customer-facing price ≠ canonical price × 1.15`. Surfaces drift before and after cutover. | Data Engineer (Karim) |
| **Communications & training** | All-hands kick-off, per-team 30-min walk-throughs (CP, SE, LO, ERP, ERP_IR, plus the business teams: Content, Sales, Pricing, Procurement, Finance, Workshop, Customer Service), one-pager job aids, in-app contextual help. | Product Director (Mohammad Al-Rekabat) + each PM for their squad |
| **External-partner notice** | Heads-up to ZATCA submission, Saddad/Tabby/Tamara/Arib/Yasmina/Moyasar integration owners that the inter-system price representation is changing. | SE squad |
| **Customer-facing dry run** | The customer never sees a price change at cutover — verified by running the new computation against last week's live posts and confirming every customer-facing price is identical to today. | SE + CP squads |

**Exit criteria for cutover (every box must be ticked before we flip):**

- [ ] Every Ta7akum admin form, Syarah Ops mobile screen, Fleet App view, and ERP custom doctype that holds a price/cost field has been re-labelled and reviewed by its product manager.
- [ ] The deterministic VAT-mapping table (per scenario × Condition × preowned) is signed off by Product, Content, Pricing, and Finance leads.
- [ ] Backfill rehearsal in pre-prod produced **zero** unresolved outliers when compared to ERP's Standard Selling Price.
- [ ] Reconciliation job is live in pre-prod with a green "no divergence" reading for at least 7 consecutive days.
- [ ] Each squad's checklist (Section 7.4) is ticked off and counter-signed by the squad's team lead.
- [ ] Every external integration owner has confirmed in writing they are ready for the new price representation.
- [ ] The customer-facing dry-run shows zero price change for any active post.
- [ ] Customer Service has a ready-made FAQ snippet in case any customer notices anything during cutover weekend.

### 7.2 Cutover weekend (single shot)

| Time | Action | Owner |
|---|---|---|
| **Friday 22:00 KSA** | Freeze: no new posts created, no price edits accepted on any platform; Sales orders in-flight stay on the old quote (locked at order time). | All squads |
| **Friday 22:30** | Run the final backfill in production. Copies the correct without-VAT canonical value onto every active post; recalculates the customer-facing price; writes the audit log. | LO + ERP squads |
| **Saturday 00:00** | Deploy the new code to all platforms simultaneously: Ta7akum, ERPNext (syarahconnector + syarah-sales), Fleet App, Syarah Ops mobile (force update), customer-facing site (syarah_react + syarah-kmp), microservices that touch price (search-service-server reindex, payment-service config, insurance-service config). | All squads |
| **Saturday 02:00** | Reconciliation job runs the first prod sweep. Any divergence > 1 SAR triggers a Slack alert to the on-call channel. | Data Engineer + on-call |
| **Saturday 09:00** | Smoke test by Product, Content, Pricing, and Finance leads against a checklist of 30 representative posts (all 8 scenarios × condition × preowned combinations). Sign-off goes to a shared doc. | Product team |
| **Saturday 12:00** | Re-open writes (post creation, price edits, photographer mobile, Fleet App, ERP forms). The new behaviour is live for everyone. | All squads |
| **Sunday all day** | War-room: dedicated `#pricing-revamp-warroom` Slack channel staffed by one engineer per squad + one product person. Anyone who sees something off pings here first. | All squads |
| **Monday 09:00** | Daily reconciliation report sent to leadership; first stand-up to triage anything reported over the weekend. | Data Engineer + EMs |

**If anything goes seriously wrong**: a one-command rollback is available for the first 72 hours. It re-pins reads to the legacy column and reverses the deploy. Customer-facing prices remain whatever they showed during the freeze (so customers see zero change). After 72 hours the rollback option closes and we fix forward.

### 7.3 Post-cutover monitoring (first 30 days)

- **Daily reconciliation** for the first 14 days, then **weekly** thereafter.
- **War-room Slack channel** stays open for 14 days, drops to office-hours-only for another 16 days.
- **Pulse survey** at day 7, day 14, day 30 — single question: "I know what number to type and I trust the screen, 1–5."
- **Dashboard re-baseline** for Finance and Pricing — the day-1 numbers become the new normal; previous reports stay valid for historical comparison but the team agrees a new "as-of cutover" baseline.
- **One follow-up cleanup release** at day 30 covering the deferred items below.

### 7.4 Deferred-but-known cleanup (one release, ~30 days post cutover)

These items are *not* required for cutover correctness but are quick wins to be done in a single follow-up release:

- Consolidate the four overlapping "extra cost" tables in ERP into one clear pattern (the *Rate Before Tax + Taxable* pattern from Used Cars Purchase Requisition Added Costs).
- Add a `tax_rate_at_capture` value on every post so historic cars survive a future change in the KSA VAT rate.
- Move the global tax rate into a versioned history (so reports run for a past date use the rate in force then).
- Replace the "Zero VAT" / "Zero Registration" hidden flags with an explicit **VAT Status** picker (Standard 15 %, Zero-rated, Exempt) so the rare cases stop being invisible.

---

## 7.5 Affected areas across all platforms (full inventory)

This is the master list of everything that has to be touched in the cutover. **Section 7.6** then maps each item to the squad that owns it, so we can track readiness per squad.

### Ta7akum (Yii monolith — `syarah/dashboard`, `syarah/common`, `syarah/api`, `syarah/rest`)

- Cars Admin form (`views/online/_form_offer.php`, `view_offer.php`) — Selling Price, Cost, Drop Price, Profit Margin, Registration Fees, Taqeeb Customs Fee, VAT, Zero VAT, Zero Registration, Maintenance Cost, Preowned flag, Specs Template selector.
- Bulk Inventory Update screen (`views/online/update_new_cars_inventory.php`).
- Sourcing-by-Dealer screen (`views/sourcing-by-dealer/_view_by_dealer.php`).
- Returned-Car flows (`views/returned-car/update_milage.php`, `update_price.php`).
- Pricing & Finance Configuration (`views/online/price_configurations.php`, `finance_config.php`).
- Online warranties / road service / accessories configuration screens (use min/max price band against `sale_price`).
- BNPL configuration (`views/bnpl-configuration/`, `bnpl-remaining-configuration/`).
- Online Order Detail page and snapshot rows.
- Coupon Service product price screens (`couponService/views/product/*`).
- Mail templates (price-quote PDF, banks-quote PDF, finance reject email, escalation email, Saddad invoice PDF, Tamara/3arbon emails, sub-invoice PDF for dealers).
- Transformers (`MarketPostOnlineViewTransformer`, `MarketPostOnlineListTransformer`, `MarketPostOnlineExcelTransformer`, `OrderCarOnlineDetailsTransformer`, `RoadServiceTransformer`).
- `CPostOnline` model — `priceWithVat`, `priceWithoutVat`, `setSalePrice`, `getTotalVat`, `getPriceWithProfit`, `getPriceWithVatToOldPrice`, `isLowerThanSaveValue`. The `is_new && !preowned` branching in `CPostOnlineEventBeforeValidate` and `CPostOnlineEventBeforeSave`.
- `Accessories` model (`base_price_used`, `base_price_new`, `base_cost`).
- `OrderCoupon`, `OnlineFinanceOrder`, `OrderCarOnline` per-order snapshot rows.
- Sync clients (`ErpNextClientService`, `Urls` enum entries `UPDATE_SELLING_PRICE`, `update_item`, `Create_sales_invoice_net_profit`, `SELL_TRADE_*`, `UPDATE_ASKING_PRICE`).
- Async jobs (`UpdateErpWithPostData`, `PostChangeCounterJob`, auto-feed importers).
- MongoDB log of price changes (`mongo_price_discount_log`).
- Public/cron endpoints that recompute or display prices.

### ERPNext (`syarahconnector`, `syarah-sales`, `syarah-flask`)

- Used Cars Purchase Requisition + Cars + Used Cars Purchase Requisition Added Costs.
- New Cars Purchase Requisition + Requisition Items + Requisition Added Costs.
- Individual Purchase Request + Purchase Request Items.
- Estimated Price Logs (child of Individual Opportunity).
- Item doctype custom fields (`standard_rate`, `valuation_rate`, `last_purchase_rate`, `tax_code`, `is_zero_rated`, `is_exempt`, plus the car-specific `condition`, `owned`, `preowned`, `purchased_with_a_taxable_invoice`).
- `tabItem Price` rows for `price_list = 'Standard Selling'`.
- Sales Invoice / Sales Invoice Item customisations (`tax_code`, `tax_rate`, `tax_amount`, `net_amount_cost`, `taxable_amount`, `profit_margin`, `custom_profit_margin`, `revenue_breakdown`).
- Sales Order / Sales Order Item customisations (same custom fields).
- Purchase Invoice / Purchase Invoice Item customisations (`tax_amount`, `tax_rate`, `custom_costing_invoice_info`).
- Sales Invoice print format (the customer-facing tax invoice).
- Maintenance Expense / Maintenance Expenses Invoice / Spare Parts Maintenance Invoice / Spare Parts Petty Cash Accounts.
- Spare Parts Purchase Request + Items.
- Car Pricing Evaluator + Criteria + Prices + Bulk Adjustment + Log.
- Car Pricing Collection + Pricing Info.
- Item Price Suggestion + Item Price Adjustment (the auto-discount engine — its `/ 1.15` divisor goes away after cutover).
- Outward Payment Request / Customer Payment Requests / Recurring Payment Request.
- Dealer Subscription Order / Dealers Subscriptions / Item Dealer Subscription.
- Mazad Config (cost_center).
- Syarah Sales Order (`syarah-sales` app) + child Sales Car Items, Sales Payments, Pending Customer Payment, VAS Items.
- Syarah Tax Account / Syarah Tax Rule / Taxes Account / Item Tax Template / VAT Exemption Reasons.
- ZATCA Config + ZATCA e-invoicing pipeline (the `zatca_status` lifecycle on Sales Invoice).
- Sync APIs: `update_selling_price`, `update_item`, `Create_sales_invoice_net_profit`, `Ta7kum_reservation_and_cancelation`, `update_car_posting`, `add_sales_maintenance_request`, `cancel_maintenance_request`, `update_shipping_order_payment_status`.
- Sell-Trade APIs: `sell_trade_request`, `sell_trade_with_asking_price`, `book_appointment`, `cancel_pending_consignment_task`, `fetch_requests_by_mobile_number`, `update_inspection_appointment_status`.
- Reports: Item Price Suggestions Report, Price Adjustments Log, Item-Wise Cars Purchase Register, Cars Inventory, Sales Invoice Clearance Status, Cars Costing Details, Cars Maintenance Costs, Car Cost Raw, Fleet Sales Report, GP, Buying Recommendation Review.

### Fleet App (`syarahconnector/vue_apps/syarah-fleet`)

- AuctionPage.vue / AuctionCarsPage.vue — `purchase_rate`, `estimated_cost`, `estimated_selling`, `profit_` columns.
- `change_estimated_selling`, `change_estimated_cost` API endpoints in `vue_api.py`.

### Syarah Ops mobile (KMP — `syarahops`)

- `CarInformationScreen.kt` + `CarInformationViewModel.kt` (price input, validation).
- `UpdatePostBottomSheet.kt` + `ActivePostOptionsViewModel.kt` (active post price update).
- `PostInfo.kt` / `UpdatedPostItemInfo.kt` data model.
- `PhotographerPostRepositoryImpl.kt` and the `submitPost` use case.
- `PostValidationsToUserMessage.kt` (price validation messages).
- App force-update version bump so old clients are pushed to update.

### Customer-facing site (`syarah_react`, `syarah-kmp`, `syarah/api`, `syarah/newapi`)

- Car Detail page price section (`PriceSectionDataRemote.text_with_vat`).
- Search results / Deal pages — sort by price, filter by price band.
- Finance calculator on the syarah.com finance tab.
- BNPL summary lines (Tabby — `sale_price / 12`; Tamara — `model->vat`).
- "Sell My Car" form (entry point for Scenarios 2, 3, 5, 6).

### Microservices (`/syarah/microservices`)

- **search-service-server** (Typesense) — re-index every active post with the new canonical price.
- **payment-service** (Moyasar / NestJS) — verify amount-with-VAT pass-through still matches.
- **insurance-service** (Yasmina) — verify the price field sent in quote requests matches the new contract.
- **inspections-service** — read-only of `post.sale_price` for display, confirm still works.
- **esignature-service** — verify contract amount fields still match.
- **multimedia-extractor-ai**, **shortner-service**, **image-resizer-service**, **notifications-service**, **call-forwarding-service** — confirmed unaffected, but include in the regression sweep.

### Mazad (`auction-system`)

- Confirm bid prices, deposit amounts, and the Mazad-ID-linked Sales Invoice still reconcile after cutover. Mazad's own bid-side logic is out of scope, but the link from a winning bid → Sales Invoice → Ta7akum Order ID must still hold.

### External integrations

- **ZATCA** — confirm the Sales Invoice XML still computes the correct VAT amount (the totals come from Sales Invoice line items, which already work in net + tax).
- **Saddad** — payment invoice generator currently reads `base_price`; needs to switch to canonical without-VAT.
- **Moyasar** — receives the with-VAT total at order time; unchanged but verify.
- **Tabby / Tamara** — receive the with-VAT total in the BNPL ping; unchanged but verify.
- **Arib** — finance-application payload includes car price; verify mapping.
- **Yasmina** — insurance quote payload includes car price; verify mapping.
- **Five9 / Maqsam** — call recordings linked to orders; unaffected.
- **Freshdesk** — ticket-to-order linkage; unaffected.
- **Mojaz / Dhamen** — separate fee structures; unaffected.
- **Infobip / Rasan / Firebase** — messaging; unaffected.
- **Looker / Mixpanel / Jitsu / PostHog / Clarity** — analytics; price events need to be re-baselined.

### Reports & dashboards (the "downstream" of price)

- Looker dashboards for Sales, Pricing, Finance, Operations.
- KPIs Report Data + KPIs Old Data.
- Sales Funnel, Customer Acquisition & Loyalty, Inactive Customers, Sales Person Summary.
- Cars Inventory Locations, Inventory Report, Purchased Cars Pending Shipping.
- Buying Recommendation Review.
- Syarah Balance Sheet, Syarah P&L, Consolidated Financial Statement, GP report.
- Fleet Sales Report.
- Item-Wise Cars Purchase Register.

---

## 7.6 Cross-squad coordination checklist

> Use this section in the kickoff meeting. Every squad lead signs off on their column before the cutover proceeds. **Engineering Managers (Amin Shouman for SE+CP, Firas Al-Tunsi for LO+ERP+ERP_IR)** are accountable for collecting their teams' sign-offs.

### CP squad — Ehab AL-amawi (reports to Amin Shouman)

> **Owns**: Ta7akum content modules, Syarah Ops mobile app, Content Dashboard.

- [ ] Cars Admin form `_form_offer.php` re-labelled (Selling Price, Cost, Drop Price, Preowned, Maintenance Cost).
- [ ] Bulk Inventory Update grid switched to canonical without-VAT column.
- [ ] Sourcing-by-Dealer screen has explicit "(without VAT)" supplier-price label.
- [ ] Specs Template flow (Scenario 8) tested — Selling Price entered without-VAT, Cost stays at 0.
- [ ] Photographer mobile screen re-labelled "Price (with VAT)" with read-only "Without VAT" preview line. Force-update bump shipped.
- [ ] Update Active Post bottom sheet tested.
- [ ] Inspection module on mobile confirmed unchanged (no price input there — verified).
- [ ] Content Dashboard configurations (specs templates, inspection categories) untouched.
- [ ] Returned-car flows (`update_milage`, `update_price`) tested.
- [ ] All transformers (`MarketPostOnlineViewTransformer` and siblings) emit consistent without-VAT/with-VAT pairs.

### SE squad — Ahmad Marzouq (reports to Amin Shouman)

> **Owns**: syarah.com, KMP customer mobile app, Mazad (engineering), microservices.

- [ ] Customer-facing Car Detail page shows the same price as today for every active post (regression).
- [ ] Search-service Typesense re-index runs cleanly on cutover weekend; no posts go missing.
- [ ] Finance calculator on syarah.com produces the same monthly numbers as today.
- [ ] BNPL (Tabby, Tamara) ping payloads checked.
- [ ] Insurance-service Yasmina quote payload checked.
- [ ] Payment-service Moyasar amount pass-through checked.
- [ ] Sell-My-Car form on syarah.com tested (entry point for Scenarios 2, 3, 5, 6).
- [ ] KMP mobile app price-section data model re-baselined.
- [ ] Mazad bid-side flows confirmed not broken (coordinate with Obay Al-Safadi).

### LO squad — Abdallah Al-Sayed (reports to Firas Al-Tunsi)

> **Owns**: Ta7akum order & lead management, sales workflows. **Highest blast-radius squad**: every customer order flows through here.

- [ ] Online Order Detail snapshot rows match today's values for in-flight orders (no retroactive change).
- [ ] New cash-order creation: total = without-VAT × 1.15 + fees + add-ons. Verified for 5 representative active posts × 8 scenarios.
- [ ] New finance-order creation: same verification + Saddad invoice generator switched to canonical.
- [ ] Coupon application produces the same discount amount as today (`order_coupon.total_price` and `total_price_with_vat`).
- [ ] Returned-order VAT roll-up still correct.
- [ ] Saddad invoice generator updated.
- [ ] Arib finance-application payload checked.
- [ ] Customer Service has access to the "in-flight order is locked at order time" FAQ.

### ERP squad — Loubna Abu Hasna (reports to Firas Al-Tunsi)

> **Owns**: ERPNext operations modules.

- [ ] All custom doctypes (Used/New Cars Purchase Requisition, Cars child, Added Costs children, Sales Invoice/Order custom fields, Purchase Invoice custom fields) re-labelled with explicit "(without VAT)".
- [ ] `update_selling_price`, `update_item`, `Create_sales_invoice_net_profit` API contracts updated; Ta7akum-side callers updated to match.
- [ ] Item Price Adjustment auto-discount engine: `/ 1.15` divisor removed; the Suggested Selling Price input is itself now without VAT.
- [ ] Maintenance Expense / Maintenance Expenses Invoice / Spare Parts Maintenance Invoice unchanged in semantics, labels updated.
- [ ] Sales Invoice ZATCA submission verified end-to-end (one test invoice cleared in pre-prod).
- [ ] Sales Invoice print format produces identical totals as today.
- [ ] Reports (Item Price Suggestions Report, Price Adjustments Log, Item-Wise Cars Purchase Register, Cars Costing Details, GP, Fleet Sales) re-baselined.
- [ ] Fleet App (`syarah-fleet` Vue) re-labelled and `change_estimated_selling`/`change_estimated_cost` payloads updated.

### ERP_IR squad — Munis Bani Fawaz (reports to Firas Al-Tunsi)

> **Owns**: ERPNext individual sourcing — Scenarios 2, 3, 5, 6.

- [ ] Individual Purchase Request + Purchase Request Items re-labelled and tested for Scenarios 2 and 3.
- [ ] Estimated Price Logs re-labelled (Asking Price / Offer Price get explicit "(without VAT)").
- [ ] Sell-Trade APIs (`sell_trade_request`, `sell_trade_with_asking_price`, `book_appointment`, `cancel_pending_consignment_task`) updated.
- [ ] Verified that Scenarios 5 and 6 (consigned individuals — list without purchase) do **not** create a Purchase Request — only a post + Estimated Price Logs entries.
- [ ] Inspector recommendation flow into Estimated Price Logs verified.
- [ ] Bank-account fields and IBAN validation untouched.

### Mazad — Obay Al-Safadi

> **Owns**: Mazad platform.

- [ ] Auction-side bidding logic confirmed not broken by the price-representation change.
- [ ] Winning-bid → Sales Invoice → Ta7akum Order ID linkage verified.
- [ ] Mazad-ID-tagged Sales Invoices reconcile correctly.
- [ ] Bid deposits and refund flows verified.
- [ ] Decision: out-of-scope items in Mazad that should be added to a follow-up audit are listed and signed off.

### Data Engineer — Karim Aldeek (reports to Shadi AlSayed)

> **Owns**: cross-team data engineering, the reconciliation report, dashboard re-baselining.

- [ ] Reconciliation report (canonical × 1.15 vs. customer-facing) green for 7 consecutive days in pre-prod.
- [ ] Dashboard re-baseline plan documented, agreed with Finance and Pricing leads.
- [ ] Looker / KPIs Report Data / GP report queries re-pointed to the canonical column.
- [ ] Mixpanel / Jitsu / PostHog / Clarity price-event schema updated.
- [ ] Historical reports remain runnable on pre-cutover dates (the `tax_rate_at_capture` follow-up handles long-term VAT-rate changes).

### Product Director — Mohammad Al-Rekabat (reports to Shadi AlSayed)

> **Owns**: cross-PM coordination.

- [ ] Each PM (Rizik, Awad, Lina, Johary, Marwa) has signed off on their squad's checklist.
- [ ] Communications calendar (week −4 → cutover → week +4) executed on schedule.
- [ ] Customer Service has the FAQ snippet ready.
- [ ] Sales leadership briefed and aware of the freeze window.
- [ ] Finance leadership briefed and aware of the dashboard re-baseline.

### Engineering Managers — Amin Shouman (SE + CP) & Firas Al-Tunsi (LO + ERP + ERP_IR)

- [ ] All squad checklists collected, ticked, counter-signed by the team lead.
- [ ] On-call rotation for cutover weekend agreed and communicated.
- [ ] Rollback drill executed at least once in pre-prod.
- [ ] CPTO (Shadi AlSayed) has the green-light report.

### Business teams (consulted, not blocking — but their sign-off is required)

- [ ] **Content** (Ahmad Rabei, Inspection lead Kassas, Photography lead Motaz) — workflow walk-through done; FAQ added to the team's Confluence.
- [ ] **Sales** (Abu Rayyan, Ibrahim Khadra, Abu Shafi) — each team has the single-page "what changes for you" sheet and confirmed they've reviewed it.
- [ ] **Pricing & Procurement** (Fadi Tellawi) — Fleet App walk-through done.
- [ ] **Accounting & Finance** (Murad Khan) — dashboard re-baseline session scheduled with Karim.
- [ ] **Workshop** (Ahmad Zahran) — informed by email that nothing changes for them.
- [ ] **Marketing** (Ayman) — informed of the freeze window in case of campaign launches.
- [ ] **SEO** (Yousef Masaeed) — informed; no schema change expected.
- [ ] **Customer Service** (Taimour) — has the FAQ snippet and freeze-window heads-up.
- [ ] **Logistics** & **Warehouse** — informed; no functional change.

---

## 8. How we onboard the users (the change-management plan)

### 8.1 Communication timeline

| Week | Audience | What they get |
|---|---|---|
| **−4** (a month before Phase 0) | Leadership, Heads of Content, ERP, Sales, Workshop, Procurement | One-pager with the problem statement and the rollout calendar. 60-min Q&A. |
| **−3** | All affected teams | Email + Slack post. Link to this guide. Sign-up form for the live demo sessions. |
| **−2** | Each team separately | Live demo (30 min) tailored to that team's screens. Recording posted. |
| **−1** | All affected teams | Reminder email with the exact go-live date and time. |
| **0** (Phase 0 ships) | Everyone | The new badge appears on screens. "Help" link beside the badge opens this guide. |
| **+2 weeks** | Everyone | Pulse survey: "Does the badge match what you expected?" |
| Ongoing | Pricing & Content leads | Weekly review of the badge feedback. |

### 8.2 Training matrix — what each role learns

| Role | What they need to learn | Format |
|---|---|---|
| **Content Team / Moderators** | (1) The new "Price (without VAT)" box on the Cars Admin form. (2) How the live preview works. (3) What changes for the Bulk Inventory grid. (4) The Used → New condition flip no longer changes the customer-facing price. (5) The Specs Template post-creation flow for Scenario 8 (Consigned Commercial New) — they own that flow end-to-end. (6) For Scenario 7 (Consigned Commercial Used), the Selling Price edits and the dealer purchase-price negotiation now both run on a clearly-labelled without-VAT field. | 30-min live demo + 2-page job aid + 5-min recap video. |
| **New Cars Sales** | Same as Content Team on the new "Price (without VAT)" box behaviour. **Note: post creation for Scenario 8 sits with the Content team, not Sales.** Sales' role is on the commercial side (supplier relationships, order fulfilment) — they should still understand the new field convention so they can read posts and reports correctly. | Same. |
| **Photographers** (Syarah Ops mobile) | (1) The new mobile Price field labelled "without VAT". (2) The live "with VAT" preview line. (3) How to handle a seller who gives an "I want X with VAT" number — *just type the without-VAT figure; the app shows you the gross live*. | In-app walkthrough on first launch + 5-min video pushed to all photographers' phones. |
| **Inspectors** (Syarah Ops mobile) | Mostly unchanged — they don't enter the seller-facing price. New: the "buy recommendation" price they suggest is also entered without VAT; the with-VAT preview shows next to it. | 5-min video. |
| **Pricing Evaluators** (Fleet App + Ta7akum) | (1) The new "Selling Rate (without VAT)" + "Purchase Rate (without VAT)" labels on the Fleet App auction grid and the requisition forms. (2) The taxable-aware Added Costs pattern is now everywhere. (3) The market-value tools in Car Pricing Evaluator stay as-is, but get the explicit "without VAT" label. (4) Estimated Price Logs gets the same label. | 30-min live demo + 1-page cheat sheet. |
| **Sales Agents** (Ta7akum) | Mostly unchanged — they sit on the customer-facing side, and the customer still sees the with-VAT number. The change is invisible to them, but they should know it's happening so they can answer customer questions. | Email + 10-min video. |
| **Finance / Accounting** (mostly read-only on ERP, day-to-day in Ta7akum) | Two changes: (1) the source of the Standard Selling Price for cars is now Ta7akum's without-VAT field directly, and ERP no longer needs the divide-by-1.15 hop. (2) Profit reports are now consistent across cars. They should re-baseline their dashboards to the new numbers. | 60-min working session with the dev team. |
| **Procurement** (Fleet App) | The auction grid on the Fleet App gets the "without VAT" label on Purchase Rate / Selling Rate. Behaviour unchanged. | 15-min walkthrough at a regular standup. |
| **New Cars Sourcing** (Ta7akum) | Same as Procurement, but specifically on the Specs Template path used for Scenario 8 and the stock-only flow used for Scenario 4B. The Sourcing-by-Dealer screen gets a clear "(without VAT)" label on supplier prices. | 15-min walkthrough. |
| **Workshop** (ERP) | Maintenance Expense rows and Spare Parts costs continue to flow from Purchase Invoice; no change in their day-to-day. | Email only. |

### 8.3 Job aids (one-pagers we will produce)

1. **"What goes in the Price box?"** — for Content Team / New Cars Sales. Big screenshot, one example per scenario.
2. **"What goes in the Price box?"** — for Syarah Ops Photographers. Mobile screenshot, two examples (private seller, commercial dealer).
3. **"Where do prices live in ERP?"** — for Pricing Evaluators. Side-by-side of old labels vs. new labels.
4. **"Reading the Profit Report after the revamp"** — for Finance. Shows the new column definitions.
5. **"Customer FAQs"** — for the call-centre, in case any customer notices a transient price change during the rollout.

### 8.4 Support during rollout

- **Dedicated Slack channel** (e.g. `#pricing-revamp`) staffed by one developer + one product person during business hours for the first two weeks of each phase.
- **Office hours**: 30-minute drop-in slot every other day, first month after each cutover.
- **In-app contextual help**: every renamed box has a small "ⓘ" icon that shows a 1-paragraph explanation when hovered/tapped.
- **Tooltip rollback**: if a user hovers a box and the description disagrees with what they expected, a "Report this" button files a ticket in one click.

### 8.5 Rollback plan (in case something goes seriously wrong)

- The legacy Price box stays read-only but **present** for the entire two-month gap between Phase 2 and Phase 3. If we see a major problem we can reverse to dual-write within a sprint without re-training.
- A weekly reconciliation report (already built for Phase 0) compares the new without-VAT field × 1.15 to the customer-facing Selling Price. If divergence > 1 SAR on more than 1 % of active posts, the team pauses the rollout and investigates.
- Customer orders in flight at the moment of cutover are **always** quoted at the price they saw at order time — no retroactive change.

### 8.6 Success metrics

- **Zero divergence** between Ta7akum's customer-facing Selling Price and ERP's Standard Selling Price × 1.15, measured weekly, for cars active for more than 7 days.
- **No surprise price-change tickets** (≤ 1 / month) filed by Content or Sales after Phase 2.
- **Team confidence survey** (one question, "I know what number to type and I trust the screen", 1–5 scale) climbs from today's baseline to ≥ 4.5/5 by 60 days post Phase 2.
- **Profit-margin reports** stop oscillating by ±15 % at random for slices that should be homogeneous (e.g. "all 2023 Toyotas in Riyadh").

---

## 9. Frequently asked questions

**Q1 — Does this change what the customer pays?**
No. The customer always sees the with-VAT price. We're only changing how *we* enter and store the number internally. The customer experience is untouched.

**Q2 — What happens to orders that are in progress when the cutover happens?**
Nothing. Once an order is placed, the price is locked. The cutover only affects how *new* posts and *new* edits are entered.

**Q3 — Will the system still let me enter VAT-exempt prices?**
Yes. The "VAT Status" picker on every post will offer Standard 15 %, Zero-rated, and Exempt. The without-VAT number is the same; only the multiplier changes.

**Q4 — What if a seller insists on giving me a "with VAT" number?**
Just enter the without-VAT version. The mobile app and the admin screens will show you the with-VAT preview live, so you can confirm with the seller in real time that the gross matches what they expect.

**Q5 — Will my old reports still work?**
The numeric values in your existing reports won't change retroactively (we don't rewrite history). But going forward, every report uses the new, consistent definition. We'll re-baseline dashboards together with Finance during the cutover sprint.

**Q6 — Why don't we just keep the system as-is and tell people the rule verbally?**
That's been the de-facto approach for years and it hasn't worked. Different teams have different mental models, the rule changes when a Used → New flip happens, and new joiners have to be told the trick. Making the rule explicit *in the system itself* is cheaper than re-training every six months.

**Q7 — What about cars currently in inventory?**
A one-time backfill runs over the weekend before Phase 2 cutover. For each active post, it stores the correct without-VAT number into the new box. Outliers (where the math doesn't reconcile) get a manual review by the Pricing team during a 1-week sweep. Nothing about the *displayed* customer price changes during this sweep.

**Q8 — Will the developer team need to retrain too?**
Yes — the technical companion to this guide ([`pricing-cost-fields-audit.md`](./pricing-cost-fields-audit.md)) walks them through every database field, every screen, and every behind-the-scenes calculation that needs to change. Engineering will run their own dry-run in QA before each phase.

**Q9 — What about Mazad (auctions)?**
This revamp touches Ta7akum, ERPNext, and Syarah Ops. Mazad's bid-side and deposit logic carry their own price flow that's outside this scope. After we ship Phase 3, a follow-up mini-audit will extend the same conventions to Mazad.

**Q10 — Where do I send feedback or report a problem?**
The dedicated `#pricing-revamp` Slack channel during the rollout, then the standard product feedback channel after Phase 3 closes. Every box on every screen has an in-context "Report" link too.

---

## 10. Quick-reference card — what each team will do differently

| Team | Today | After the revamp |
|---|---|---|
| **Content / Moderators** | Type a Price into a box labelled "without VAT or other fees" — but the system flips meaning behind the scenes for Used cars. **Also create posts for Scenario 8 (Consigned Commercial New) from the Specs Template, edit the Selling Price for Scenario 7 (Consigned Commercial Used), and negotiate purchase prices with dealers.** | Type the **without-VAT** price; see the with-VAT total live. The Used/New flip no longer silently changes the customer price. Same Scenario 7/8 ownership, but with one consistent field convention. |
| **New Cars Sales** | Read posts and run the commercial side (supplier relationships, order fulfilment); no post-creation responsibility for Scenario 8 (that sits with Content). | Unchanged role; just the field convention is now consistent across the posts they read. |
| **Photographers** (mobile) | Single un-labelled "السعر / Price" box; no preview. | "Price (without VAT)" labelled clearly; live "With VAT" line below it. |
| **Inspectors** (mobile) | Submit a buy recommendation with a suggested price; no VAT label. | Same flow with explicit "without VAT" label. |
| **Pricing Evaluators** (Fleet App + Ta7akum) | Purchase Rate / Selling Rate / Estimated Cost — no VAT markers, mostly typed in the Fleet App. | All re-labelled with "(without VAT)". Added-Costs pattern (Rate Before Tax + Taxable) generalised everywhere. |
| **Sales Agents** (Ta7akum) | See the customer-facing (with-VAT) totals. | Unchanged. |
| **Finance / Accounting** | Profit reports occasionally inconsistent at ±15 %. | One single definition of "selling price" across Ta7akum and ERP. Profit reports stable. |
| **Procurement** (Fleet App) | Purchase Rate has no VAT marker. | "Purchase Rate (without VAT)" labelled. |
| **New Cars Sourcing** (Ta7akum) | Adds new cars as stock + Specs Templates; Sourcing-by-Dealer captures supplier prices without VAT label. | All boxes (stock cost, Sourcing-by-Dealer supplier price) get "(without VAT)" label. |
| **Workshop** (ERP) | Cost numbers flow from Purchase Invoices. | Unchanged. |

---

*Generated 2026-05-06. Companion to [`vehicle-lifecycle.md`](./vehicle-lifecycle.md) and [`pricing-cost-fields-audit.md`](./pricing-cost-fields-audit.md). For corrections or additions, edit this file and notify the Product team.*
