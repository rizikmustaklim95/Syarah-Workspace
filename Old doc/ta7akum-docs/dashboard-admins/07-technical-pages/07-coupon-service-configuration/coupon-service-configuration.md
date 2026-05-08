# Coupon Service Configuration

> **What it is**: Configure the **coupon/discount code service** — how promotional codes are generated, validated, and applied to orders.

---

## Configuration

| Setting | Description |
|---------|-------------|
| **Service Endpoint** | URL of the coupon microservice |
| **Validation Rules** | How codes are verified (format, expiry, usage limits) |
| **Application Rules** | How discounts are applied (per-order, per-car, stackable) |
| **Rate Limiting** | Maximum validation requests per minute |
| **Logging** | What coupon events are tracked |

---

## Integration

The coupon service is a separate microservice that the main dashboard calls when:
1. An agent applies a coupon code to an order
2. A customer enters a promo code on the website/app
3. Marketing creates bulk coupon campaigns

---

> **Parent**: [← Technical Pages](../technical-pages.md)
