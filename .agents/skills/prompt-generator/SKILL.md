---
name: prompt-generator
description: Generate high-quality prompts for Claude. Analyzes the user's task, selects only the relevant techniques from 14 proven methods, and outputs a ready-to-use prompt optimized for Claude's strengths.
---

# Prompt Generator Skill

Generate **production-ready prompts for Claude** by analyzing the user's task and applying only the techniques that matter. Not every prompt needs every technique — a simple "summarize this document" might need nothing more than clarity, while a complex agentic workflow might need role, context, tools, planning, and structured input.

> **Core philosophy:** Don't memorize frameworks. Don't apply all techniques at once. Analyze the task, pick what's relevant, and write a prompt that works.

---

## Workflow

### Step 1: Understand the Task

Before writing anything, ask yourself:

1. **What is the user trying to accomplish?** — Summarize, analyze, generate, decide, automate, build an agent?
2. **Who is the audience?** — The user themselves, an API call, a system prompt, an agent, a chatbot?
3. **What is the expected output?** — Free text, structured data (JSON/XML), code, a decision, a conversation?
4. **How complex is the task?** — Single-step vs. multi-step? Does it need reasoning? Tools? Iteration?
5. **What could go wrong?** — Hallucination risk? Bias? Ambiguity? Wrong format? Incomplete output?

### Step 2: Select Relevant Techniques

Scan the technique catalog below. **Only apply techniques that directly improve the prompt for this specific task.** Mark each as APPLY or SKIP with a one-line reason.

### Step 3: Compose the Prompt

Assemble the prompt using the selected techniques. Follow the Claude-Specific Formatting Rules below.

### Step 4: Review

Before delivering, check:
- [ ] Is anything redundant or conflicting?
- [ ] Would a human with no context understand what to do?
- [ ] Is the prompt as short as it can be without losing clarity?
- [ ] Are XML tags used for any structured input, context, or examples?

---

## Technique Catalog

Each technique includes: what it does, when to use it, when to skip it, and a pattern.

---

### T1: Role Assignment

**What:** Assign a persona or expertise level to Claude.
**When to use:** The task requires domain-specific tone, depth, or perspective.
**When to skip:** Generic tasks where any knowledgeable person could answer. Simple factual lookups.

**Pattern:**
```
You are a [specific role] with [relevant experience/expertise]. [Optional: what makes this role's perspective unique].
```

**Example:**
```
You are a senior product manager with 10+ years in B2C marketplaces. You specialize in balancing user experience with business metrics.
```

---

### T2: Context & Motivation

**What:** Explain *why* the task matters, *how* success is measured, and provide broader situational knowledge.
**When to use:** The task requires judgment calls, prioritization, or understanding the "bigger picture." Especially important for agents and sub-agents.
**When to skip:** Self-contained tasks with no ambiguity about purpose (e.g., "convert this CSV to JSON").

**Pattern:**
```xml
<context>
We are [doing what] for [whom/what product]. The goal is [objective].
Success looks like [measurable outcome].
[Any constraints, timeline, or strategic context].
</context>
```

---

### T3: Output Format & Constraints

**What:** Define exactly what the output should look like — format, length, structure, and boundaries.
**When to use:** Always consider this. Apply explicitly when format matters (JSON, tables, specific sections) or when you need to constrain behavior.
**When to skip:** Truly open-ended creative tasks where constraining format would hurt quality.

**Pattern:**
```xml
<output_format>
Respond in [format: JSON / Markdown / plain text / table].
[Length constraint: e.g., "Keep each bullet under 20 words."]
[Structure: e.g., "Use these exact section headers: ..."]
</output_format>

<constraints>
- [Constraint 1]
- [Constraint 2]
</constraints>
```

---

### T4: Examples (Few-Shot)

**What:** Provide positive and/or negative examples of desired input-output pairs or behaviors.
**When to use:** When output format or quality is hard to describe but easy to show. When Claude keeps getting something wrong (negative examples). When tone or style matters.
**When to skip:** Simple tasks. Tasks where over-anchoring to examples would reduce creativity.

**Pattern:**
```xml
<examples>
  <example type="positive">
    <input>[Sample input]</input>
    <output>[Desired output]</output>
  </example>
  <example type="negative">
    <input>[Sample input]</input>
    <output>[Undesired output]</output>
    <why_bad>[Explanation]</why_bad>
  </example>
</examples>
```

