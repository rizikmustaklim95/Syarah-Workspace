---
name: mom-email
description: Create professional, concise Minutes of Meeting (MoM) emails from raw meeting notes. Clean, short, email-ready — no tables, no emojis, no technical jargon.
---

# MoM Email Skill

Transform raw meeting notes into **short, professional, email-ready Minutes of Meeting**. The output should be immediately pasteable into Outlook/Gmail — clean plain text, no markdown artifacts.

## Workflow: Before Writing

### 1. Understand the Context
- **Who was in the meeting?** — Identify all parties (internal team, external vendor, partner)
- **What was the purpose?** — Vendor evaluation, feature discussion, partnership exploration, etc.
- **What's the outcome?** — Decisions made, action items, open questions

### 2. Organize Raw Notes
- Group related points together by **theme** (don't just list them in order)
- Separate **facts** from **opinions/assumptions** (flag opinions clearly)
- Identify **action items** — every MoM must have at least one
- Convert shorthand/abbreviations into full professional language
- Preserve **Arabic terms** where they add context but provide translation
- **Strip all technical details** — no database tables, code paths, endpoints, or developer jargon. Keep everything at a business level.

## Template

Structure every MoM using these sections. **Only include sections relevant to the meeting — skip empty ones.** Keep the entire email **as short as possible** — aim for one screen, not a full page.

```
[Meeting Title] Meeting Minutes

Salam team,

Kindly find the MoM below:

[Topic] vs. [Alternative / Context]

[One concise paragraph summarizing the key discussion points. If comparing features or capabilities, condense into a single paragraph — not a list of 6+ bullet points. State what's covered, what's not, and the verdict.]

Recommendation

[One short paragraph with the recommendation and the key reasons — max 3 sentences. Don't repeat what was already said above.]

Action Item

@[Name] — [Clear, specific ask in 1-2 sentences. What do you need from them and why?]

[Short closing — offer a follow-up if needed.]

Best regards,
[Author]
```

## Rules

1. **Brevity is king** — If it can be said in one paragraph, don't use three. Executives should get the full picture in 30 seconds.
2. **No tables** — Use flowing prose or short numbered/bulleted lists instead.
3. **No horizontal lines** — Don't use `---` separators.
4. **No emojis** — No icons, no emoji headers. Plain professional text.
5. **No blockquote boxes** — Don't use `> Note:` blocks or callouts.
6. **No technical details** — No database schemas, code references, API endpoints, file paths, or developer terminology. Everything must be understandable by marketing, finance, and executives.
7. **Business-level language** — Say "already exists in our admin dashboard" not "exists in 8 database tables with 7 reward type constants."
8. **Structure over sequence** — Group notes by theme, not by the order they were taken.
9. **Professional and friendly tone** — Start with "Salam team," and end warmly. Not stiff, not casual.
10. **Flag opinions** — If the note-taker expressed a personal opinion, present it clearly as a recommendation, not a fact.
11. **Action items are mandatory** — Every MoM must end with clear next steps with named owners.
12. **No fluff** — Don't add content that wasn't discussed. If something is unclear from the notes, flag it as an open question.
13. **Numbers are exact** — Commissions, dates, percentages — present precisely as given.
14. **One MoM per meeting** — Don't combine multiple meetings into one document.

## Formatting Guidelines

- **Subject line format:** `[Party A] <> [Party B] Meeting Minutes`
- **Bold section headers** using `**Header**` — not markdown `##` headers (those don't render in email)
- **Bold key terms** on first mention
- **Short numbered lists** only when listing distinct items (e.g., features discussed)
- **Keep paragraphs to 2-3 sentences max**
- **Total email length:** Aim for 150-250 words in the body (excluding header/signature)

## Tone

- Professional but warm and approachable
- Direct and factual — no marketing language
- Write as if the reader wasn't in the meeting and needs to quickly understand what happened
- End with an invitation for feedback or a follow-up

## Example Output

```
Syarah <> Gameball Meeting Minutes

Salam team,

Kindly find the MoM below:

Gameball Capabilities vs. What We Already Have

Out of the 6 features Gameball presented, 5 are already covered by our existing
platform (Ta7akum + MoEngage): referral configuration, referrer dashboard,
spin-the-wheel, event-driven campaigns, and reward hold periods. The remaining
feature (gamification challenges) has low relevance for high-ticket car purchases.

Recommendation

We do not recommend proceeding with Gameball. The referral program infrastructure
already exists in-house — what's needed is enhancing the customer experience
(dashboard, automation, notifications), which is already in our product roadmap.
Adding a third-party vendor would introduce unnecessary integration complexity,
data fragmentation, and licensing costs.

Action Item

@Murhaf — Please share marketing's requirements and expectations for the referral
program so we can scope it properly as a product initiative. What does the ideal
experience look like, and what outcomes are you targeting?

Happy to schedule a follow-up to align on scope.

Best regards,
Rizik
```
