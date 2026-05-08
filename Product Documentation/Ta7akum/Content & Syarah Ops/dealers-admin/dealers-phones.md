# Dealers Phones

**What is this?**
The **Dealers Phones** section manages the contact numbers for a dealership. These numbers are critical—they appear on Syarah.com for customers, are used for call center routing, and receive system SMS alerts (like when a dealer account is suspended).

**When do I use this?**
Use this section when onboarding a new dealer to add their contact info, or when updating a dealer's phone numbers (e.g., adding a new sales line or changing the owner's mobile number).

---

## Step-by-Step Guide: Managing Dealer Phones

1. Go to **Ta7akum → Dealers Admin → Dealer Admin**.
2. Select the dealer you want to update.
3. Navigate to the **Phone Numbers** section within the dealer's profile.
4. Fill in the phone details:
   - **Phone**: The actual number (Saudi format).
   - **Is Contact Number**: Check this if the number should appear on Syarah.com.
   - **Is Owner**: Check this if this is the owner's number (they will receive system SMS alerts).
   - **Contact Type**: Select if it's a Mobile (Owner, Sales, Customer Service) or Landline.
5. Save the phone record.

---

## Important Notes

> [!IMPORTANT]
> **At Least One Active Phone Required**
> A dealer must always have at least one active phone number. The system will physically block you from deleting or deactivating the last active phone number on a dealer's account.

> [!WARNING]
> **Prefix Rules**
> - If you select a Mobile contact type, the phone number **must start with 05**.
> - If you select a Landline contact type, the phone number **must start with 01, 92, or 80**.
> - Do not add country codes (+966 or 00966). The system automatically strips them and converts them to the local `0xx` format.

> [!NOTE]
> **Owner SMS Notifications**
> Only phone numbers marked with **Is Owner** (`is_owner = 1`) will receive automated system SMS notifications, such as when the dealer is put on hold.

> [!TIP]
> **Owner Phones Display**
> On the main dealer edit form, all active owner phones are conveniently displayed at the top of the page, separated by a `/`.
