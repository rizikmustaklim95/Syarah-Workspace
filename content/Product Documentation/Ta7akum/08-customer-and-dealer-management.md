# Ta7akum — Customer & Dealer Management

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Ta7akum provides tools for managing two key relationship types: **customers** (end-users who buy and sell cars on Syarah.com) and **dealers** (business partners who supply inventory and sell through the Syarah platform).

---

## Customer Management

### Users Admin

The Users Admin section manages **customer (end-user) accounts** — these are the people who register on Syarah.com to buy or sell cars.

| Information Managed | Description |
|---------------------|-------------|
| **Customer name** | Full name as registered |
| **Phone** | Primary mobile number |
| **Email** | Email address |
| **National ID** | Saudi ID (Iqama) number |
| **Registration date** | When they signed up |
| **Status** | Active / Blocked / Deleted |
| **Order history** | Total orders placed |
| **Wishlist** | Number of saved/favorited cars |
| **App version** | Which version of the mobile app they're using |

### Customer Management vs. Product Configuration

There are two places where customer data is handled, each with a different focus:

| Users Admin | Product Configuration → Customers |
|-------------|----------------------------------|
| Account management focused | Business rules focused |
| View and manage user data | Customer scoring, blocking rules |
| Top-level admin section | Under Dashboard Admins → Product Config |

---

## Dealer Management

### Dealers Admin

Master dealer management for all dealership partnerships:

| Information Managed | Description |
|---------------------|-------------|
| **Dealer name** | Dealership name (Arabic and English) |
| **Type** | Authorized (official brand dealer), Independent, or Individual |
| **Contact details** | Phone numbers, email, address |
| **City** | Primary location |
| **Status** | Active / Inactive / Suspended |
| **Partnership agreement** | Terms of the business relationship |
| **Commission** | Revenue share percentage |
| **Finance partners** | Which banks work with this dealer |
| **Inventory count** | Number of active listings from this dealer |

### Dealer Operations

| Action | Business Purpose |
|--------|-----------------|
| **Create dealer** | Onboard a new dealership partner |
| **Edit dealer** | Update profile and partnership terms |
| **View dealer** | See details, inventory, and performance |
| **Suspend dealer** | Temporarily disable (e.g., policy violation) |
| **Delete dealer** | Remove from the platform |

### OEM Dealer Branches

For authorized brand dealers, individual physical branch locations are tracked:

| Information Managed | Description |
|---------------------|-------------|
| **Parent dealer** | Which dealership this branch belongs to |
| **Brand** | OEM brand (Toyota, Hyundai, BMW, etc.) |
| **Branch name** | Location identifier |
| **Physical address** | Street address |
| **City** | City location |
| **GPS coordinates** | Map location for customer directions |
| **Contact number** | Branch phone number |
| **Status** | Active / Inactive |

### OEM Branch Operating Hours

Each dealer branch has configurable operating hours:

| Setting | Description |
|---------|-------------|
| **Day of week** | Sunday through Saturday |
| **Opening time** | When the branch opens |
| **Closing time** | When the branch closes |
| **Closed flag** | Whether closed on a specific day |
| **Special hours** | Holiday or Ramadan adjusted hours |

### Why Branch Data Matters

- **Customer direction**: "Visit the nearest Toyota showroom" → displays correct branch locations
- **Delivery options**: Customers can choose to pick up from a specific branch
- **Inventory sourcing**: Tracks which branch a car was sourced from
- **Operating hours**: Ensures customers see accurate availability information

---

## Referral Program Management

### Referral Codes

Ta7akum manages the referral code system:

| Feature | Description |
|---------|-------------|
| **Code generation** | Create unique referral codes |
| **Bulk generation** | Generate codes in batch (for affiliate partnerships) |
| **Code tracking** | Monitor which codes are active, used, or expired |
| **Usage limits** | Configure how many times a code can be used |

### Referrer Rewards

Track and process referral reward claims:

| Information Shown | Description |
|------------------|-------------|
| **Referrer details** | Who shared the referral code |
| **Buyer details** | Who used the code to make a purchase |
| **Order information** | Which car was purchased |
| **Reward amount** | How much each party earns |
| **Status** | Pending / Approved / Rejected / Paid |
| **Documents** | Bank details, ID verification for payout |

### Reward Processing Flow

```mermaid
graph TD
    A["Customer uses referral<br/>code during purchase"] --> B["Reward claim<br/>automatically created"]
    B --> C["Agent reviews claim<br/>and documents"]
    C --> D{"Documents valid?"}
    D -->|Yes| E["Reward approved<br/>Payment processed"]
    D -->|No| F["Claim rejected<br/>with reason"]
```

---

## Survey Tool

Post-interaction customer satisfaction tracking:

| Survey Type | When Triggered |
|------------|----------------|
| **Post-Purchase** | After car delivery |
| **Post-Service** | After warranty or roadside assistance use |
| **NPS (Net Promoter Score)** | Periodic satisfaction check |
| **Exit Survey** | When a customer cancels an order |

### Survey Builder Features

| Feature | Description |
|---------|-------------|
| **Question types** | Rating (1–5), multiple choice, open text, NPS scale |
| **Branching logic** | Show different follow-up questions based on answers |
| **Delivery channel** | WhatsApp, SMS, email, in-app |
| **Timing** | Configurable delay after the trigger event |
| **Results dashboard** | Aggregate scores and trend analysis |

---

## Policy Management

Business policies that govern the platform:

| Policy Type | Purpose |
|------------|---------|
| **Return Policy** | Car return terms and conditions |
| **Warranty Policy** | Coverage details and limitations |
| **Privacy Policy** | Customer data handling (PDPL compliance) |
| **Delivery Policy** | Delivery timelines and liability |
| **Payment Policy** | Accepted payment methods and refund rules |
| **Inspection Standard** | NAAA grading methodology and standards |

Each policy is maintained with:
- **Bilingual content** — Arabic and English versions
- **Version control** — Policy version number tracking
- **Effective dates** — When each version takes effect
- **Status management** — Published / Draft / Archived
