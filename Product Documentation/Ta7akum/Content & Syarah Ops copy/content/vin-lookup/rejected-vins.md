# Rejected VINs

## What is this?
The **Rejected VINs** page is your audit log for catching mistakes. It shows a list of every VIN that failed to pass the system's rules or failed to decode properly.

## When do I use this?
- To see if an inspector or data entry agent is repeatedly entering bad VINs.
- To investigate a bug report where someone says "the system won't accept my VIN".
- To find out if a new car model has a VIN format that our decoder doesn't recognize yet.

## Step-by-Step: How to Check Rejected VINs

1. Go to **Ta7akum → Content Dashboard → VIN Lookup → Rejected VINs**.
2. You will see a list of failed VIN submissions.
3. Use the filters to search by:
   - **Date Range**: To see rejections from today or this week.
   - **Reason**: To filter by specific errors (e.g., only show VINs rejected for being the wrong length).

## Understanding the Columns
- **VIN**: The exact 17-character string the user tried to submit.
- **Reason**: Why it was rejected. Common reasons include:
  - *InvalidLength*: They typed too many or too few characters.
  - *ContainsInvalidLetters*: They accidentally typed an `I`, `O`, or `Q`.
  - *PatternNotMatched*: The VIN is valid, but our system doesn't know what car it belongs to yet.
- **Source**: Where the user tried to enter it (e.g., Syarah Ops app, or a bulk import).
- **Timestamp**: Exactly when the rejection happened.

## What should you do with this data?
- If the reason is a typo (like length), you might need to remind the team to be careful.
- If the reason is *PatternNotMatched*, you may need to ask the development team to update the decoder to support this new car brand or model year.
