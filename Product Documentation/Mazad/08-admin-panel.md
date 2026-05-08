# Mazad — Admin Panel & Operations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

The Mazad admin panel is a web-based back-office application built with Laravel Filament. It gives the operations team complete control over the auction platform — from creating and managing auctions, to adding and configuring cars, to managing users and deposits, to selecting winners after auctions end. The admin panel uses its own authentication system entirely separate from the customer-facing site; admin accounts are internal employee accounts and cannot bid on auctions.

The admin panel is accessible at `mazad.syarah.com/admin` (or the corresponding environment URL) and is protected by its own login credentials.

---

## Admin Panel Resources

The panel is organized around four primary resources, each providing full CRUD (Create, Read, Update, Delete) interfaces with custom actions.

### 1. Auction Management

This is the core operational resource. The admin creates, schedules, and manages auctions here.

| Field | Type | Description |
|-------|------|-------------|
| **Title (EN/AR)** | Text | Bilingual auction name |
| **Start Date** | DateTime | When the auction opens for bidding |
| **End Date** | DateTime | When the auction closes (subject to soft-close extension) |
| **Status** | Select | Upcoming / Active / Ended / Cancelled |
| **Max Extension Minutes** | Number | Maximum total minutes the auction can be extended by soft-close |
| **Soft Close Minutes** | Number | Minutes added per soft-close trigger (default: 5) |
| **Soft Close Threshold** | Number | Minutes before end when bids trigger soft-close (default: 5) |
| **Published** | Toggle | Whether the auction is visible on the public site |

**Auction lifecycle management**: While the status transitions (Upcoming → Active → Ended) are handled automatically by scheduled commands, the admin can also manually change statuses. The admin can cancel an auction at any stage.

### 2. Car Management

Cars on Mazad are primarily synced from ERPNext through the automated `fetch:cars` command. However, the admin can also manage cars manually. The car resource provides a comprehensive management interface.

**Car creation wizard**: When adding a car to an auction, the admin uses a multi-step wizard that guides them through:

| Step | What It Configures |
|------|-------------------|
| **Basic Info** | Make, model, year, VIN, plate number, condition (new/used) |
| **Specifications** | Mileage, color, transmission, fuel type, engine, HP, drivetrain |
| **Auction Settings** | Starting bid, step amount, reserve price, minimum bid |
| **Images** | Photo uploads with main image designation |
| **Inspection** | Inspection report URL, accident status, notes |

**Locked fields**: Once a car has received at least one bid, critical fields are locked:
- Starting bid
- Step amount
- Minimum bid value
- Reserve price

This protects the integrity of existing bids — changing these values after bidding has started would invalidate the auction mechanics.

### 3. User (Site User) Management

The admin can view and manage all registered users:

| Capability | Description |
|-----------|-------------|
| **View all users** | List with name, phone, deposit status, registration date |
| **User details** | Complete profile with bid history and deposit transactions |
| **Suspend user** | Block a user from accessing the platform (force-logout) |
| **Unsuspend user** | Restore access to a previously suspended user |
| **Deposit management** | View and manually update deposit statuses |

User suspension is a powerful tool — when an admin suspends a user, the user is immediately force-logged out and cannot access the platform until unsuspended.

### 4. Audit Logging

Every significant action in the admin panel is logged for accountability. The audit resource provides:

| Tracked Information | Examples |
|-------------------|---------|
| **Who** | Which admin performed the action |
| **What** | Create auction, edit car, select winner, suspend user |
| **When** | Timestamp of the action |
| **Before/After** | Previous vs. new values for edit operations |

---

## Winner Selection Workflow

After an auction ends, the admin uses the following workflow to select winners for each car:

```mermaid
graph TD
    A["Auction ends<br/>(auto or manual)"] --> B["Admin opens<br/>ended auction"]
    B --> C["Views bid list<br/>for each car"]
    C --> D["Bids ≥ reserve price<br/>highlighted"]
    D --> E{"Admin selects<br/>a winner"}
    E --> F["Winner recorded<br/>in database"]
    F --> G["WinnerSelected<br/>event fires"]
    G --> H["WhatsApp 'You Won'<br/>sent to winner"]
    G --> I["ERPNext webhook<br/>with winner details"]
```

The key thing to understand is that winner selection is **entirely manual** and at the admin's discretion:

- The admin can select **any bidder** as the winner, not necessarily the highest bidder
- The reserve price serves as a **guideline**, not a hard minimum — admin can accept below-reserve bids
- Each car is selected individually — an auction with 10 cars requires 10 separate winner selections
- Once a winner is selected, the system automatically notifies the winner via WhatsApp and sends the details to ERPNext

---

## Command Execution Tracking

The admin panel tracks the execution of critical background commands (like `fetch:cars`). Each execution is recorded with:

| Field | Purpose |
|-------|---------|
| **Command name** | Which command ran |
| **Status** | Running / Completed / Failed |
| **Started at** | When execution began |
| **Completed at** | When execution finished |
| **Parameters** | Command-line arguments used |
| **Output** | Summary of results (cars processed, errors encountered) |
| **Error message** | Details if the command failed |

This provides operational visibility into whether car syncing is running successfully, how many cars are being processed, and whether any errors need attention.

---

## Payment Request Management

The admin panel includes a Payment Requests section for managing deposit-related transactions and refund processing. This gives the operations team visibility into the financial flow of deposits across all users.

---

## Access Control

The admin panel has its own authentication system completely separate from the customer-facing site:

| Aspect | Detail |
|--------|--------|
| **Login URL** | `/admin/login` |
| **Account type** | Internal employee accounts only |
| **Permissions** | Filament-based role system |
| **Session** | Independent from customer sessions |
| **2FA** | Not currently implemented |
