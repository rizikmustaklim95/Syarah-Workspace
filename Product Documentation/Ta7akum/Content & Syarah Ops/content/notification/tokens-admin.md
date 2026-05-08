# Tokens Admin (Device Tokens)

**What is this?**
The **Tokens Admin** page is a troubleshooting tool used to fix notification delivery issues. It tracks the hidden "Device Tokens" that connect a user's mobile device to our notification system. Every time a user logs into a Syarah Ops app, their phone registers a token so Ta7akum knows exactly where to send push notifications.

**When do I use this?**
- An Inspector or Photographer reports that they are **not receiving push notifications**.
- A user got a new phone and their notifications seem to be stuck.
- You need to reset a user's connection to the notification system to fix delivery issues.

## Step-by-Step: How to Troubleshoot Notification Issues

If a user reports they aren't getting notifications, the most common fix is to **Reset their tokens**. This clears any old or broken connections and forces their app to register a fresh, working connection the next time they open it.

### 1. Reset all tokens for a specific user (Recommended)
This is the safest and most common way to fix notification issues.
1. Go to **Ta7akum → Content → Notification → Tokens Admin**.
2. Search for the user experiencing issues (by Name or Email).
3. Use the **Reset all tokens** action for that user.
   
> [!NOTE]
> Resetting tokens will **NOT** log the user out of their app or delete their data. It simply clears their notification routing. The next time they open the app, it will automatically reconnect and notifications will resume.

### 2. Delete a single specific token
You typically only do this if a user has multiple devices and you know exactly which old device is causing problems.
1. Find the exact row for the specific device token in the list.
2. Click the **Delete** icon to remove just that single device's connection.
