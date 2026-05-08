# Notification Configuration

**What is this?**
The **Notification Configuration** page is the master control panel for all push notifications. This is where you tie everything together to create automated alerts or manual broadcasts. 

To create a notification rule, you must answer:
- **What** does it say? (The Template)
- **Who** gets it? (The Audience or User Group)
- **When** does it send? (The Schedule, Trigger event, or Send Now)

## Types of Notifications
When creating a configuration, you must choose a **Type**. The type determines *when* the notification is sent:

1. **Trigger**: Sends an automatic alert the exact moment an event happens in the system (e.g., "Send an alert to the inspector the second a post is rejected").
2. **Reminder**: Sends an automatic alert based on a date or time schedule (e.g., "Send an alert to the inspector 1 day before an appointment").
3. **Push**: A one-time manual broadcast message (e.g., "Send a general announcement to all Jeddah Photographers now" or schedule it for tomorrow at 9 AM).

## Step-by-Step: How to Set Up Notifications

### Step 1: Create the Configuration
1. Go to **Ta7akum → Content → Notification → Notification Configuration**.
2. Click **Create**.
3. Fill in the **Basic Details**:
   - **Name**: Give the rule a clear name (e.g., "Post Rejection Alert").
   - **App**: Choose which app the recipients are using (Photographer App or Inspection App).
   - **Per**: Choose what this notification relates to (e.g., Appointment, Post, Photography Task).
   - **Template**: Choose the message template to send. *(If you don't see the one you want, you need to create it in the Templates page first).*
   - **Is Sticky**: Check this box only if the notification is extremely urgent and shouldn't be swipeable/dismissible on the phone. Use this sparingly!
   - **Status**: Set to **Active**.

### Step 2: Configure the Specific Type

**If Type = Trigger:**
- Select the **Trigger** event (e.g., "Assign Appointment" or "Reject post from content").
- **Notify Owner**: Check this if the specific person assigned to the task should get the alert (e.g., the assigned inspector).
- **Notify Branch**: Check this if everyone in the same branch as the assigned person should get the alert.
- **FCM Group**: Select a custom User Group if you want to broadcast this to a whole team in addition to the assigned owner.

**If Type = Reminder:**
- Select the **Reminder Type** and the **Reminder Date Type** (e.g., Appointment Date).
- Enter the **Reminder Date Period** (e.g., enter `1` for 1 day before).
- You can also choose to Notify Owner or send to an FCM Group.

**If Type = Push:**
- **FCM Group**: You **must** select a User Group to send the broadcast to.
- **Push Type**: Choose **Now** to send immediately, or **Schedule** to pick a future date and time for the broadcast.

### Step 3: Save and Activate
- Click **Save**.
- If it is a **Trigger** or **Reminder**, it is now active and will run automatically in the background whenever the rules are met.
- If it is a **Push** set to "Now", it will be sent immediately upon saving.

## "Send Now" Manual Override
If you have an existing configuration and want to manually fire it right now to test it or resend it:
1. Click the **Update** icon for the configuration.
2. Click the **Send Now** button on the form. This will force the notification to dispatch immediately to its assigned audience, bypassing the usual schedule.
