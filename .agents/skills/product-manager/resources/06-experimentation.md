# 6. Experimentation

## The Ultimate Validation Experiments Library

### Categories of Experiments

#### 1. Discovery Experiments (Problem Space)
- **Customer Interviews** — understand needs, pains, behaviors
- **Surveys** — validate patterns at scale
- **Observation / Contextual Inquiry** — watch users in their environment
- **Diary Studies** — users log behavior over time
- **5-Second Tests** — test first impressions of designs
- **Card Sorting** — understand how users categorize information

#### 2. Validation Experiments (Solution Space)
- **Smoke Tests / Fake Doors** — test demand before building
- **Concierge MVP** — deliver the service manually to learn
- **Wizard of Oz** — fake the automation, human behind the scenes
- **Painted Door Test** — a button/CTA to gauge interest (nothing behind it)
- **Landing Page Tests** — test value propositions and positioning
- **A/B Testing** — statistical comparison of variants
- **First-Click Testing** — where users click first on new designs
- **Prototype Testing** — usability tests with clickable prototypes

#### 3. Scaling Experiments
- **A/B Testing at Scale** — multivariate with statistical significance
- **Feature Flags / Phased Rollouts** — gradually expose to % of users
- **Cohort-Based Experiments** — test on specific user segments

---

## MVP: Everything You Need to Know

### MVP vs. MMP vs. MLP
| Concept | Definition | When to Use |
|---|---|---|
| **MVP** (Minimum Viable Product) | Smallest thing that tests your hypothesis | Early validation, unproven ideas |
| **MMP** (Minimum Marketable Product) | Smallest thing you can sell/release | First launch, enough value to charge |
| **MLP** (Minimum Lovable Product) | Smallest thing users will love and share | When UX/delight is critical for adoption |

### MVP Is NOT a Crappy Product
> MVP is an experiment, not a product release. It's designed to test one or more hypotheses with minimum effort.

### Types of MVPs / Pretotypes
1. **The Fake Door** — a button or page that doesn't work yet
2. **The Pinocchio** — a non-functional prototype that looks real
3. **The Mechanical Turk** — manual process disguised as automated
4. **The Provincial** — launch in one small market first
5. **The Landing Page** — capture interest without building
6. **The Concierge** — manually provide the service
7. **The One-Night Stand** — a one-time, time-limited offering

---

## Pretotyping (Alberto Savoia — ex-Google)

### "Build The Right It Before You Build It Right"

> Most new ideas fail, not because of execution, but because they were the wrong ideas. Pretotypes help you test if a market/idea exists before investing significant resources.

### The Law of Market Failure
- Most new products fail in the market regardless of execution
- Pretotyping answers: "Would people want this even if we build it perfectly?"

### Pretotyping Techniques
- **The Mechanical Turk** — simulate the technology manually
- **The Pinocchio** — create a physical/visual mockup
- **The Fake Door** — offer something and see if people try to buy
- **The Provincial** — test in a small, representative market
- **XYZ Hypothesis**: "At least X% of Y will Z" (e.g., "At least 10% of visitors will click 'Buy Now'")

---

## A/B Testing 101

### What is A/B Testing?
A controlled experiment comparing two (or more) variants to determine which performs better on a specific metric.

### Key Concepts
- **Control (A)**: Current experience
- **Variant (B)**: Modified experience  
- **Statistical Significance**: Confidence that results aren't random (typically 95%)
- **Sample Size**: Enough users to detect meaningful differences
- **Duration**: Run long enough to account for weekly patterns (at minimum 1-2 weeks)

### When to Use A/B Testing
- Optimizing conversion funnels
- Testing UI/UX changes
- Validating pricing changes
- Comparing messaging/copywriting
- Any reversible, measurable change

### When NOT to Use A/B Testing
- Not enough traffic for statistical significance
- Testing fundamentally different products (use qualitative methods)
- Ethical concerns with the variants
- When the change is clearly better (don't over-test the obvious)

### Best Practices
1. Test ONE variable at a time (or use multivariate testing)
2. Define your success metric BEFORE launching
3. Don't peek at results too early (wait for statistical significance)
4. Account for novelty effects (users may engage more because it's new)
5. Document all tests, results, and learnings
6. Consider the impact on secondary metrics

### Marty Cagan on A/B Testing
> A/B testing is "the gold standard" but "depends on significant levels of traffic to determine results quickly."

---

## Jobs-to-be-Done (JTBD) Framework

### Core Concept
Customers don't buy products — they "hire" products to do a job.

> "People don't want a quarter-inch drill; they want a quarter-inch hole." — Theodore Levitt

### The JTBD Structure
**When _____ [situation], I want to _____ [motivation], so I can _____ [expected outcome].**

### Outcome-Driven Innovation (Tony Ulwick)
- Customers use ~50-150 desired outcomes to measure success on any job
- Format: **[Direction] + [Metric] + [Object of Control]**
- Example: "Minimize the time to compare financing options"
- **Opportunity Score** = Importance + max(Importance - Satisfaction, 0)
- High importance + low satisfaction = biggest opportunities

### Three Types of Jobs
1. **Functional Jobs** — practical task (e.g., "get from A to B")
2. **Emotional Jobs** — how the user wants to feel (e.g., "feel confident about my car choice")
3. **Social Jobs** — how the user wants to be perceived (e.g., "be seen as a smart buyer")

---

## Assumption Prioritization Canvas

### How to Identify and Test the Right Assumptions

#### Step 1: List All Assumptions
For each solution idea, enumerate assumptions about:
- **Value** — will customers find this valuable?
- **Usability** — can they figure out how to use it?
- **Feasibility** — can we build it?
- **Viability** — does it work for the business?
- **Ethics** — are there unintended negative consequences?

#### Step 2: Prioritize Using the Canvas
Plot assumptions on a 2x2:
- **X-axis**: How critical is this assumption? (if wrong, does the idea fail?)
- **Y-axis**: How much evidence do we have? (high evidence = low risk)

**Prioritize**: High criticality + Low evidence = Test first

#### Step 3: Design the Cheapest Test
- For each high-priority assumption, design the smallest experiment
- Use the validation experiments library to select the right method
- Define success criteria BEFORE running the experiment
