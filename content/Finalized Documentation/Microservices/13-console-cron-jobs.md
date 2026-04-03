# Console — Background Jobs & Cron Tasks

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — 67 cron jobs)
> **Team**: SE Team, CP Team, LO Team (shared)

---

## What Is the Console Module?

The Console module is the **background engine** of the Syarah monolith. It runs 67 scheduled cron jobs that power automated operations across the entire platform — from order processing and notification delivery to SEO generation and data synchronization.

> [!NOTE]
> This is NOT a user-facing platform. These are automated background tasks that run on a schedule to keep Syarah running.

---

## Cron Job Categories

### Order & Finance Processing (12 jobs)

| Job | What It Does |
|-----|-------------|
| **CashOnlineOrder** | Processes cash online orders — the largest cron job (47.4KB) |
| **UpdateOnlineOrder** | Updates online order statuses (25.5KB) |
| **CancelTestOrder** | Cleans up test/dummy orders |
| **CancelEmkanOrder** | Cancels expired Emkan finance applications |
| **DailyCancelFinanceOrders** | Auto-cancels stale finance orders daily |
| **CarManualReservation** | Manages manual car reservation timers |
| **FinanceCalculation** | Recalculates finance parameters |
| **RefundedPaymentTracker** | Tracks payment refund processing |
| **TransferCashToFinance** | Handles conversion of cash → finance orders |
| **UpdateShippingPriceAndCost** | Updates shipping cost calculations |
| **EdaatCancelExpiredBill** | Cancels expired Edaat bills |
| **CashOrderEmkanToSheet** | Exports Emkan orders to spreadsheets |

### Notifications & Messaging (8 jobs)

| Job | What It Does |
|-----|-------------|
| **Infobip** | Manages InfoBip SMS/WhatsApp campaigns (20.5KB) |
| **DailyNotificationReminder** | Sends daily reminder notifications |
| **HourlyNotificationReminder** | Sends hourly time-sensitive notifications |
| **WeeklyNotificationReminder** | Sends weekly digest notifications |
| **InterestNotification** | Notifies users about cars matching their preferences (18.1KB) |
| **NotificationPush** | Sends push notifications |
| **FinancingRejectedSms** | SMS notifications for rejected finance applications |
| **SendReminderMessages** | Sends appointment/action reminders |

### SEO & Content (7 jobs)

| Job | What It Does |
|-----|-------------|
| **SocialMediaFeed** | Generates social media content feeds (55.3KB — the largest single cron) |
| **GenerateCarsFeed** | Creates car listing feeds for external platforms |
| **GenerateFrontendSeoUrls** | Builds SEO-friendly URLs for the frontend |
| **GenerateFrontendYearsSeoUrls** | Generates year-based SEO URLs |
| **SeoMetadataCache** | Caches SEO metadata for performance |
| **SitemapGenerate** | Generates XML sitemaps |
| **RedirectionSeoUrlsFe** | Manages SEO URL redirects |

### External Integrations (10 jobs)

| Job | What It Does |
|-----|-------------|
| **Five9Calls** | Syncs call center data from Five9 (32.4KB) |
| **Five9AutoDialer** | Manages Five9 auto-dialer campaigns |
| **Freshdesk** | Syncs support tickets from Freshdesk (26.7KB) |
| **TypesenseFeed** | Feeds car data to Typesense search engine |
| **Mojaz** | Processes Mojaz vehicle inspection reports |
| **Tamm** | Integration with Tamm government services |
| **Instavid360** | Processes 360° car videos (13.9KB) |
| **AdWordsFeed** | Generates Google Ads feeds |
| **NylasEmail** | Processes emails via Nylas |
| **CheckNylasGrant** | Monitors Nylas API grant health |

### Content & Inventory (8 jobs)

| Job | What It Does |
|-----|-------------|
| **OnlinePosts** | Manages car listing posts (22.1KB) |
| **InventoryMarketPlace** | Syncs inventory with marketplace channels (15.3KB) |
| **ChangeImageToOnline** | Moves images to online storage |
| **CheckUncompletedImages** | Flags listings with missing photos |
| **PostImagesCompletion** | Tracks photo upload completion |
| **AdjustPostPrice** | Auto-adjusts car listing prices |
| **MakeRejectedToDeletedPost** | Cleans up rejected listings |
| **Fill360Base** | Populates 360° base content |

### Operations & Maintenance (6 jobs)

| Job | What It Does |
|-----|-------------|
| **ArchiveMongoCollection** | Archives old MongoDB data |
| **MongoLogsArchive** | Archives MongoDB logs |
| **ContentLogoutManager** | Manages content team session timeouts |
| **DeleteOldUserNotifications** | Cleans up old notification records |
| **PhotographerLog** | Tracks photographer activity |
| **DailyPhotographerSnapshots** | Daily photographer productivity snapshots |

### Other (6 jobs)

| Job | What It Does |
|-----|-------------|
| **PersonalizedPromoCode** | Generates personalized promotional codes |
| **OnlineCampaigns** | Manages online marketing campaigns |
| **UpdateMarketingThemeCampaignPosts** | Updates campaign-themed car posts |
| **ValidateRecentViewCars** | Validates recently viewed cars data |
| **VideoEmail** | Sends video emails for car showcase |
| **OrderUploadedDocumentsSendEmail** | Emails customers about uploaded documents |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Critical dependency** | If cron jobs stop, orders don't process, notifications don't send, SEO goes stale |
| **Monitoring** | Queue reports track job execution health |
| **Largest jobs** | SocialMediaFeed (55.3KB), CashOnlineOrder (47.4KB), Five9Calls (32.4KB) |
| **Scheduling** | Jobs run hourly, daily, or weekly depending on urgency |
