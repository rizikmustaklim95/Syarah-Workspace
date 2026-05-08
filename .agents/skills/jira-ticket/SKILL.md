---
name: jira-ticket
description: PM-focused Jira ticket template. One ticket per feature from the user's perspective. Journey-and-rules format, no tech requirements. Tech leads create their own subtasks.
---

# Jira Ticket Skill

Write tickets from the **product/user perspective**. You are a PM — not a tech lead. One ticket per feature. The engineering team creates their own subtasks.

## Workflow: Before Writing

### Codebase Verification (MANDATORY)

Before writing, use the `syarah-mcp-tools` skill to verify:
1. **How does the feature work today?** — Search for existing code/behavior
2. **What already exists?** — Don't ask for things that are already built
3. **What's the actual field/endpoint name?** — Use real names, not assumptions

> If codebase is unreachable, note: "⚠️ Codebase verification pending."

---

## Template

**Only include sections that are relevant to the ticket. If the user didn't provide a Figma link, don't add a Figma section. If there's no analytics need, skip it. If there's no diagram needed, skip it.**

```
TITLE: Short action-oriented title (no tags — tech leads assign teams)
```

### Business Objective
> One sentence explaining why this feature exists and the business value it delivers.

### Design *(only if provided)*
- 🔗 [Link to design]()

### User Journey & Rules

This is the **core of the ticket**. Describe the complete user journey using narrative bullet points — the way a PM would explain the flow to someone walking through the screens. Embed all business rules inline within the journey.

**Structure it by flow/sub-flow**, not by component. Use nested bullets for conditional logic and edge cases.

**Rules for this section:**
- Write as if narrating what the user sees, does, and experiences step by step
- Embed all business rules inline (don't separate them into a different section)
- Include edge cases as "Note:" bullets within the relevant flow step
- Describe what happens under each condition (if anonymous, if registered, if deposit paid, etc.)
- Reference other ticket sections (e.g., "Deposit flow is described in ticket X") when applicable
- List which actions/CTAs trigger this flow (access points)
- **No API names, endpoints, database fields, or technical implementation details**

Example format:
```
- Users can initiate this flow through [list access points].
- Once the flow starts, user sees [what they see].
  - If [condition], then [what happens].
  - If [other condition], then [what happens].
- [Next step in the journey].
- Note: [edge case or important business rule].
```

### Validation *(only if user input involved)*

| Field | Rules |
|-------|-------|
| `field_name` | Required, min/max length, allowed characters, format |

*Examples: "Full name: required, 3 parts (first, middle, last), each at least 2 chars, Arabic + English + spaces", "Phone: Saudi format 05XXXXXXXX"*

### User Acceptance Criteria
- [ ] Testable criterion from the user's perspective
- [ ] Another testable criterion

*Write from the user's POV. Not technical ("API sends X") but behavioral ("user sees X").*

### Notifications *(only if the feature triggers notifications)*

| # | Event | Trigger | Content | Placeholders |
|---|-------|---------|---------|--------------|
| 1 | `event_name` | When it fires | Message text | `{{1}}` = value |

### Tracking *(only if the feature has analytics events)*

| Event | Trigger | Properties |
|-------|---------|------------|
| `event_name` | When it fires | `param1`, `param2`, ... |

### Out of Scope
- What this ticket does NOT cover

---

## Rules

1. **One ticket** — never split by team. Tech leads create subtasks
2. **No tags** — no `[Frontend]`, `[Backend]`, `[Mobile]`. That's the tech lead's job
3. **User perspective** — write criteria as user behaviors, not implementation details
4. **Journey-first** — the User Journey & Rules section is the core. Describe the full flow, not fragments
5. **No tech requirements** — no API contracts, no endpoint names, no database fields, no architecture decisions
6. **Sections are optional** — only include what's relevant to the input
7. **Codebase first** — verify before writing
8. **No file paths in the ticket** — keep codebase findings as internal context, not ticket content
9. **Edge cases inline** — embed them as "Note:" bullets within the journey, not in a separate section
10. **Business rules inline** — don't create separate "Business Rules" sections; weave them into the journey narrative
11. **Always consider tracking** — new features need tracking events defined; modified features need event impact assessed. If no analytics impact, skip the section