---

### T5: Avoid Leading Questions

**What:** Frame questions neutrally to avoid biasing Claude's analysis.
**When to use:** Ideation, analysis, evaluation, competitive research — anything where objectivity matters.
**When to skip:** Tasks where you explicitly want a specific angle or advocacy.

**Pattern:**
```
❌ "Why is X better than Y?"
✅ "What are the strengths and weaknesses of X compared to Y? Be brutally honest."
```

---

### T6: Raise the Stakes

**What:** Frame the task as high-importance to encourage deeper reasoning.
**When to use:** When the output is genuinely high-stakes (executive report, critical decision). When Claude is being lazy or superficial.
**When to skip:** Routine tasks. Overuse dilutes the effect.

**Pattern:**
```
This analysis will be presented to [important audience]. Accuracy and depth are critical.
```

---

### T7: Plan, Reflect, Persist (Agentic)

**What:** Ask Claude to plan before acting, reflect after each step, and keep going until objectives are fully met.
**When to use:** Agent prompts. Multi-step tasks. Complex workflows where Claude might stop prematurely.
**When to skip:** Single-turn, single-step tasks.

**Pattern:**
```xml
<execution_rules>
Plan your approach before taking action. After each step, reflect on the results and adapt.
Continue iterating until all objectives are fully met — do not stop after completing only part of the task.
If you encounter an obstacle, try an alternative approach before asking for help.
</execution_rules>
```

---

### T8: Encourage Tool Use (Agentic)

**What:** Explicitly list available tools and when to use them. Reduces hallucination and guessing.
**When to use:** Agent prompts or any scenario with available tools/functions.
**When to skip:** Prompts without tool access.

**Pattern:**
```xml
<tools_guidance>
Always use the following tools instead of guessing:
- [ToolName]: Use when [condition]. 
- [ToolName]: Use when [condition].
[Optional: specify order of operations]
</tools_guidance>
```

---

### T9: Chain-of-Thought (Step-by-Step)

**What:** Provide explicit step-by-step instructions for complex reasoning.
**When to use:** Multi-step analysis, decision-making, math, or logic. Tasks where the reasoning path matters as much as the answer.
**When to skip:** Simple tasks. When using thinking/extended thinking (Claude handles CoT internally). Avoid conflicting steps.

**Pattern:**
```
Follow these steps:
1. [First step]
2. [Second step]  
3. [Third step]
```

> **Claude-specific note:** When extended thinking is enabled, prefer general instructions ("think thoroughly") over prescriptive step-by-step plans. Claude's internal reasoning often exceeds what you'd prescribe.

---

### T10: Prompt Chaining (Multi-Turn)

**What:** Break a complex task into separate sequential prompts, each building on the previous output.
**When to use:** When you need to inspect intermediate outputs. When a single prompt would be too complex. Pipeline/workflow scenarios.
**When to skip:** Tasks that fit naturally in a single prompt. When latency matters.

**Pattern:**
```
Prompt 1: "[Task context]. In this step, [specific sub-task]. Do not include anything else."
Prompt 2: "[Task context]. Given [output of step 1], now [next sub-task]."
```

> **Note:** This technique affects how you *structure the workflow*, not how you write a single prompt. When applying this technique, output each prompt separately and label them.

---

### T11: Clarifying Questions (Agentic/Chatbot)

**What:** Instruct Claude to identify assumptions and ask clarifying questions before acting.
**When to use:** Chatbots, agents, or any scenario where the user's intent is ambiguous. Also useful for reducing hallucination risk.
**When to skip:** Tasks with clear, complete specifications.

**Pattern:**
```xml
<clarification_rules>
Before taking action, list 2-3 assumptions that must be true for your approach to work.
If you're not confident in any assumption, ask a clarifying question.
Bias toward finding the answer yourself (using tools or context) before asking the user.
</clarification_rules>
```

---

### T12: Internal Artifacts (Agentic/Reasoning)

**What:** Ask Claude to create reusable intermediate artifacts (personas, criteria, frameworks) that inform subsequent tasks.
**When to use:** Complex workflows where shared context across steps improves consistency. Persona-based evaluation. Multi-criteria analysis.
**When to skip:** Simple, standalone tasks.

