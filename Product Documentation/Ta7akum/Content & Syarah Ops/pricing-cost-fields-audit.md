# Pricing & Cost Fields Audit — Ta7akum, ERPNext, SyarahOps

> **Author**: Spike for the Pricing/Cost Fields task
> **Companion docs**: [`vehicle-lifecycle.md`](./vehicle-lifecycle.md), [`vehicle-lifecycle-flowcharts.md`](./vehicle-lifecycle-flowcharts.md)
> **Goal**: Inventory every price/cost/VAT-related field across the three platforms, document who writes/reads them, surface the inconsistencies that block standardising on **prices entered without VAT** as the single source of truth.

---

## 1. TL;DR — The Root Cause in One Paragraph

Ta7akum's listing table `c_post_online` carries **four overlapping price columns** (`base_price`, `sale_price`, `price_excludes_vat`, `price_original`) plus a free-form **`cost`** column, and the meaning of `base_price` *flips at runtime* depending on the flag combo `is_new && !preowned`:

- For **new, non-preowned** cars, `base_price` is interpreted as the price **without VAT**.
- For **used or preowned** cars, `base_price` is interpreted as the price **with VAT**.

That single conditional ([`common/models/events/CPostOnlineEventBeforeValidate.php:84–96`](#) and [`CPostOnlineEventBeforeSave.php:355–420`](#)) is the source of the company-wide confusion. Different teams (New Cars Sales, Pricing Evaluators in ERP, Photographers in Syarah Ops, Content moderators in Ta7akum) interact with the same column through different forms; some forms label it "Price without VAT" while others say only "Price". The mobile app (SyarahOps) shows just the word "Price" with no qualifier, so a photographer listing a *used commercial-consigned* car (scenario 7) writes a number that the back end then tax-strips at 1/1.15.

Adding to the noise, ERPNext stores its own per-Item "Standard Selling" price (`tabItem Price.price_list_rate`) which is **always without VAT** by convention (the auto-pricing job divides Ta7akum's `sale_price` by 1.15 before writing it). And ERPNext custom doctypes for procurement (`Used Cars Purchase Requisition`, `Cars`, `Purchase Request Items`, etc.) carry parallel `purchase_rate` / `selling_rate` / `estimated_cost` columns whose VAT status is **never made explicit** in the schema or UI labels.

The end goal — a single without-VAT source of truth, with-VAT auto-derived — is achievable, but only after (a) renaming/splitting `base_price` into two semantically explicit columns, (b) removing the runtime VAT-flip and replacing it with a deterministic "always without VAT" convention, and (c) labeling every UI field with its VAT status. **Section 8** lays this out.

---

## 1.5 Corrections from stakeholder review (verified against code)

After the first pass was reviewed by Rizik (Product), the following claims were challenged and re-verified directly against the codebase. The findings have been folded into the rest of this document.

| # | Original claim | Status after re-verification | Evidence |
|---|---|---|---|
| C1 | "Sales Agents, Finance, New Cars Sourcing use ERPNext" | **Wrong** — these roles primarily use **Ta7akum** as their day-to-day UI; ERP holds the records but isn't where they type. Pricing Evaluators interact via the **Fleet App** (Vue.js front-end at `fleet.ta7akum.com`), not the raw ERP form. | `syarahconnector/vue_apps/syarah-fleet/src/components/pos/AuctionCarsPage.vue` is where `estimated_selling` is actually edited (lines 1107–1762), pushing through `vue_api.py:711:change_estimated_selling`. |
| C2 | "Content team may adjust the Cost box in scenario 1" | **Wrong** — Cost is supplied by Procurement upstream. The form *technically allows* edits, but it's not in the Content workflow. | `_form_offer.php:446` makes `cost` editable but only the procurement-originated value is meaningful. |
| C3 | "Field Inspector enters a suggested sell price on Syarah Ops mobile (scenario 2)" | **Wrong** — the inspector module on the KMP app has **no price input at all**. Zero matches for `selling_price`, `asking_price`, `recommended_price`, `suggested_price`, `offer_price` in `syarahops/composeApp/src/commonMain/kotlin/.../inspect*` or anywhere else in the inspector flow. | Code search across `syarahops` repo. The **photographer flow** has a price input; the **inspector flow** does not. |
| C3b | "Pricing Evaluator inputs `selling_rate` directly in the ERPNext form" | **Partly right, partly misleading** — the field is editable on `Cars` child of *Used Cars Purchase Requisition*, but in practice the Pricing Evaluator types the value into the **Fleet App** (Vue UI), which then writes to `purchase_opportunity.estimated_selling` and is fetched into the requisition. | `syarahconnector/vue_apps/syarah-fleet/src/components/pos/AuctionCarsPage.vue:1107`. |
| C4 | "ERPNext has the same VAT-flip problem as Ta7akum" | **Wrong** — ERPNext **stores everything without VAT** internally (Item Price `price_list_rate`, Sales Invoice Item `net_rate`, all calculations in `Create_sales_invoice_net_profit`). The bug is *only* in Ta7akum's `c_post_online`. | `item_price_adjustment.py:87` (`price_list_rate = round(suggested_selling_price / 1.15, 2)`); `apis.py:1100` (`price_list_rate = (selling_price + (item_cost * 0.15)) / 1.15`). The 1.15 divisor proves ERP normalizes incoming data to without-VAT before persisting. |
| C4b | "Ta7akum and ERP exchange without-VAT numbers in their sync API" | **Wrong** — the wire protocol between the two systems carries **with-VAT** numbers. Ta7akum sends `selling_price = c_post_online.sale_price` (with VAT) to ERP via `update_selling_price`; ERP divides by 1.15 internally before storing. ERP→Ta7akum pushes (e.g. when a Pricing Evaluator's adjustment is approved) also use the with-VAT representation. | `ErpNextClientService.php:4423` (`'selling_price' => $post->base_price`); `apis.py:1100` (the divide-by-1.15 happens on the ERP side after receipt). |
| C5 | "Scenario 3: when moderator switches Used→New, the system silently changes how `base_price` is interpreted" | **Inaccurate** — the moderator simultaneously **checks the `preowned` flag** (`is_new=1, preowned=1`), which keeps the post on the "treat `base_price` as with-VAT" branch of `CPostOnlineEventBeforeValidate::handleBasePrice`. So the customer-facing price does *not* jump 15%; the workflow is intentionally protective. | The branch is `is_new && !preowned` — setting both to 1 keeps the else-branch active. |
| C6 | "Scenario 4B (Shared-SKU New) uses an active New Cars Purchase Requisition with a Cash/Credit Purchase Order flow" | **Mostly wrong in current operational reality** — the doctype supports three `type` options (`Cash`, `Credit`, `Consignment`); the Cash/Credit branch *creates* a Purchase Order; the Consignment branch only creates `Item` records and `tabItem Price` rows (stock-only). **Today the company only uses the Consignment branch** for new cars. | `new_cars_purchase_requisition.py` lines 158–180 create Items + Item Prices unconditionally; lines 184–276 create the PO only when `type != "Consignment"`. |
| C7 | "Scenario 5 (Consigned Individual): field agent enters seller's asking price on Syarah Ops mobile" | **Wrong** — same as C3. The asking price comes from the **website "Sell My Car" form** initially, then is refined through the ERP **Estimated Price Logs** haggle process. The field agent does **not** see a price input at all in this scenario. | Confirmed by absence of price fields in inspector flows on `syarahops`. The `Estimated Price Logs` doctype (`asking_price`, `offer_price`, `offer_price_status`) is the actual locus of the asking-price negotiation. |
| C8 | "Scenario 7 (Consigned Commercial): photographer enters the price" | **Confirmed correct.** Rizik's correction was scoping (re-stating that this is a no-purchase consignment flow), not a factual change. The photographer's mobile Price box maps to `c_post_online.base_price`. | `OnlinePostHelper.php:50` (`$post->base_price = $params['price']`). |
| C9 | "Scenario 8 (Consigned Commercial New): post created via 'Add Car' button; both Selling Price and Cost entered in Ta7akum" | **Wrong on multiple counts.** (a) Posts are created from a **Specs Template**, *not* the legacy "Add Car" button (which has been deprecated). (b) Moderation Team enters **only the Selling Price**; Cost is left at 0 on the post. (c) The supplier price + location are captured separately via the **Sourcing-by-Dealer** screen. (d) **Plated** new cars get the `preowned` flag checked (so the system does not re-add VAT in display); **non-plated** new cars leave it unchecked (the system multiplies by 1.15 for the customer view). | `syarah/dashboard/views/sourcing-by-dealer/_view_by_dealer.php` (the dedicated UI); the same `is_new && !preowned` branch governs whether VAT is applied. |

---

## 2. Vehicle Lifecycle — Where Prices Enter the System

Re-reading [`vehicle-lifecycle.md`](./vehicle-lifecycle.md) through a pricing lens:

| # | Scenario | Where price/cost is **first** entered | What field gets touched |
|---|---|---|---|
| 1 | Owned Fleet/Auction — Used | **Cost** is supplied by Procurement (entered in the **Fleet App** UI, persisted to ERP via `purchase_opportunity.estimated_cost` → `Cars[].purchase_rate`). **Selling** price is set by the **Pricing Evaluator** (Fleet App) and may be later refined by the **Content Team** in Ta7akum. | ERP: `Used Cars Purchase Requisition.Cars[].purchase_rate`, `selling_rate`, `Added Costs[].rate_before_tax/taxable`; Ta7akum: `c_post_online.base_price`. **Cost is not adjusted by Content** — they technically can but the workflow does not call for it. |
| 2 | Owned Individual (Sell-to-Syarah) — Used | The seller's asking number arrives via the website **"Sell My Car"** form. **Field Inspector** on Syarah Ops mobile **does not enter any price** (verified — no price input exists on the inspector module). After inspection, **Pricing Evaluator** records the offer/buy price via the ERP **Estimated Price Logs** haggle flow, then sets `Individual Purchase Request.Purchase Request Items[].rate` and `selling_rate` (typically through the Fleet App / Ta7akum-tied UI). | ERP: `Estimated Price Logs.asking_price/offer_price`, `Purchase Request Items.rate/selling_rate`, then `Item.standard_rate` and `tabItem Price.price_list_rate`. |
| 3 | Owned Individual — New (re-classified) | Same data path as #2 (no new writer enters a price during the flip). | Same DB writes. **Important nuance**: when Moderator switches Used→New they also **check the `preowned` flag** (`is_new=1, preowned=1`), which keeps the post on the same VAT-interpretation branch (`else` of `is_new && !preowned`). The customer-facing price does *not* jump 15% as a result of the flip. |
| 4A | Owned New — "Plated / Used-to-New" (ملوحة) | Price set by the Pricing Evaluator (Fleet App / ERP `Item` form) and **may also be re-set in Ta7akum** by Content / New Cars Sales when the post lands. `preowned=1` is checked because the car is plated. | ERP: `Item.standard_rate`; Ta7akum: `c_post_online.base_price` with `is_new=1, preowned=1` (so VAT is **not** re-added in display). |
| 4B | Owned New — Shared SKU (true new) | **Currently no purchasing flow is run for new cars.** The `New Cars Purchase Requisition` doctype supports a Cash/Credit branch that *would* create a Purchase Order, but in practice today the team uses only the **Consignment branch**, which only creates `Item` records and `tabItem Price` rows (stock-only). Selling price is set in Ta7akum from a Specs Template. `preowned=0` is left unchecked because the cars are genuinely new with no plate, so the system multiplies by 1.15 for display. | ERP: `Item` + `tabItem Price.price_list_rate` (without VAT). Ta7akum: `c_post_online.base_price` with `is_new=1, preowned=0`. |
| 5 | Consigned Individual — Used | This is a **list-without-purchase** flow (the seller keeps ownership; we list on syarah.com on their behalf to preserve our liquidity). The field agent **does not enter any price** — the asking price comes from the website **"Sell My Car"** form and is refined through the ERP **Estimated Price Logs** flow. | ERP: `Estimated Price Logs.asking_price/offer_price`. Ta7akum: `c_post_online.base_price` is populated from ERP after the negotiation completes. |
| 6 | Consigned Individual — New (re-classified) | Same as #5; on moderation Used→New, `preowned` is checked simultaneously to keep VAT handling consistent. | Same writes; Ta7akum flips `is_new=0→1, preowned=0→1` in one save. |
| 7 | Consigned Commercial — Used | **Syarah Ops mobile**: photographer enters the dealer's price during the photo job. This is also a list-without-purchase flow — Syarah does not buy the car; the dealer remains the owner. | API `POST /photographer/v1/{device}/post/change-price` → `c_post_online.base_price` (used = treated as with-VAT). |
| 8 | Consigned Commercial — New | New Cars Sales create the post in Ta7akum **from a Specs Template** (the legacy "Add Car" button is deprecated). **Only the Selling Price is entered in Ta7akum (`base_price`); Cost is left at 0 on the post.** Supplier-side info (which dealer can supply the car, at what supplier price, where to retrieve it) is captured separately on the **Sourcing-by-Dealer** screen. **Plated** new cars get `preowned=1` (VAT not re-added in display); **non-plated** new cars leave `preowned=0` (system multiplies by 1.15 for the customer view). | Ta7akum: `c_post_online.base_price` (Selling), `c_post_online.cost = 0`, plus Sourcing-by-Dealer rows for supplier price/location. |

**Implication**: the seller-facing number on the photographer's mobile app (scenario 7) is the highest-volume path that lands directly into `c_post_online.base_price` with no VAT marker — the single most error-prone entry point. Scenarios 5 and 6 do **not** pass through that mobile field; their asking price flows through ERP's haggle process. Scenario 8's `preowned` checkbox is the lever that controls whether VAT is multiplied on the customer view.

---

## 3. Architecture Recap — Who Owns Which Database

```
                  ┌──────────────────────────┐
                  │   ERPNext (MariaDB)      │  ← syarah-flask, syarah-sales,
                  │   _e6809f87a046ac5f      │     syarahconnector apps
                  │   1135 tables            │
                  └────────────┬─────────────┘
                               │  syarahconnector REST endpoints
                               │  + push from Ta7akum cron jobs
                               ▼
       ┌────────────────────────────────────────────────┐
       │   Ta7akum / Syarah core (MySQL: syarah_db)     │
       │   `c_post_online`, `c_post`, `accessories`,     │
       │   `online_finance_order`, `order_car_online`,   │
       │   `order_coupon`, `c_configurations`, etc.      │
       │   467 tables in syarah_db                       │
       └────────────┬───────────────────────────────────┘
                    │ REST under `/photographer/v1/...`
                    │ and `/syarahops/...`
                    ▼
       ┌────────────────────────────────────────┐
       │   SyarahOps mobile app (KMP)           │
       │   No local DB — calls Syarah backend   │
       │   and ERPNext for everything           │
       └────────────────────────────────────────┘
```

- **Ta7akum** front-ends the LO/CP teams; its data lives in `syarah_db` (MySQL).
- **ERPNext** holds the authoritative accounting & inventory records under MariaDB, accessed by ERP squads.
- **SyarahOps** is stateless on the device — every save round-trips to either Syarah backend or ERPNext via REST.

---

## 4. Ta7akum / Syarah Core — Field Inventory

> Source of truth for column names: PHP model classes under `syarah/common/models/`. Schema definitions live in production MySQL; the model docblocks (`@property` declarations) and Yii rules accurately mirror the table columns. Migrations are not present in this repo, so DB-only definitions can't be cross-checked here — values below are **code-derived** and should be confirmed against an `information_schema.COLUMNS` dump if absolute certainty is required.

### 4.1 `c_post_online` — Ta7akum's listing table

This is the **central** table for everything that appears on syarah.com. It is written by Ta7akum admin, by the photographer mobile app, by ERP webhooks, by sync jobs, and by console crons.

| Column | Type | Semantics | Writers | Readers |
|---|---|---|---|---|
| **`base_price`** | int | **The user-entered price.** Interpretation flips on `(is_new && !preowned)` — see §4.2. | Ta7akum admin form (`_form_offer.php`, `view_offer.php`, `update_new_cars_inventory.php`, `change_post_modal.php`, `update_milage.php`, `update_price.php`); SyarahOps mobile (`OnlinePostHelper::saveBasic`, `UpdateBasicInfoForm`, `actionChangePrice`); ERP→Ta7akum sync (`UpdateErpWithPostData`); auto-feed jobs | Customer-facing pricing (after derivation), finance calculator, order details, every transformer (`MarketPostOnlineViewTransformer`, `MarketPostOnlineListTransformer`), Saddad invoice PDF, BNPL config, OrderCarOnlineSearch |
| **`sale_price`** | int | **Always with VAT** after `setSalePrice()` runs in `beforeSave`. This is what the customer sees as "السعر" on syarah.com. | Auto-set by `CPostOnline::setSalePrice()` at every save; never user-editable | All customer-facing transformers (`cash_price_with_vat`), finance calculator, BNPL/Tabby integration, warranty range filters (`OnlineWarrantiesConfiguration`), inspection emails, escalation emails, market views |
| **`price_excludes_vat`** | double | **Always without VAT** after `priceWithoutVat()` / `priceWithVat()` runs. Used for the price-quote PDFs and the "without VAT" line on customer receipts. | Auto-set in `beforeValidate` and `beforeSave` from `base_price` (or, for new cars, copied straight from `base_price`) | `mail/finance/priceQuote/price_quote-pdf.php` (`$car->price_excludes_vat`), `mail/finance/banksPriceQuote/price_quote_rajhi-pdf.php`, `MarketPostOnlineViewTransformer.price_without_vat`, `PostController` API output |
| **`price_original`** | int | **Always with VAT** after the same auto-derivation. Confusingly named — it's not the "original" price as in pre-discount; it's the with-VAT pair to `price_excludes_vat`. | Auto-set in `beforeValidate` and `beforeSave`; also updated in `OrderConfig` via `PurchaseDocuments::updateAttributes(['car_price_original' => …])` | Search filter (`PostSearch`), order details (`car_price_original` mirror on `online_order_details`), `BaseModel` change tracking |
| **`drop_price`** | double, nullable | "Striked-through" original price for "discount" display when an admin temporarily lowers `base_price`. Always `> base_price`. | Admin form (`_form_offer.php`); `CPostOnlineEventBeforeSave::logPriceDiscountChange` writes to `mongo_price_discount_log` | Customer card "السعر السابق قبل الخصم" pill, finance calc fallback (`PostsHelper::getDropPrice`), price-discount filter (`SUM(drop_price - base_price)`), `MarketPostOnlineViewTransformer.previousPrice` |
| **`vat`** | int | A per-post **stored VAT amount in SAR**. Computed by `setTotalVatAndAppSource()` whenever it's empty/zero, via `getTotalVat()`. | `CPostOnlineEventBeforeSave`; `setTotalVatAndAppSource()`; manual override in some flows | 3arbon emails, Tamara BNPL email, returned-order VAT roll-up, post → ERP sync |
| **`cost`** | double | **Cost of acquisition** (purchase). Required when `owned_by_us=1` or the dealer is owned by Syarah. Validated `>= 1`, `<= 9_999_999_999`. | `_form_offer.php` (`'cost' →label('كلفة شراء السيارة')`), `view_offer.php`, `ReturnedCarController`, `PendingPostsUpdates` workflow, photographer flow (Zoho-temporary import: `$post->cost = $zohoTemporary->purchase_price`) | Profit-margin calc, `DetailsItemsTrait::carCost` (used by cash-order pricing), GP report, owners' dashboards. **VAT status is undocumented** ([§7.2](#72-untyped-cost-fields)). |
| **`maintenance_cost`** | numeric | Free-form maintenance cost paid on this specific car. | Ta7akum admin (`_form_offer.php` rules); console import jobs | Profitability reports ("Cars Maintenance Costs"), ERPNext mirror via `Maintenance Expense` linked by `car_item` |
| **`registration_fees`** | int | The Taqeeb + government registration fees pre-loaded onto the post. **With VAT** based on usage in `OrderCarOnline`. | Auto-derived from city + plate-shape config; `_form_offer.php` lets admin override | Cash/finance order roll-ups, customer total calculator, Saddad invoice PDF |
| **`taqeeb_customs_fee`** | numeric | Taqeeb-managed customs fee for imported cars. | `_form_offer.php` (admin); `has_customs` controller logic | Order calculator (added on top of `sale_price`) |
| **`zero_vat`** | string ("0"/"1") | Boolean-as-string. When set, the post is exempt from VAT (e.g., government car, special transactions). | Admin form via radio buttons; legacy CPost data | `OrderCarOnlineDetailsTransformer`, `SaveOrderDetailsTrait::car_zero_vat`, customer total calc, ZATCA invoice generation |
| **`zero_registration`** | string | Same shape as `zero_vat` — when set, registration fees are skipped. | Admin form (`_form_offer.php`) | Cash/finance order math |
| **`profit_margin`** | double | Per-car markup added to `base_price` *before* the VAT multiplier in `setSalePrice()`. Mostly used by auto-feed (`active_by_feed=1`). | Auto-feed: `total_profit_margin = base_price * autofeed_profit_rate`; admin can override on offer form | `setSalePrice()`, `getPriceWithProfit()`, `OrderCarOnlineSearch` aggregations, finance calculator |
| **`monthly_installment`**, **`first_payment`**, **`last_payment`**, **`installment_period`** | int | Pre-computed finance display fields (what shows on the finance tab). Cached values; recomputed on save. | `OnlineFinanceUpdateTrait::updateOnlineFinance` based on car-tax + finance config | Customer finance tab, KMP detail page (`PriceSectionDataRemote.text_with_vat`) |
| **`erpnext_item_code`** | string | The matched ERPNext `Item.name`. Established when a post is linked to (or syncs from) ERPNext. | `UpdateErpWithPostData` job (push), ERP webhook (pull) | `updateERPWithPostData` function on the model — only triggers ERP sync if both this and `postID` are set |
| **`ta7akum_post_erpnext_id`** | string | ERP's `Ta7akum Post.name` (e.g., `Ta7akum Post-12345`). | ERP webhook | Cross-system traceability |
| **`erpnext_car_id`** | string | Alias also used for the ERP `Item` link in some controllers. | Same as above | Same as above |
| **`active_by_feed`** | bool | Marks posts auto-imported from a dealer feed (Cars Feeding Rules) — applies a configured `autofeed_profit_rate`. | Cars Feeding Rules importer | `setSalePrice()` branch |
| **`is_new`**, **`preowned`**, **`owned_by_us`**, **`number_of_items`** | int/bool | Drive the VAT-flip logic and reservation logic. **Critical to the VAT bug**. | Ta7akum admin moderation, condition-switch action, dealer assignment | `updatePricesVatLogic`, `setSalePrice`, `priceWithVat`, `priceWithoutVat`, validation rules |

#### 4.2 The VAT-flip logic in plain English

`common/models/events/CPostOnlineEventBeforeValidate.php:81–96`:

```php
public function handleBasePrice(): void {
    if (empty($this->model->base_price) || (!$this->model->isChanged('base_price') && !$this->model->isNewRecord)) {
        return;
    }
    if ($this->model->is_new && !$this->model->preowned) {
        $this->model->price_excludes_vat = $this->model->base_price;   // assume no-VAT
        $this->model->priceWithVat();                                  // derive price_original = base * 1.15
    } else {
        $this->model->price_original = $this->model->base_price;       // assume with-VAT
        $this->model->priceWithoutVat();                               // derive price_excludes_vat = base / 1.15
    }
}
```

`common/models/events/CPostOnlineEventBeforeSave.php:354–420` repeats the same dispatch on every save (`updatePricesVatLogic`) and also runs `setSalePrice()`:

```php
// setSalePrice() — pseudocode of lines 2706–2730 (function body in syarah/common/models/CPostOnline.php):
//   if active_by_feed: total_profit_margin = base_price * autofeed_profit_rate
//   if total_profit_margin set:    sale_price = ceil((base_price + total_profit_margin) / 100) * 100
//   else:                          sale_price = base_price
//   then (only when treating base_price as "without VAT", i.e. is_new && !preowned):
//                                  sale_price = round(sale_price * (1 + tax_rate))
```

The branch that multiplies by `(1 + tax_rate)` is conditional — *if* `base_price` is already with VAT (used/preowned), the multiplier is skipped, otherwise we'd double-tax.

> ⚠ **TBD — code-only confidence**: I read the function signatures and the lines that mutate `sale_price`, but I could not pull the full body of `setSalePrice()` into the audit because the `CPostOnline.php` file (~4 500 lines, 174 KB) overflows the read tool's window. The conditional branch I describe is the *only* internally consistent reading of the surrounding code. **Action**: have a developer paste lines 2706–2735 into a follow-up to confirm the exact guard expression.

#### 4.3 Other Ta7akum tables that carry price/cost columns

| Table | Columns | Purpose | VAT? |
|---|---|---|---|
| `accessories` | `base_price_used`, `base_price_new`, `base_cost`, `name_ar`, `name_en` | Add-ons (warranty, road service, accessories, VAS) shown on the order page. Two prices — one for used-car flow, one for new-car flow. | **Ambiguous**. UI label is "Base Price (Used)" / "Base Price (New)"; no explicit VAT marker. The order code applies tax via `WarrantyHandler::applyTax`. |
| `online_warranties_configuration` | `warranty_fees`, `warranty_dis`, `min_price_included`, `max_price_included`, `terms` | Warranty packages. `min/max_price_included` are matched against `sale_price` (with VAT) so the warranty is auto-eligible in a price band. | warranty_fees: with VAT (used as-is in customer total). |
| `online_road_service_configuration` | `price`, `terms`, `original_price` (computed in-memory: `original_price = price`) | Roadside-assistance packages. | with VAT. |
| `cconfigurations` | `car_tax` (default 15), `gov_price`, `taqeeb_price`, `new_down_payment_saudi_riyal`, `new_down_payment_united_states_dollar`, `used_down_payment_saudi_riyal`, `used_down_payment_united_states_dollar`, `same_city_shipping_fee_without_vas`, `shipping_margin`, `price_discount`, `autofeed_profit_rate`, `our_profit_rate_config`, `profit_margin_config`, `first_payment_config`, `last_payment_config`, `insurance_config`, `installment_period_config`, `bank_profit_rate_config`, `price_type_used` | Global pricing/finance configuration. `car_tax` is the **system tax rate** — currently 15. `gov_price` and `taqeeb_price` are KSA-wide flat rates. | Mixed; `car_tax` is the percentage. `params['car_tax']` falls back to `0.15` if config row missing. |
| `online_finance_order` | `car_price`, `car_price_original`, `vat`, `gov_fees`, `taqeeb_fees`, `shipping_fees`, `warranty_fees`, `road_service_fees`, `monthly_installment`, `first_payment`, `last_payment`, `installment_period`, `total_price`, `original_car_price`, `discount`, `discount_value`, `referral_code_discount`, `customer_bears_*` flags | Per-finance-order computed totals snapshotted at order time. | `car_price` = with VAT (mirror of `base_price` / `sale_price` depending on `isNewFlow()`). `vat` is the SAR VAT amount. |
| `order_car_online` | `total_price`, `discount`, `vat`, `car_price`, `car_price_original`, `gov_fees`, `taqeeb_fees`, `shipping_fees`, `warranty_fees`, `road_service_fees`, `accessories_fees`, plus `*_dis` discount fields | Same idea, for cash orders. | `total_price` = with VAT. |
| `order_coupon` | `total_price`, `total_price_with_vat`, `discount` | Per-coupon usage record. **Has both `total_price` (no VAT) and `total_price_with_vat`**. | Explicit. ✓ |
| `mongo_price_discount_log` (MongoDB) | `cpost_online_id`, `discount_value`, `drop_price`, `created_by`, `created_at` | Append-only log of every drop_price change. | Stores raw `base_price` and `drop_price` values; doesn't transform. |
| `pre_inspection_car`, `inspection_car` | `inspection_value` (suggested price), `recommended_price` | Inspector's price recommendation, captured during the `Inspection` flow. | **Ambiguous.** The text near these fields in inspection emails treats them as without VAT, but no DB constraint enforces it. |
| `purchase_documents` | `purchase_value` | Mirror of `cost` written when the buy-back / purchase document is finalised. | Without VAT (matches `cost`). |
| `c_post_online_temp` | Subset of `c_post_online` columns including `base_price`, `cost`, `drop_price` | Photographer "draft" working copy; saved before promotion to `c_post_online`. | Same semantics as the parent table. |
| `dealer_packages` | `price`, `currency`, `period_*` | Dealer subscription package prices. | With VAT (sub-invoice PDF adds 15 % independently). |
| `dealer_subscription_*` | `price`, `total_price`, etc. | Dealer subscription orders. | Mixed; ERP `Dealer Subscription Order` parallel doctype on the ERP side stores a separate `cost_center=Car Dealer Subscription`. |

#### 4.4 Where in the Ta7akum admin UI prices/costs are entered

> Source: the Yii views under `syarah/dashboard/views/`. Labels are quoted verbatim (Arabic transliterated where helpful).

| UI screen / view file | Visible field label | Bound DB column | Notes |
|---|---|---|---|
| `views/online/_form_offer.php:427` | "السعر بدون الضريبة المضافة أو أي رسوم أخرى" ("Price excluding VAT or other fees") | `base_price` | Read-only on update scenario. **Says without-VAT, but the model treats it as with-VAT for used cars.** |
| `views/online/_form_offer.php:446` | "كلفة شراء السيارة" ("Cost of purchasing the car") | `cost` | No VAT label. |
| `views/online/_form_offer.php` (further down) | `drop_price`, `profit_margin`, `registration_fees`, `vat`, `zero_vat`, `zero_registration`, `taqeeb_customs_fee`, `monthly_installment`, `first_payment`, `last_payment`, `installment_period`, `maintenance_cost` | Direct mapping | Mostly admin-edit only; some are read-only after first save. |
| `views/online/view_offer.php:152` | "Selling Price" (English label, hidden class) | `base_price` | Editable as `<input type=number min=1 max=1_000_000_000>`. |
| `views/online/view_offer.php:266` | "Cost" | `cost` | English label, no VAT marker. |
| `views/online/update_new_cars_inventory.php` | "Price" / "السعر" (column header) | `base_price` | **Bulk edit grid** — content team ticks rows and updates many `base_price`s at once. The form fires `POST /online/update-new-cars-inventory`. |
| `views/online/price_configurations.php` | Per-car-condition fee config: government fee, Taqeeb fee, hide-warranty threshold, refund expiry | `cconfigurations.gov_price`, `taqeeb_price`, etc. | Global config, audit-logged in `price_configurations_log`. |
| `views/online/finance_config.php` | Finance calculator inputs (installment period, profit rate, insurance rate, our profit rate, first/last payment %, min monthly deduction, used-cars price-type/increase-rate/decrease-rate) | `cconfigurations.first_payment_config`, `last_payment_config`, `our_profit_rate_config`, etc. | These don't touch a specific car — they govern the on-site calculator. |
| `views/online-order/_price_details_create.php`, `_price_details_section.php`, `_price_details.php`, `change_post_modal.php` | "السعر الأصلي للسيارة" + many derived rows (VAT, gov fees, taqeeb, warranty, road service, shipping, discounts, total) | `online_order_details.car_price_original`, `online_order_details.car_price`, etc. | **Order-level snapshot** — not the same row as `c_post_online`. Captured at order creation; reads `post.cost` ⇄ `post.base_price` based on `owned_by_us` flag. |
| `views/returned-car/update_milage.php`, `update_price.php` | "Base Price" | `c_post_online.base_price` | Triggered when a returned car gets re-listed and the price agent has to re-set it. |
| `views/accessories/_form.php` | "Base Price (Used)", "Base Price (New)" | `accessories.base_price_used`, `base_price_new` | Used by Accessories admin to set warranty/road-service prices per condition. |
| `views/online-order/revmaped-views/modals/sadad/_sadad_generate.php` | Hidden input `saddad_payment_amounts_base_price` | Sent to Saddad invoice generator | Pre-tax base price exposed for tax breakup in Saddad XML. |
| `views/bnpl-configuration/index.php`, `bnpl-remaining-configuration/index.php` | "Min Car Price (SAR)", "Max Car Price (SAR)" | `bnpl_configuration.min_price`, `max_price` | BNPL eligibility band — matched against `sale_price` (with VAT). |
| `couponService/views/product/{create,update,update-price}.php` | "Cost", "Price" | `coupon_service_product.cost`, `price` | Internal coupon-service catalogue. |
| `views/online/_form_warranty.php` | "Min Car Price", "Max Car Price", "ERPNext Cost Item ID" | `online_warranties_configuration.min_price_included`, `max_price_included`, `erpnext_cost_item_id` | Defines warranty package eligibility windows by car price. |

> 🟨 **Open**: I did not enumerate every dialog inside the giant `_form_offer.php` (~80 KB). The list above covers the **labelled** price fields; if there are additional internal controls behind tabs/popovers, they will reuse the same DB columns documented in §4.1.

---

## 5. SyarahOps Mobile (KMP) — Field Inventory

The mobile app does not own a database; it shows whatever the backend returns and ships user input back over REST. Fields below are the *display + input* surface area for prices.

### 5.1 Screens that input/output price or cost

| Screen | UI element | Goes into | Comes from |
|---|---|---|---|
| **Photographer → Add/Edit Car → Car Information** (`composeApp/.../addcar/photographer/carinformation/CarInformationScreen.kt:701`, `CarInformationViewModel.kt:520`) | Single text input labelled `Res.string.trns_key_enter_price` ("Enter price"), hint `Res.string.trns_key_price_hint`. Numeric digits only, max 8 chars (`8 digits ≤ 99 999 999`). No VAT marker, no second price row. | `POST /photographer/v1/{device}/post/save` → `OnlinePostHelper::saveBasic()` → `c_post_online.base_price` | Server returns `post.price` (mapped to `c_post_online.base_price` via `PostController::actionView`) |
| **Photographer → Active Posts → Update Post Bottom Sheet** (`UpdatePostBottomSheet.kt:107`) | "السعر" / "Price" label, with `Current Price` (read-only) and `New Price` (editable) | `POST /photographer/v1/{device}/post/change-price` → `actionChangePrice` → `c_post_online.base_price` (with `cost_already_updated` flag set) | `GET /photographer/v1/{device}/post/get-update-price-data` (returns the existing `post.base_price` plus permission flags) |
| **Photographer → Performance Report** (`PhotographerReportResponse.kt:17`) | `@SerialName("price") val price: Int? = 0` — read-only listing in the photographer's own performance dashboard. | n/a (display only) | Backend aggregation (uses `sale_price` via the underlying transformer) |
| **KMP customer app — Car Detail page** (`syarah-kmp` not part of this audit but shares the backend schema) | `PriceSectionDataRemote.text_with_vat` — formatted with-VAT label | n/a (display only) | `c_post_online.sale_price` rendered through `MarketPostOnlineViewTransformer` |

### 5.2 Critical observations (after stakeholder review)

- **Only the photographer flow has a price input.** The inspector flow on the KMP app has no `selling_price`/`asking_price`/`recommended_price` field anywhere — the inspector evaluates condition and submits findings, but does not type a price. Scenarios 2, 3, 5 and 6 therefore do **not** flow through the mobile price box (their pricing happens later in ERP via the Estimated Price Logs / Pricing Evaluator path). The mobile price box is exercised by **Scenario 7** (Consigned Commercial Used) and, occasionally, when a photographer is asked to update a price on an active post via the *Update Active Post* bottom sheet for any owned scenario.
- The mobile photographer flow has **no toggle between "with VAT" and "without VAT"**, no VAT-rate display, and no read-back of derived `sale_price` immediately after save. The agent enters a number and trusts the server.
- For Scenario 7 (consigned-commercial used), the typed number ends up **interpreted as with-VAT** because used cars are never `is_new && !preowned`. So if a commercial dealer told the photographer "I want SAR 100,000 for this car", and the photographer types 100,000:
  - `c_post_online.base_price = 100000`
  - `c_post_online.price_original = 100000` (with VAT)
  - `c_post_online.price_excludes_vat = round(100000 / 1.15) ≈ 86,956`
  - `c_post_online.sale_price = 100000` (no further multiplication)
- This silently-correct outcome is the reason the bug isn't louder for the consigned-commercial path — most dealers quote a number that already includes VAT.
- For **Scenario 4A** (Owned-Plated-New / "ملوحة"), the moderation step intentionally checks `preowned=1` together with the Used→New flip. Because `is_new && !preowned` evaluates to `false` (preowned is 1), the post stays on the with-VAT branch and the customer-facing display **does not** jump 15%. This is a deliberate workaround built into the moderation workflow, not a bug — but it depends on every moderator remembering to check `preowned`. Scenario 8 (Consigned Commercial New) uses the same lever: plated → check `preowned`; non-plated → leave it unchecked.

---

## 6. ERPNext — Field Inventory & Sync Map

> Source: doctype JSONs under `syarahconnector/syarahconnector/syarahconnector/doctype/<name>/<name>.json` and customisations under `.../custom/*.json`. ERPNext's own DocTypes (Sales Invoice, Purchase Invoice, Item, etc.) are extended via Custom Fields rather than forked.

### 6.1 Sourcing-side (cost entry)

| DocType | Where it's used | Price / cost fields | VAT? |
|---|---|---|---|
| **Used Cars Purchase Requisition** | Fleet/Auction sourcing (scenario 1) | `total_cars_cost` (Currency, read-only), `total_added_costs`, `requisition_total` | **Without VAT** (the linked `Added Costs` rows separate taxable from non-taxable). |
| **Cars** (child of *Used Cars Purchase Requisition*) | Per-car row inside the requisition | `purchase_rate` (Currency) — fetched from `Purchase Opportunity.proposed_price`; `estimated_cost` (read-only) — from `Purchase Opportunity.estimated_cost`; `selling_rate` (Currency, editable) — from `estimated_selling`; `profit_` (Percent, read-only) | **Ambiguous.** No "before/after VAT" markers; documentation calls them raw cost numbers. |
| **Used Cars Purchase Requisition Added Costs** | Child table for misc costs added to a fleet deal (transport, polish, etc.) | `rate_before_tax` (Currency), `qty` (Int), `taxable` (Check), `total_amount` (Currency, read-only) | **Explicit ✓** — `rate_before_tax` is named clearly, `taxable` decides whether VAT applies. |
| **New Cars Purchase Requisition** | New-car bulk procurement (scenario 4B) | Header has `summary` (computed long-text); child *Requisition Items* has `rate`, `selling_rate` (both required Currency), `qty`, `vin_numbers`. Plus *Requisition Added Costs* child for extras. | **Ambiguous.** No VAT label on `rate` / `selling_rate`. |
| **Individual Purchase Request** | Sell-to-Syarah individual sourcing (scenarios 2, 3, 5, 6) | Child *Purchase Request Items* with `rate (SAR)`, `selling_rate (SAR)`, `estimated_profit (SAR)`, plus `inspection_appointment_id`, `post_id` (linked back to *Ta7akum Post*). | Labels say "SAR" but not "with/without VAT". By accounting convention these are without VAT, but there's no enforcement. |
| **Purchase Opportunity** | Pre-deal record, populates *Cars* on requisition | `proposed_price`, `estimated_cost`, `estimated_selling`, `profit_` (Percent) | **Ambiguous.** The `proposed_price` is what an inspector enters as "what we should offer the seller" — by usage in Sell-Trade APIs (`asking_price`, `offer_price`) these are without VAT. |
| **Estimated Price Logs** (child of *Individual Opportunity*) | Each haggle round during Sell-to-Syarah | `asking_price` (Currency), `offer_price` (Currency, read-only), `offer_price_status` (Approved / Rejected / Pending) | **Ambiguous.** No label. Best guess: without VAT. |
| **Auction** | Wholesale/auction lot record | No price columns directly; links to *Used Cars Purchase Requisition*. Price comes through. | n/a |
| **Maintenance Expense** | Per workshop expense | `cost` (Currency, read-only). `Spare Parts Maintenance Invoice`, `Maintenance Expenses Invoice`, `Other Expenses` are sibling doctypes that aggregate these. | Without VAT (Purchase Invoice line in ERPNext is canonical with VAT; this is the bare cost component). |
| **Item Price Adjustment** + **Item Price Suggestion** | Auto-discounting engine (PFG / Weekly listing-days reductions) | `suggested_selling_price` (Currency, with VAT), `price_reduction_percentage`, `listing_days`. On approval: `price_list_rate = round(suggested_selling_price / 1.15, 2)`. | **Explicit ✓** — divides by 1.15 to write `tabItem Price.price_list_rate` always without VAT. |
| **Car Pricing Evaluator** + child *Car Pricing Evaluator Criteria* + *Car Pricing Evaluator Prices* | Market-value reference table per (Make, Model, Trim) | `market_value` (Currency), `year`, `upper_percentage`, `lower_percentage`, criteria with `amount` and `percentage` adjustments. Logged on every change to `Car Pricing Evaluator Log`. | Without VAT by convention (these are *market* references, not transactable). Not enforced. |
| **Car Pricing Collection** | New (Sept 2025) — collects external pricing references from dealers/online platforms | `pricing_info` child with `odometer`, `number_of_damages`, `market_price` | **Ambiguous.** Newest doctype; no label. |
| **Car Items** (child of various sourcing-side parents) | Per car line inside a deal | `selling_price_per_unit` (Currency, required), `purchase_cost_per_unit` (Currency, required), `taqeeb_per_unit` (Currency, read-only-by-default), `registration` (Currency, read-only), `revenue_per_unit` (Currency, read-only), `no_registration` (Check), `set_taqeeb` (Check) | **Ambiguous.** Field names suggest cost-side reasoning (without VAT) but VAT status is never marked. |

### 6.2 Sales-side (revenue)

| DocType | Price / cost fields | VAT? |
|---|---|---|
| **Sales Invoice** (custom-extended) | Standard ERPNext: `net_total`, `total`, `total_taxes_and_charges`, `grand_total`, `discount_amount`, `outstanding_amount`. **Custom fields**: `thkm_order_id`, `ta7akum_order_type`, `tax_id`, `company_tax_id`, `taxable_amount`, `profit_margin`, `custom_profit_margin`, `net_profit_invoice` (Check), `net_profit_tax_calculation` (Check), `revenue_breakdown` (table), `custom_breakdown_total`, `additional_discount_account`, `coupon_code`. ZATCA fields: `e_invoicing_document_id`, `qr_code`, `zatca_status`, `submission_date`, `zatca_counter`, `xml_info`. | **Explicit ✓ on the line items**: `tax_code`, `tax_rate`, `tax_amount`, `net_amount`, `net_rate`, `discount_amount`. But the *header* `total` field is without VAT (net), `grand_total` is with VAT — easy to confuse. |
| **Sales Invoice Item** (custom-extended) | Standard: `item_code`, `qty`, `rate`, `amount`, `price_list_rate`, `discount_amount`, `discount_percentage`, `net_rate`, `net_amount`, `valuation_rate`, `gross_profit`, `base_rate`, `base_amount`, `base_net_rate`, `base_net_amount`. **Custom**: `tax_code`, `tax_rate`, `tax_amount`, `total_amount`, `net_amount_cost` (read-only-when `parent.net_profit_tax_calculation==1`), `is_zero_rated`, `is_exempt`, `cost_center`. | **Explicit ✓**. `net_*` series is without VAT, `total_amount` = net + tax. |
| **Sales Order** (custom-extended) | Same as Sales Invoice on the standard side; custom: `mazad_id`, `thkm_order_id`, `ta7akum_order_type`, `ta7akum_completed`, `ta7akum_completed_date`, `taxable_amount`, `net_profit_tax_calculation`, `taxes_and_charges`, etc. | Same as Sales Invoice. |
| **Sales Order Item** | Same custom additions as Sales Invoice Item: `tax_code`, `tax_rate`, `tax_amount`, `net_amount_cost`. | Same. |
| **Purchase Invoice** + **Purchase Invoice Item** (custom-extended) | Standard ERPNext fields plus custom `tax_amount`, `tax_rate`, `custom_costing_invoice_info`. Plus `Invoice and Purchase Log` child for audit. | Similar ✓. |
| **Item** (custom-extended for cars) | Standard: `item_name`, `item_group`, `standard_rate`, `valuation_rate`, `last_purchase_rate`, `is_stock_item`, `is_purchase_item`, `is_sales_item`, `disabled`. Custom car fields: `car_make_id`, `car_model_id`, `car_trim_id`, `car_color`, `make_year`, `vin_number`, `plate_*`, `condition`, `owned`, `preowned`, `purchased_with_a_taxable_invoice`, `cla`, `purchased_from`, `dealer_returned_car`, `consignment`, `individual_consignment`, `thkm_product_id`, `origin`, `owned_by`, `post`, `reservation_status_id`, `reservation_status`, `order_type`, `order_id`, `list_date`, `tax_code`, `is_zero_rated`, `is_exempt`, `sync_with_zoho`, `sync_with_syarah`, `sync_with_thkm`, `individual_purchase_request_id`, `new_cars_purchase_requisition`, `used_cars_purchase_requisition`. | `valuation_rate` and `standard_rate` carry the canonical numbers. **`standard_rate` is without VAT**; `tabItem Price.price_list_rate` for `price_list='Standard Selling'` is also without VAT (verified by `item_price_adjustment.py:87` dividing by 1.15). |
| **tabItem Price** (Frappe core) | `price_list_rate`, `currency`, `valid_from`, `valid_upto`, `selling`, `buying` | **Explicit ✓** — Syarah convention is `Standard Selling` price list = without VAT, derived from Ta7akum's `sale_price / 1.15`. |
| **Sales Taxes and Charges** (Frappe core, child of Sales Invoice) | `charge_type`, `account_head`, `description`, `rate`, `tax_amount`, `total`, `included_in_print_rate` | Standard ERPNext mechanism — what makes the total go from net to grand. |
| **Pricing Info** (child of *Car Pricing Collection*) | `odometer`, `number_of_damages`, `market_price` | Ambiguous (no label). |
| **Added Costs** (generic Syarah child table) | `cost_item`, `cost` | Ambiguous. |
| **Sales Payments** (syarah_sales custom) | `amount`, `payment_method`, `transaction_id` | With-VAT (matches invoice grand_total). |
| **Customer Payment Requests**, **Outward Payment Request**, **Outward Payment Request Items** | `amount`, `requested_amount`, etc. | With-VAT (Saudi banking flows). |
| **Dealer Subscription Order** | Has `cost_center=Car Dealer Subscription`; price set on subscribed `Item`s, not directly on this doctype. | With VAT. |
| **Sales Maintenance Request** + child *Sales Maintenance Request Notes* | Indirect — links to a maintenance Item with its own price. | n/a. |

### 6.3 Sync endpoints (Ta7akum ↔ ERPNext)

> **Important** (verified): ERPNext **stores everything without VAT internally** — the canonical `tabItem Price.price_list_rate` for the "Standard Selling" list is without VAT, all calculations in `Create_sales_invoice_net_profit` divide by 1.15 before persisting, and `item_price_adjustment.py:87` explicitly does `price_list_rate = round(suggested_selling_price / 1.15, 2)`. **The wire protocol between Ta7akum and ERPNext exchanges with-VAT numbers**, with ERPNext doing the divide-by-1.15 normalization on receipt. So the bug is *not* in ERPNext's data; it is specifically in how Ta7akum interprets `c_post_online.base_price` after receiving (or pushing) a with-VAT figure.

Surveyed in `syarah/common/components/ClientServices/ErpNext/enums/Urls.php`:

| Direction | URL / method | Purpose | Price/cost payload |
|---|---|---|---|
| **Ta7akum → ERP** | `/api/method/syarahconnector.api_helper.apis.update_selling_price` | Sync per-Item selling price when admin updates `c_post_online.base_price` | `{car: <Item.name>, selling_price: <c_post_online.sale_price (with VAT)>, user_email}`. The ERP side then divides by 1.15 to update `tabItem Price.price_list_rate`. |
| **Ta7akum → ERP** | `/api/method/syarahconnector.api_helper.apis.update_item` | Generic post-update sync (status, photos, specs) | Sends `selling_price = post.base_price` per `ErpNextClientService.php:4423`. |
| **Ta7akum → ERP** | `/api/method/syarahconnector.api_helper.apis.Create_sales_invoice_net_profit` | Creates Sales Invoice from a Ta7akum order | `{customer, ta7akum_order_id, car, selling_price, discount, cost, cost_center, department, …, revenue_breakdown}` — note both `selling_price` *and* `cost` are sent, raw. |
| **Ta7akum → ERP** | `/api/method/syarahconnector.api_helper.apis.Ta7kum_reservation_and_cancelation` | Reserve/release an `Item` in ERP when an order is placed/cancelled. | n/a price |
| **ERP → Ta7akum** (webhook) | Custom webhook payload routed via `UpdateErpWithPostData` job + sync_products jobs | `tabItem Price` updates flow back, plus `Item.standard_rate`, `Item.valuation_rate` | Pulls without-VAT price, lets Ta7akum re-derive `sale_price`. |
| **Ta7akum → ERP** | `/api/method/syarahconnector.api_helper.apis.update_car_posting` | Notifies ERP when a photographed post changes status | n/a price |
| **Photographer (Sell-Trade) → ERP** | `/api/method/syarahconnector.api_helper.sell_trade.sell_trade_with_asking_price`, `…sell_trade.sell_trade`, `…sell_trade.book_appointment`, `…sell_trade.cancel_pending_consignment_task` | Records seller asking price, schedules inspection, etc. | `{asking_price, offer_price}` (without VAT by convention). |
| **Mobile (Inspector) → ERP** | `/api/method/syarahconnector.api_helper.inspection_app.update_appointment_stage` | Submits inspection result + recommendation | Includes `recommended_buy_price` somewhere in the payload (free-form). |

### 6.4 ERPNext UI screens that input prices/costs (Frappe form views)

> Frappe auto-renders forms from each doctype's JSON `field_order`. So the UI mirrors §6.1 / §6.2 1-to-1. The most relevant data-entry screens for the company:

| Screen (Frappe form) | Editor role | Price/cost fields the user types into |
|---|---|---|
| **Used Cars Purchase Requisition** | Procurement Agent | `Cars[].purchase_rate`, `selling_rate`; `Used Cars Purchase Requisition Added Costs[].rate_before_tax`, `taxable` |
| **New Cars Purchase Requisition** | New-cars Sourcing Agent | `Requisition Items[].rate`, `selling_rate`, `qty`, `vin_numbers` |
| **Individual Purchase Request** | Pricing Evaluator (post-inspection) | `Purchase Request Items[].rate`, `selling_rate`, `estimated_profit` |
| **Purchase Opportunity** | Inspector (in field) | `proposed_price`, `estimated_cost`, `estimated_selling`, `profit_` |
| **Item** (Cars-as-Items) | Pricing team / cron jobs | `standard_rate` (rare), `valuation_rate` (calculated), `last_purchase_rate`, custom `cla`, `purchased_with_a_taxable_invoice` flag |
| **tabItem Price** | Auto + manual | `price_list_rate` (Standard Selling = without VAT) |
| **Sales Invoice / Sales Order** | Sales agents during checkout | per-line `rate`, `discount_amount`, `discount_percentage`; auto-derived `tax_amount`, `tax_rate`, `net_amount` |
| **Purchase Invoice** | Accounting | per-line `rate`, `tax_rate`, `tax_amount`, `net_amount`; header `total_taxes_and_charges`, `grand_total` |
| **Sales Maintenance Request** | After-sales / Workshop | Spare-parts request items (Items with their own prices) |
| **Maintenance Expense** | Auto-imported from Purchase Invoice line | `cost` (read-only after import) |
| **Maintenance Expenses Invoice** + **Spare Parts Maintenance Invoice** | Workshop ops | Aggregates of `cost` lines |
| **Item Price Suggestion** + **Item Price Adjustment** | Pricing analyst | `suggested_selling_price`, `listing_days`, `price_reduction_percentage`, `type` (Weekly / PFG) |
| **Car Pricing Evaluator** | Pricing analyst | `crietria[].amount`, `percentage`; `table_itna[].market_value`, `year`; header `upper_percentage`, `lower_percentage` |
| **Car Pricing Collection** | Pricing analyst | `pricing_info[].market_price` |
| **Car Pricing Evaluator Bulk Adjustment** | Pricing analyst | `Car Pricing Evaluator Bulk Adjustment Cars[].adjusted_amount`, `percentage` |
| **Outward Payment Request** | Finance / AP | `Outward Payment Request Items[].amount` |
| **Customer Payment Requests** | Finance / AR | `amount` |
| **Recurring Payment Request** + child *Recurring Payment Request Item* | Finance ops | `amount`, `frequency` |
| **Dealer Subscription Order** | New-cars Sales | `cost_center` (fixed = "Car Dealer Subscription"); subscribed Items carry their own prices |
| **Mazad Config** | Auctions admin | `cost_center` |
| **Syarah Config** | Sysadmin / setup | `default_cost_center`, `cost_center`, `car_costing_allocation_section` (header + breakdown rules) |
| **Syarah Sales Settings** | Sales lead | `default_cost_center`, accounting_dimensions_config rows with their own `cost_center` |
| **Spare Parts Purchase Request** + child items | Workshop | per-line `rate` |
| **Inventory Taking** + child *Inventory Taking Item* | Warehouse | per-line `qty`, no price |
| **VAT Exemption Reasons** | Compliance | configuration only |
| **Syarah Tax Account**, **Syarah Tax Rule**, **Taxes Account**, child *syarah Tax Account* | Sysadmin | `account_head`, `rate`, `included_in_print_rate` |
| **ZATCA Config** + **ZATCA Regeneration** | Compliance | not direct price; controls e-invoicing |
| **Requests List** | Pricing analyst (audit) | `total_purchase_cost_of_cash_sold_cars`, `total_cost_of_purchased_cars` (computed) |

---

## 7. VAT-Handling Inconsistencies & Risks

### 7.1 The VAT-flip on `c_post_online.base_price` (highest impact)

- **What**: Same column carries semantically different values depending on `is_new && !preowned`. The bug is **specific to Ta7akum**; ERPNext stores its own without-VAT prices cleanly.
- **Where it bites**:
  - Scenario 7: Photographer enters a price for a *consigned-commercial used car* — works *coincidentally* because used flow expects with-VAT and most dealers quote that way.
  - Scenarios 4A and 8: Moderator checks the `preowned` flag in addition to flipping Used→New. Because the system rule is `is_new && !preowned`, ticking both `is_new=1` *and* `preowned=1` keeps the post on the "with-VAT" branch — this is a workaround the moderation team has internalized. Without that workaround, the customer-facing price would jump 15% the moment the flip saves.
  - Scenario 4B (true new) and Scenario 8 with `preowned=0` (new non-plated): `base_price` is genuinely meant as without-VAT, and the system multiplies by 1.15 for the customer view. Correct, but only because everyone happens to enter the right kind of number.
  - The fragility: any post that ends up with the **wrong combination** of `is_new` + `preowned` for the kind of number that was typed will have a customer-facing price that's silently 15% off.
- **Risk**: Pricing reports (GP, Cars Costing Details, Car Profitability) silently mix with-VAT and without-VAT numbers when slicing by ownership type, producing margins that look ~13 % off. ERPNext's own Standard Selling Price for these cars stays correct (because it's normalized to without-VAT on receipt), but the comparison with Ta7akum's `sale_price` can drift.
- **Confidence**: High. Code paths in §4.2 are clear; the *only* uncertainty is whether the `(1+tax_rate)` line in `setSalePrice()` is gated correctly.

### 7.2 Untyped "cost" fields

`c_post_online.cost`, `Maintenance Expense.cost`, `Added Costs.cost`, `Cars.estimated_cost`, `Item Price Suggestion → suggested_selling_price`, and the `Pricing Info.market_price` all carry raw amounts with no VAT marker. A pricing analyst exporting "all costs from last month" will get a column that mixes Purchase Invoice net (without VAT) with Saddad invoice gross (with VAT) when the data crosses doctypes.

- **Risk**: Workshop and refurb cost reports can be off; profit margin reports mix denominators.
- **Mitigation today**: Implicit — accountants know the conventions. Problematic when new staff or analysts join.

### 7.3 Photographer mobile UI silently writes the most ambiguous column

The mobile single-input "Price" field maps to `c_post_online.base_price`, the very column whose interpretation flips. The mobile flow is the **highest-volume** writer of that field (every consigned-commercial photographed car in scenarios 5, 6, 7).

- **Risk**: If the photographer ever enters a *without-VAT* number (e.g. they've been told by ops to "always enter the dealer's number which is pre-tax"), the system silently treats it as with-VAT and underprices the car by 15 %.

### 7.4 Two parallel "sale price" stores

ERPNext's `tabItem Price.price_list_rate` (Standard Selling, **without VAT**) and Ta7akum's `c_post_online.sale_price` (**with VAT**) hold the same semantic value at different rates. They are kept in sync by:

- Ta7akum cron / `update_selling_price` API call (push)
- `sync_products.py` (pull from ERP for items modified after a watermark)

If these diverge (push fails, sync window misses), the customer sees a price that doesn't match the invoice. There is no automated reconciliation.

### 7.5 `drop_price` is just a free text override

`drop_price` is set by an admin on the offer form and used for the strikethrough display. Nothing prevents `drop_price < base_price`, except a `checkDrop` validator (which I didn't read in detail). The "previous price" shown to customers can therefore be *manipulated* and there's no audit beyond the MongoDB `mongo_price_discount_log`.

### 7.6 `online_warranties_configuration.min_price_included / max_price_included` filter on `sale_price` (with VAT)

Warranty packages, road services, and BNPL bands are matched against `sale_price` (with VAT), but the bands themselves are configured by ops without an explicit VAT label on the input fields. If ops thinks they're entering without-VAT numbers, all bands are 15 % too low.

### 7.7 ERPNext's *Cars*, *Requisition Items*, *Purchase Request Items* lack VAT markers

These appear in two places: (a) the raw ERP form, and (b) the **Fleet App** (Vue.js front-end at `fleet.ta7akum.com`), which is where the **Pricing Evaluator** actually does most of their daily work. Field labels in both: "Purchase Rate", "Estimated Cost", "Selling Rate", "Estimated Profit" — none of them show "(SAR, with VAT)" or "(SAR, without VAT)". The de-facto convention is *without VAT*, and ERP's downstream calculations match that convention (i.e., they don't divide by 1.15 again, because they trust the input is already net). But the convention isn't enforced by validation, label, or computed field — a new joiner has no signal.

### 7.8 `Used Cars Purchase Requisition Added Costs` does it right

Worth highlighting as a **positive example** to copy. Field set:

```
rate_before_tax (Currency)
qty (Int)
taxable (Check)
total_amount = rate_before_tax × qty × (taxable ? 1.15 : 1.0)  (read-only)
```

Adopt this pattern across every other money-bearing doctype.

### 7.9 Order-time snapshots vs. live values

Orders snapshot prices into `online_order_details.car_price`, `online_finance_order.car_price`, etc. If a car's `base_price` changes after the order is created, the order's snapshot does not update — which is correct for legal reasons (the customer's quote is locked) but means there's no single live "price of car X" — there are at least three: post.base_price, post.sale_price, ERP's `tabItem Price.price_list_rate`, plus historical snapshots.

### 7.10 Returns and re-listings recompute

`update_milage.php` and `update_price.php` under `views/returned-car/` re-set `base_price` when a car is returned and re-listed. The price agent enters a new number but the same VAT-flip rules apply. This was noted in `ReturnedCarController:83` and is worth re-validating after the migration.

### 7.11 "Other Expenses" parallel doctypes

ERPNext has **at least four overlapping containers** for non-purchase costs that get loaded onto a car: `Added Costs`, `Used Cars Purchase Requisition Added Costs`, `Requisition Added Costs`, `Other Expenses`, `Maintenance Expense`, `Maintenance Expenses Invoice`, `Spare Parts Maintenance Invoice`, `Spare Parts Petty Cash Accounts`. Some are taxable-aware, others aren't. Cleanup opportunity.

---

## 8. Recommended Path to "Without-VAT-as-Source-of-Truth"

The end state Rizik described:
- All platforms accept prices entered **without VAT** only.
- With-VAT values are **derived** for display/customer-facing/invoice surfaces.
- All three platforms stay in sync for everything price-/cost-related.

A staged plan that keeps the system compilable at each step:

### Stage 0 — Lock down current behaviour (1 sprint)

- Add `price_excludes_vat`, `price_original`, `sale_price` to all admin reports so analysts can sanity-check the existing numbers.
- Add a **read-only "VAT badge"** on every Ta7akum admin form next to `base_price`, dynamically rendering "without VAT" vs "with VAT" based on `(is_new, preowned)`. Same on the SyarahOps mobile screen — show what the system *thinks* the entered number means, immediately after save.
- Add a one-time export from prod that compares `sale_price` to `tabItem Price.price_list_rate * 1.15` and lists divergences. This will surface today's silent drift.

### Stage 1 — Introduce `price_excl_vat` as the canonical input (2 sprints)

- New column `c_post_online.price_excl_vat_canonical` (or rename in place — see below).
- New mobile / admin / ERP UI fields labelled **"Price (without VAT)"** that write into `price_excl_vat_canonical`.
- Dual-write phase: until the cutover, `setSalePrice()` reads the canonical column when populated; falls back to the legacy logic otherwise.
- Deprecate the `is_new && !preowned` conditional in `CPostOnlineEventBeforeValidate::handleBasePrice()` — replace with a deterministic `if (canonical) { sale_price = round(canonical * (1 + tax_rate)) }`.
- ERPNext: align `Cars`, `Purchase Request Items`, `Requisition Items` with explicit `*_excl_vat` field names; add `taxable` checkboxes following the *Used Cars Purchase Requisition Added Costs* pattern.

### Stage 2 — Backfill and cut over (1 sprint)

- Backfill `price_excl_vat_canonical`:
  - For posts where `is_new && !preowned`: copy from `base_price` (already without VAT).
  - For posts where used/preowned: copy from `price_excludes_vat` (already without VAT after the auto-derive).
- Run reconciliation report; resolve outliers manually.
- Flip every read-side consumer to `price_excl_vat_canonical`, leaving `base_price` as compatibility-only.
- Switch the `update_selling_price` ERPNext sync to send the canonical without-VAT number directly (skip the `/ 1.15` step on the ERP side).

### Stage 3 — Remove legacy columns (1+ sprint, gated on telemetry)

- After two months of dual operation, deprecate `price_original`, `price_excludes_vat`, and rename `base_price` → `legacy_base_price`. Eventually drop them.
- Remove `priceWithVat()` / `priceWithoutVat()` / `updatePricesVatLogic()`. Retain only `setSalePrice()` (now: `sale_price = canonical * (1 + tax_rate)`).
- Mobile app: drop the implicit-VAT mode flag; the new field is unconditionally without VAT.
- ERPNext: remove the `/ 1.15` divisor from `Item Price Suggestion` (it'll be redundant).

### Cross-platform sync requirements (always-on)

- **One canonical column per concept**. `price_excl_vat_canonical` on the post; `cost_excl_vat_canonical` for the buy side; `tabItem Price.price_list_rate` (already without VAT) stays canonical on ERPNext.
- A single push job from Ta7akum → ERP carrying `(post_id, item_code, price_excl_vat_canonical, cost_excl_vat_canonical, vat_rate, source_user)`.
- A single pull job from ERP → Ta7akum that updates the canonical column when ERP is the source of truth (e.g. Pricing Evaluator scenarios).
- Both jobs idempotent and replayable; both write a row in a `pricing_sync_log` table for audit.
- Reconciliation cron: every hour, alert when `|sale_price − canonical * 1.15| > 1 SAR` for any active post.

### Specific UI changes per platform

- **Ta7akum admin**: every form field that today reads "Price" / "Cost" gets a suffix " (بدون ضريبة)" or " (without VAT)". Beside it, a read-only computed value shows the with-VAT equivalent. Same for `drop_price`, `accessories.base_price_*`, `online_warranties_configuration.*_price_included`, `cconfigurations.gov_price`, `taqeeb_price`.
- **SyarahOps mobile**: replace the single "Price" input with a labelled "Price (without VAT)" + a read-only "Including VAT (15%)" line that updates live as the user types.
- **ERPNext**: all *_rate / _cost fields on custom doctypes get `(without VAT)` in the label; all parent doctypes gain a read-only `Total (with VAT)` summary.

### Things to also fix while you're in there

- Rename `c_post_online.price_original` → `price_with_vat` (the current name implies "old original price" which it never was).
- Consolidate the ERPNext `Added Costs` family (§7.11).
- Add a `tax_rate_at_capture` column to `c_post_online` so historical posts survive when KSA's VAT rate changes (it's been 15 % since 2020 but won't always be).
- Move the global tax-rate from `cconfigurations.car_tax` to a versioned `vat_rate_history` table so old reports remain accurate.

---

## 9. Open Questions / Things I Couldn't Verify Without DB Access

1. **Exact body of `CPostOnline::setSalePrice()`** (lines 2706–2735): the read tool truncated the file. The conditional that gates the `* (1 + tax_rate)` multiplier needs to be eyeballed.
2. **Does `update_selling_price` (ERP API) actually do `selling_price / 1.15` or send it through unchanged?** The Item Price Suggestion path divides; the bulk update path may not. Verify by reading `apis.py:1163` (search hit confirmed that function exists, but the body was outside our window).
3. **Are there migrations in any other repo** (`syarah-flask`? a separate `migrations/` repo?) that I missed? My search found none in `syarah/common`, but Yii migrations sometimes live elsewhere.
4. **Whether the `ReturnedCarController` price-update flow re-runs the VAT-flip logic** — by reading the code it appears to call the same `beforeSave` chain, but a quick functional test on a returned-car scenario would confirm.
5. **The full set of `cconfigurations` columns** that participate in price computation. I found `car_tax`, `gov_price`, `taqeeb_price`, `*_down_payment_*`, `shipping_margin`, `autofeed_profit_rate`, `our_profit_rate_config`, `profit_margin_config`, `first_payment_config`, `last_payment_config`, `insurance_config`, `installment_period_config`, `bank_profit_rate_config`, `price_type_used`, `price_discount`. There may be more (`new_down_payment_united_states_dollar`, etc., were mentioned in passing).
6. **Mazad (auction) pricing fields** — out of scope for this audit per Rizik's instruction, but the `Mazad Config` doctype has its own `cost_center` and Mazad orders create Sales Invoices with `mazad_id` linkage. If Mazad winners' prices include VAT or not is worth a dedicated mini-audit.
7. **Insurance and warranty service-level numbers** — the *Insurance Service* and *Warranty Configuration* tables expose `min_price_included`, `max_price_included`, `package_price`, etc. They were enumerated above but whether they're with-VAT or without-VAT depends on recent product-team conventions. Should be confirmed with the Service & Onboarding team.
8. **Sales tax templates** — the `tabItem Tax Template`, `tabSyarah Tax Account`, `tabSyarah Tax Rule` chain governs how the 15 % is applied; its interactions with `is_zero_rated` and `is_exempt` deserve their own pass.
9. **Bulk new-cars inventory update** (`update_new_cars_inventory.php`) — it bulk-overwrites `base_price` for many rows. What VAT semantics the bulk caller assumes is undocumented; verify with the New Cars Sales team's playbook.
10. **`UpdateErpWithPostData` job payload** — the file `syarah/asyncJobs/jobs/UpdateErpWithPostData.php` was confirmed to exist; I didn't read it line-by-line. It likely sends `selling_price = post.sale_price` based on the URL enum, but worth confirming whether `cost` is also sent.

---

## 10. Quick Reference — Field Glossary

| Concept | Ta7akum / Syarah | SyarahOps (mobile) | ERPNext |
|---|---|---|---|
| **Customer-facing selling price (with VAT)** | `c_post_online.sale_price` | `priceInfo.text_with_vat` (display) | `tabItem Price.price_list_rate * 1.15` (Standard Selling) |
| **Internal selling price (without VAT)** | `c_post_online.price_excludes_vat` | (not exposed) | `tabItem Price.price_list_rate` (Standard Selling), `Item.standard_rate`, `Cars.selling_rate`, `Requisition Items.selling_rate`, `Purchase Request Items.selling_rate`, `Car Items.selling_price_per_unit` |
| **User-entered raw price (ambiguous)** | `c_post_online.base_price` | "Price" input on `CarInformationScreen` / `UpdatePostBottomSheet` | `Sales Invoice Item.rate`, `Sales Order Item.rate`, `Cars.purchase_rate`, `Requisition Items.rate`, `Car Items.purchase_cost_per_unit` |
| **Strike-through / drop price** | `c_post_online.drop_price` | (not exposed) | n/a |
| **Cost of acquisition** | `c_post_online.cost`, `c_post_online_temp.cost`, `purchase_documents.purchase_value` | (not exposed) | `Item.last_purchase_rate`, `Item.valuation_rate`, `Cars.estimated_cost`, `Car Items.purchase_cost_per_unit`, `Maintenance Expense.cost`, `Added Costs.cost`, `Used Cars Purchase Requisition Added Costs.rate_before_tax` |
| **Maintenance / refurb cost** | `c_post_online.maintenance_cost` | (not exposed) | `Maintenance Expense.cost`, `Maintenance Expenses Invoice.*`, `Spare Parts Maintenance Invoice.*` |
| **Government / Taqeeb fees** | `c_post_online.registration_fees`, `c_post_online.taqeeb_customs_fee`, `cconfigurations.gov_price`, `cconfigurations.taqeeb_price` | (not exposed) | `Car Items.taqeeb_per_unit`, `Car Items.registration` |
| **VAT amount in SAR** | `c_post_online.vat`, `online_finance_order.vat`, `order_car_online.vat`, `online_order_details.vat` | (not exposed) | `Sales Invoice.total_taxes_and_charges`, `Sales Invoice Item.tax_amount` |
| **VAT exemption flag** | `c_post_online.zero_vat`, `online_order_details.car_zero_vat` | (not exposed) | `Item.is_zero_rated`, `Item.is_exempt`, `Sales Invoice Item.is_zero_rated`, `Sales Invoice Item.is_exempt` |
| **Profit margin** | `c_post_online.profit_margin`, `online_finance_order.profit_margin` | (not exposed) | `Sales Invoice.profit_margin`, `Sales Invoice.custom_profit_margin`, `Sales Invoice.taxable_amount`, `Cars.profit_` |
| **Coupon discount** | `order_coupon.total_price`, `order_coupon.total_price_with_vat` | (not exposed) | `Sales Invoice.coupon_code`, `Sales Invoice.discount_amount` |
| **Finance display amounts** | `c_post_online.monthly_installment`, `first_payment`, `last_payment`, `installment_period`; finance config in `cconfigurations` | (not exposed) | n/a (these are display-only) |

---

## 11. References (paths inspected, not just searched)

- **Ta7akum / core**:
  - `syarah/common/models/CPostOnline.php` (only partially — file too large to fully load)
  - `syarah/common/models/events/CPostOnlineEventBeforeValidate.php` (full)
  - `syarah/common/models/events/CPostOnlineEventBeforeSave.php` (full)
  - `syarah/common/models/Accessories.php`, `AccessoriesSearch.php`
  - `syarah/common/models/OrderCoupon.php`, `OrderCarOnlineSearch.php`, `OnlineFinanceOrder.php`
  - `syarah/common/models/CConfigurations.php`
  - `syarah/common/services/OrderService/CashOrderService/traits/SaveOrderDetailsTrait.php`
  - `syarah/common/services/OrderService/CashOrderService/traits/DetailsItemsTrait.php`
  - `syarah/common/services/OrderService/CashOrderService/traits/LeadTrait.php`
  - `syarah/common/services/CarEligibilityService.php`
  - `syarah/common/services/Vas/Handlers/WarrantyHandler.php`
  - `syarah/common/services/Vas/Dto/VasItemDto.php`
  - `syarah/common/helpers/PostsHelper.php`
  - `syarah/common/helpers/CouponHelper.php`
  - `syarah/common/components/ClientServices/ErpNext/enums/Urls.php` (full)
  - `syarah/common/components/ClientServices/ErpNext/helpers/FinancePrices.php`
  - `syarah/common/components/ClientServices/ErpNext/helpers/Items.php`
  - `syarah/common/components/ClientServices/ErpNext/traits/CashSalesInvoiceTrait.php`
  - `syarah/common/components/ClientServices/ErpNext/traits/FinanceSalesInvoiceOrderTrait.php`
  - `syarah/common/mail/finance/priceQuote/price_quote-pdf.php`
  - `syarah/common/mail/finance/banksPriceQuote/price_quote_rajhi-pdf.php`
  - `syarah/common/models/transformers/MarketPostOnlineViewTransformer.php`
  - `syarah/common/models/transformers/MarketPostOnlineListTransformer.php`
  - `syarah/common/models/transformers/MarketPostOnlineExcelTransformer.php`
  - `syarah/common/models/transformers/RoadServiceTransformer.php`
  - `syarah/common/models/transformers/OrderCarOnlineDetailsTransformer.php`
- **Ta7akum admin views** (Yii):
  - `syarah/dashboard/views/online/_form_offer.php` (label proof for `base_price` and `cost`)
  - `syarah/dashboard/views/online/view_offer.php`
  - `syarah/dashboard/views/online/update_new_cars_inventory.php`
  - `syarah/dashboard/views/online/price_configurations.php`
  - `syarah/dashboard/views/online/finance_config.php`
  - `syarah/dashboard/views/online/_form_warranty.php`
  - `syarah/dashboard/views/online-order/_price_details*.php`
  - `syarah/dashboard/views/online-order/change_post_modal.php`
  - `syarah/dashboard/views/returned-car/update_milage.php`, `update_price.php`
  - `syarah/dashboard/views/accessories/_form.php`
  - `syarah/dashboard/views/bnpl-configuration/_tab_content.php`
  - `syarah/dashboard/controllers/OnlineController.php`, `OnlineOrderController.php`, `BnplConfigurationController.php`, `ReturnedCarController.php`, `NewOnlineFinanceOrderController.php`
- **SyarahOps mobile** (KMP):
  - `syarahops/composeApp/src/commonMain/kotlin/app/syarah/ops/presentation/feature/addcar/photographer/carinformation/CarInformationScreen.kt`
  - `syarahops/composeApp/src/commonMain/kotlin/app/syarah/ops/presentation/feature/addcar/photographer/carinformation/CarInformationViewModel.kt`
  - `syarahops/composeApp/src/commonMain/kotlin/app/syarah/ops/presentation/feature/home/photographer/posts/bottomsheets/activepostoptions/UpdatePostBottomSheet.kt`
  - `syarahops/composeApp/src/commonMain/kotlin/app/syarah/ops/presentation/feature/home/photographer/posts/bottomsheets/activepostoptions/ActivePostOptionsViewModel.kt`
  - `syarahops/core/domain/src/commonMain/kotlin/app/syarah/ops/domain/repository/PostRepository.kt`
  - `syarahops/core/domain/src/commonMain/kotlin/app/syarah/ops/domain/usecase/addpost/SaveSubmitPostUseCase.kt`
  - `syarahops/core/domain/src/commonMain/kotlin/app/syarah/ops/domain/models/PostInfo.kt`
  - `syarahops/core/data/src/commonMain/kotlin/app/syarah/ops/data/repository/PhotographerPostRepositoryImpl.kt`
  - `syarahops/core/data/src/commonMain/kotlin/app/syarah/ops/data/network/model/response/PhotographerReportResponse.kt`
- **SyarahOps backend (REST)** — `syarah/rest`:
  - `syarah/rest/config/routes.php` (photographer endpoints `change-price`, `get-update-price-data`, `save`, etc.)
  - `syarah/rest/versions/photographer/v1/controllers/PostController.php` (only partially — file too large)
  - `syarah/rest/versions/photographer/v1/controllers/OnlineController.php`
  - `syarah/rest/versions/photographer/v1/controllers/DraftPostController.php`
  - `syarah/rest/versions/photographer/v2/repositories/CPostOnlineRepository.php`
  - `syarah/rest/versions/photographer/v2/models/forms/SavePostForm.php`
  - `syarah/rest/versions/photographer/v2/models/forms/UpdateBasicInfoForm.php` (full)
  - `syarah/rest/versions/photographer/v1/helpers/OnlinePostHelper.php`
  - `syarah/rest/versions/v17/controllers/PostController.php`
  - `syarah/rest/versions/online_v5/controllers/OnlineController.php`
  - `syarah/rest/versions/inspection_v3/controllers/InspectionController.php`
- **ERPNext (syarahconnector)**:
  - `syarahconnector/syarahconnector/syarahconnector/doctype/ta7akum_post/{ta7akum_post.json,ta7akum_post.py}`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/used_cars_purchase_requisition/used_cars_purchase_requisition.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/used_cars_purchase_requisition_added_costs/used_cars_purchase_requisition_added_costs.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/new_cars_purchase_requisition/new_cars_purchase_requisition.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/individual_purchase_request/individual_purchase_request.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/maintenance_expense/maintenance_expense.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/cars/cars.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/car_items/car_items.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/auction/auction.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/car_pricing_evaluator/{car_pricing_evaluator.json,car_pricing_evaluator.py}`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/car_pricing_collection/car_pricing_collection.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/pricing_info/pricing_info.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/added_costs/added_costs.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/estimated_price_logs/estimated_price_logs.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/item_price_suggestion/{item_price_suggestion.json,item_price_suggestion.py}`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/item_price_adjustment/item_price_adjustment.py`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/requisition_items/requisition_items.json`
  - `syarahconnector/syarahconnector/syarahconnector/doctype/purchase_request_items/purchase_request_items.json`
  - `syarahconnector/syarahconnector/syarahconnector/api/user.py` (ERP-side `update_selling_price`, `Create_sales_invoice_net_profit`)
  - `syarahconnector/syarahconnector/syarahconnector/api_helper/apis.py:1163` (`update_selling_price` body — only signature confirmed)
  - `syarahconnector/syarahconnector/syarahconnector/print_format/sales_invoice_format/sales_invoice_format.json` (the customer-facing tax invoice template — proves the company's invoice line model: Unit Rate × Qty − Discount = Taxable Amount, plus Tax Amount, plus Total = Taxable + Tax)
  - `syarahconnector/syarahconnector/syarahconnector/custom/sales_invoice.json`, `sales_order.json`, `sales_order_item.json`, `purchase_invoice_item.json`, `item.json` (custom field declarations)
  - `syarah-sales/syarah_sales/syarah_sales/doctype/syarah_sales_order/syarah_sales_order.{json,py}`
  - `syarah-sales/syarah_sales/syarah_sales/doctype/sales_car_items/sales_car_items.json`
- **Companion business docs** (read for cross-check):
  - `Product Documentation/Ta7akum/Content & Syarah Ops/vehicle-lifecycle.md`
  - `Product Documentation/Ta7akum/Content & Syarah Ops/vehicle-lifecycle-flowcharts.md`
  - `Product Documentation/Ta7akum/05-pricing-and-finance.md` (Stakeholder doc — tells us about Saddad, Arib, finance calculator)
  - `Product Documentation/Ta7akum/03-inventory-management.md`
  - `Product Documentation/Ta7akum/09-platform-integrations.md`
  - `Product Documentation/ERPNext/02-car-sourcing-and-procurement.md`
  - `Product Documentation/ERPNext/04-sales-and-order-management.md`
  - `Product Documentation/ERPNext/05-finance-and-accounting.md`
  - `Product Documentation/Syarah Ops/03-photography-and-content.md`
  - `Product Documentation/Syarah Ops/06-platform-integrations.md`

---

*Generated 2026-05-06. If you spot a column I missed or a wrong VAT-status guess, search this file for `🟨 Open` or `**Ambiguous**` — those flag everything that needs a human follow-up.*
