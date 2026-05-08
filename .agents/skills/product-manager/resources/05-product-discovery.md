# 5. Product Discovery

## What is Product Discovery?

> Product Discovery is the most critical area for a Product Manager.

Product Discovery is the process of deciding WHAT to build. It involves:
1. **Exploring the Problem Space** — understanding customer needs, problems, and desires
2. **Exploring the Solution Space** — brainstorming solutions, formulating testable assumptions
3. **Identifying High-Risk Assumptions** — about value, usability, feasibility, viability, and ethics
4. **Testing Assumptions** — running small, rapid experiments before committing to build

### Problem Space vs. Solution Space
| | Problem Space | Solution Space |
|---|---|---|
| **Focus** | Understanding customer needs | Designing solutions |
| **Activities** | Interviews, analytics, observation | Prototyping, experiments, MVPs |
| **Output** | Opportunity map, JTBD, problem statements | Validated solutions, specs |
| **Risk** | Building the wrong thing | Building it wrong |

> Always start in the problem space. Teams that skip to solutions build features nobody wants.

---

## Continuous Product Discovery (Teresa Torres Model)

### The Opportunity Solution Tree (OST)
A visual framework connecting:
```
Product Outcome (goal)
├── Opportunity 1 (customer need/problem)
│   ├── Solution A → Experiment
│   └── Solution B → Experiment
├── Opportunity 2
│   ├── Solution C → Experiment
│   └── Solution D → Experiment
└── Opportunity 3
    └── Solution E → Experiment
```

### Weekly Discovery Cadence
- **Weekly customer touchpoint** — at minimum, interview one customer per week
- **Weekly opportunity assessment** — update the OST
- **Weekly assumption testing** — run at least one small experiment

### Beyond Customer Interviews (12 Sources of Insights)
Teresa Torres focuses primarily on interviews, but a comprehensive discovery practice includes:
1. Customer interviews (depth)
2. Product analytics (behavior patterns)
3. Sales team insights (prospect objections, common requests)
4. Customer support data (tickets, complaints, friction points)
5. Founder/leadership insights (market vision)
6. Surveys (scale of qualitative signals)
7. Market research (industry trends, competitor moves)
8. Usability testing (task completion, error rates)
9. Session recordings & heatmaps (actual user behavior)
10. Competitive analysis (gaps and opportunities)
11. Industry reports and analyst insights
12. Social media / community listening

> Don't confuse Customer Research with Product Discovery. Research informs discovery, but discovery also includes analytics, experiments, and synthesis.

---

## User Interviews: The Ultimate Guide

### Before the Interview
- Define clear research questions (what do you want to learn?)
- Recruit the right participants (existing users, churned users, prospects)
- Prepare an interview guide (not a script)
- Plan for 5-8 interviews per segment (saturation usually occurs around 5)

### During the Interview
- **Ask about past behavior**, not hypothetical futures
- **Use open-ended questions**: "Tell me about a time when..."
- **Follow the energy** — dig deeper when emotion appears
- **Don't pitch or validate** — you're learning, not selling
- **Capture verbatim quotes** — these are gold for stakeholder buy-in

### Key Interview Techniques
- **Five Whys** — Keep asking "why?" to reach root causes
- **Critical Incident Technique** — Ask about specific, memorable experiences
- **Jobs-to-be-Done framing** — "What were you trying to accomplish when you..."

### Common Interview Mistakes
- Leading questions ("Don't you think X is better?")
- Asking about feature preferences instead of problems
- Interviewing only happy customers
- Not separating interviewer and note-taker roles
- Interpreting a single interview as truth

### After the Interview
- Synthesize immediately (within 24 hours)
- Look for patterns across interviews
- Map insights to opportunities on the OST
- Share findings with the product trio

---

## User Journey Mapping

### What is a User Journey Map?
A visual representation of the steps a user takes to accomplish a goal with your product.

### Components of a Journey Map
1. **Persona** — who is the user?
2. **Scenario** — what are they trying to accomplish?
3. **Stages** — major phases of the journey
4. **Actions** — what the user does at each stage
5. **Thoughts** — what the user is thinking
6. **Emotions** — how the user feels (pain points vs. delights)
7. **Touchpoints** — where user interacts with product/brand
8. **Opportunities** — where you can improve the experience

### When to Use Journey Maps
- Onboarding new team members to customer experience
- Identifying pain points and moments of truth
- Aligning cross-functional teams on customer needs
- Prioritizing improvement areas

---

## Product Trio: Beyond the Obvious

> The Product Trio = Product Manager + Product Designer + Tech Lead (or Engineer)

### Why the Trio Matters
- PM brings value and viability perspective
- Designer brings usability perspective
- Tech Lead brings feasibility perspective
- Together they address all four risk categories

### How the Trio Works
- All three participate in customer interviews
- All three contribute to assumption identification
- Decisions are collaborative, not dictated by PM
- Trio is responsible for both discovery AND delivery

### Common Anti-Patterns
- PM decides everything, designer and engineer just execute
- Designer excluded from customer conversations
- Engineer only consulted late for "feasibility check"
- Too many people in discovery (keep it small, share broadly)

---

## Product Model First Principles (Marty Cagan / TRANSFORMED)

### Product Team Principles
1. **Empowered product teams** — teams are given problems to solve, not features to build
2. **Outcome ownership** — teams own outcomes, not outputs
3. **Product Trio** — PM, Designer, Tech Lead collaborate on discovery
4. **Minimize waste** — most ideas won't work, so validate before building
5. **Dual-track development** — discovery and delivery run in parallel

### Product Discovery Principles
6. **Address risks early** — value, usability, feasibility, viability, ethics
7. **Rapid experimentation** — small, fast, cheap experiments to test assumptions
8. **Evidence-based decisions** — data-informed, not gut-driven
9. **Test ideas responsibly** — in established companies, protect revenue and customers during experiments

### Product Delivery Principles
10. **Small, frequent, uncoupled releases** — at minimum every 2 weeks
11. **Instrumentation** — measure and collect data on product usage (telemetry)
12. **Monitoring** — observe system health to detect issues early
13. **Deployment infrastructure** — support rollbacks, A/B testing, feature flags

### Product Culture Principles
14. **Innovation culture** — encourage experimentation, tolerate failure
15. **Learning culture** — share insights, run retros, conduct post-mortems
16. **Customer-centric** — every team member understands and empathizes with users

---

## Risk Management for PMs

### Four Types of Risk (Marty Cagan)
1. **Value Risk** — Will customers want this? Will they buy/use it?
2. **Usability Risk** — Can users figure out how to use it?
3. **Feasibility Risk** — Can we build it with our technology and resources?
4. **Viability Risk** — Does this work for our business? (legal, financial, ethical)

### Risk Assessment Process
1. List all assumptions behind your idea
2. Categorize each assumption by risk type
3. Rate each assumption: likelihood of being wrong × impact if wrong
4. Test the highest-risk assumptions first
5. Use the cheapest, fastest experiment possible

### Ethics as a Risk Category
- Some argue ethics should be its own risk category
- At minimum, every team member should be able to raise ethical objections
- Consider: data privacy, inclusivity, unintended consequences, dark patterns