**Pattern:**
```
First, define [artifact: persona / evaluation criteria / framework].
Then, use that [artifact] to [perform the actual task].
```

---

### T13: Long Context Management

**What:** Strategies for working with large documents (20K+ tokens).
**When to use:** When providing extensive reference material, multiple documents, or large codebases.
**When to skip:** Short-context tasks.

**Pattern:**
```xml
<documents>
  <document index="1">
    <source>[source identifier]</source>
    <document_content>[content]</document_content>
  </document>
</documents>

[Instructions and query go AFTER the documents]
```

**Rules:**
- Place documents at the **top**, instructions at the **bottom**
- Wrap each document in indexed `<document>` tags
- For grounding: "Only use the provided documents to answer. If the answer isn't in the documents, say so."
- For balanced: "Use the provided documents as primary context, supplementing with your knowledge when confident."

---

### T14: Structured Input (XML/Markdown/JSON)

**What:** Use structured markup to separate different types of content in the prompt.
**When to use:** Complex prompts with multiple sections (instructions + context + examples + constraints). Always use for prompts with variable inputs.
**When to skip:** Very short, simple prompts where structure adds overhead.

**Pattern:**
```xml
<role>[Role description]</role>

<context>[Background and motivation]</context>

<instructions>
[What to do, step by step if needed]
</instructions>

<input>
{{variable_content}}
</input>

<output_format>[Expected format]</output_format>
```

---

## Claude-Specific Formatting Rules

These are **always applied** when composing the final prompt, regardless of which techniques are selected:

1. **Use XML tags** to separate sections — Claude parses XML tags unambiguously. Use `<instructions>`, `<context>`, `<input>`, `<examples>`, `<constraints>`, `<output_format>`, etc.

2. **Use `{{double_brackets}}`** for variable placeholders — this is the Claude Console standard.

3. **Tell Claude what TO DO**, not what NOT to do — Instead of "Don't use bullet points," say "Write in flowing prose paragraphs."

4. **Be specific about format** — "Use markdown tables" is better than "present the data clearly."

5. **Place long context at the top, instructions at the bottom** — improves response quality by up to 30%.

6. **Wrap examples in `<example>` tags** — separates them from instructions so Claude doesn't confuse them.

7. **Use clear, descriptive tag names** — `<evaluation_criteria>` is better than `<data>`.

8. **Nest tags for hierarchy** — e.g., `<documents>` containing multiple `<document index="n">`.

---

## Output Format

When delivering the generated prompt, use this structure:

```markdown
### Techniques Applied
- **T[n]: [Name]** — [1-line reason for inclusion]
- **T[n]: [Name]** — [1-line reason for inclusion]

### Techniques Skipped (notable)
- **T[n]: [Name]** — [1-line reason for skipping]

### Generated Prompt

[The complete, ready-to-use prompt]

### Usage Notes
- [Any notes about variables to fill, chaining order, or customization tips]
```

---

## Rules

1. **Less is more** — A prompt with 3 well-chosen techniques beats one with 14 poorly applied ones. Every sentence should earn its place.
2. **Don't over-engineer simple tasks** — "Summarize this document" doesn't need a role, examples, chain-of-thought, and internal artifacts. It might just need an output format.
3. **XML tags are your default structure** — Claude processes them natively and unambiguously. Always prefer XML over markdown for prompt structure.
4. **Variables use `{{double_brackets}}`** — Consistent with Claude Console. Always identify what's variable vs. fixed.
5. **Test and iterate** — The generated prompt is a starting point. If the first response isn't right, give constructive feedback and try again. Developing AI intuition through iteration is the most powerful technique of all.
6. **Match complexity to task** — A chatbot system prompt needs different techniques than a one-shot analysis prompt. An agent prompt is different from a content generation prompt. Read the task first.
7. **No conflicting instructions** — If using step-by-step (T9), make sure steps don't contradict each other. Claude's latest models are exceptionally good at instruction following — conflicting instructions will produce unpredictable results.
8. **Consider the model** — Claude's latest models (Opus 4.6, Sonnet 4.6) are more concise, less verbose, and better at instruction following than predecessors. Over-prompting that was necessary before may now cause overtriggering.
