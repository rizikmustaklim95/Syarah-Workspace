# Notification Templates

**What is this?**
The **Templates** page is where you write the actual text (the Title and the Body) for your push notifications. 

Before you can set up a rule to send a notification (via the Notification Configuration page), you must first create the message here.

## Step-by-Step: How to Create a Template

1. Go to **Ta7akum → Content → Notification → Templates**.
2. Click **Create Template**.
3. Fill in the following details:
   - **Name**: A descriptive name for your own reference (e.g., "Inspector Appointment Reminder").
   - **Title (Arabic & English)**: The bold heading that appears at the top of the push notification on the user's phone.
   - **Body (Arabic & English)**: The main message text.
   - **App**: Choose which app the recipients are using (Photographer App or Inspection App).
   - **Per**: Choose what this notification relates to (e.g., Appointment, Post, Photography Task). This must match the "Per" you plan to use in the Notification Configuration.
   - **Status**: Set to **Active**.
4. Click **Save**.

## Using Variables (Dynamic Text)
You can make your notifications dynamic by including variables in the Title or Body. Variables will be replaced with real data when the notification is sent.

*(Note: The exact variables available depend on the "Per" context you selected. Common examples might include `{post_id}` or `{appointment_date}`.)*

## What happens next?
Once your template is saved and Active, you can go to the **Notification Configuration** page, create a new configuration, and select this Template from the dropdown to start using it.
