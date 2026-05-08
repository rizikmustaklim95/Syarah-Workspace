# VIN Lookup Search Log

**What is this?**
This page provides a **history of all VIN lookups** that have been performed across the system. It records exactly who searched for a specific VIN, when they searched for it, and what results the system returned.

**When do I use this?**
Use this log to track usage and troubleshoot issues with the VIN lookup tool. For example:
- **Investigating Errors**: If a user reports that a car's VIN isn't working, check the log to see if the system returned "Not Found," indicating the data catalog might need updating.
- **Duplicate Flagging**: If the same VIN is searched multiple times by different dealers, it might indicate an attempt to create duplicate listings for the same car.
- **Audit Trail**: View exactly who (an admin or a system process like the Photographer App) looked up which car and when.

## Step-by-Step Guide
1. Go to **Ta7akum → Content → Vin Lookup → Search Log**.
2. Review the list of recent searches. The log displays:
   - **VIN**: The exact Vehicle Identification Number that was queried.
   - **Result**: What information the decoder successfully returned (e.g., Make, Model, Trim, Year).
   - **Match Status**: Whether the search was "Found", "Not Found", or resulted in a "Partial Match".
   - **Searched By**: The user or system that initiated the lookup.
   - **Source**: Where the search came from (e.g., Dashboard, Photographer App, API).
   - **Search Date**: The timestamp of the search.
3. Use the search filters at the top of the page if you need to investigate the history of a specific VIN.

## Important Notes

> [!NOTE]
> The search log is read-only and serves purely as an audit and troubleshooting tool.
