# 4. Data Analytics

## North Star Framework

### What is the North Star Metric (NSM)?
A single metric that captures the core value your product delivers to customers. According to Sean Ellis, it should NOT be directly tied to business revenue — it should reflect customer value.

### Characteristics of a Good NSM
- Reflects the value customers get from the product
- A leading indicator of sustainable growth
- Measurable and actionable
- Understandable across the organization
- The team can influence it

### NSM Examples by Product Type
| Product Type | Example NSM |
|---|---|
| Marketplace | Successful transactions |
| Streaming | Watch time |
| SaaS | Weekly active users completing core action |
| Social media | Daily meaningful interactions |
| E-commerce | Purchase completions (orders retained) |

### Input Metrics
The NSM decomposes into 3-5 **Input Metrics** that teams directly influence:
- These are leading indicators of the NSM
- Each team should own specific input metrics
- Changes in input metrics predict NSM movement

### NSM vs. OMTM (One Metric That Matters)
| | North Star Metric | OMTM |
|---|---|---|
| **Focus** | Core customer value | Current growth stage focus |
| **Origin** | Sean Ellis / PLG | Lean Startup (Lean Analytics) |
| **Duration** | Long-term, stable | Changes with growth stage |
| **Can be same?** | Yes, but not required | Yes, but not required |

---

## AARRR (Pirate Metrics) Framework

Created by Dave McClure. Covers five stages of the growth funnel:

### 1. Acquisition — How users find you
- **Key Metrics**: CPA (Cost Per Acquisition), CAC (Customer Acquisition Cost), Bounce Rate, CTR
- Focus on channels that attract the RIGHT audience, not just big numbers

### 2. Activation — User experiences core value
- **Key Metrics**: Time to Value (TTV), activation rate, onboarding completion rate
- A smoother activation → higher retention later

### 3. Retention — Users keep coming back
- **Key Metrics**: Churn Rate, Retention Rate (1/7/30-day), Cohort Retention, Feature Retention
- Focus on delivering repeatable value tied to NSM
- Reduce friction to re-engage

### 4. Revenue — Monetization
- **Key Metrics**: MRR, ARPU, LTV, LTV:CAC Ratio, Net Revenue Retention
- Balance top-line revenue with sustainable profitability

### 5. Referral — Users bring others
- **Key Metrics**: Referral rate, NPS, Viral Coefficient, K-Factor
- Make the product itself more useful when shared (e.g., Dropbox storage referrals)

---

## HEART Framework (Google)

Created by Google's UX research team (Kerry Rodden, Hilary Hutchinson, Xin Fu).

### The Five Dimensions
| Dimension | Definition | Example Metrics |
|---|---|---|
| **Happiness** | User satisfaction | CSAT, NPS, CES, in-app surveys |
| **Engagement** | Depth & frequency of interaction | Sessions/user, watch time, actions/session |
| **Adoption** | New users & feature uptake | Sign-ups, feature adoption rate, TTV |
| **Retention** | Users returning over time | D1/D7/D30 retention, cohort curves |
| **Task Success** | Efficiency completing tasks | Completion rate, time-on-task, error rate |

### Implementation Steps
1. **Goals** — What desired outcomes? (e.g., improve onboarding)
2. **Signals** — What user actions indicate success/failure?
3. **Metrics** — Map signals to specific HEART metrics

> Not every product needs all five. Focus on what aligns with your strategy.

---

## Funnel Analysis

### What is Funnel Analysis?
Tracking users through sequential steps to identify where they drop off.

### Common Product Funnels
- **Acquisition Funnel**: Visit → Sign-up → Activation
- **Purchase Funnel**: Browse → Search → View → Add to Cart → Checkout → Purchase
- **Onboarding Funnel**: Account Created → Profile Setup → First Action → Aha Moment

### Best Practices
1. **Define clear conversion events** for each step
2. **Measure drop-off rates** between steps
3. **Segment by user cohort** (new vs. returning, channel, device)
4. **Set benchmarks** and track improvement over time
5. **Pair with qualitative research** — funnels show WHERE users drop; interviews show WHY

---

## Cohort Analysis

### What is Cohort Analysis?
Grouping users by a shared characteristic (usually sign-up date) and tracking their behavior over time.

### Two Types of Cohorts
1. **Acquisition Cohorts** — Grouped by when they signed up (easier to start)
2. **Behavioral Cohorts** — Grouped by actions taken (deeper insight, e.g., "users who completed onboarding")

### How to Read a Cohort Table
- **Rows**: Cohort groups (e.g., "Jan 2026 sign-ups")
- **Columns**: Time periods after joining (Week 1, Week 2, ...)
- **Values**: Retention % or conversion %
- Look for patterns: improving retention curves = product is getting stickier

### Best Practices
1. **Prioritize leading indicators** — early complaints predict future churn
2. **Combine qualitative insights** — talk to users in drop-off cohorts
3. **Avoid vanity metrics** — focus on retention, not raw user counts
4. **Iterate constantly** — new problems emerge after fixing old ones

### DIY Cohort Analysis
- Export data to Excel
- Upload to ChatGPT-4o with prompt: "Think step-by-step to generate a cumulative cohort analysis table"

---

## Metric Selection: Are You Tracking the Right Metrics?

### 8 Types of Metrics Every PM Should Understand
1. **Quantitative** (what is happening) vs. **Qualitative** (why it's happening)
2. **Vanity** (looks good, not actionable) vs. **Actionable** (drives decisions)
3. **Exploratory** (finding new patterns) vs. **Reporting** (tracking known metrics)
4. **Leading** (predicts future) vs. **Lagging** (reflects past)
5. Always prefer **ratios** over absolute numbers
6. Track **changes over time**, not snapshots
7. **Segment** metrics by user group, channel, device

### Common Mistakes
- Tracking too many metrics (focus on 3-5 that matter)
- Only looking at lagging indicators (revenue, churn already happened)
- Ignoring qualitative data alongside quantitative
- Not establishing baselines before experiments

---

## The Ultimate List of Product Metrics

### Categories
- **Engagement**: DAU, MAU, DAU/MAU ratio, session duration, feature usage
- **Retention**: D1/D7/D30 retention, churn rate, cohort curves
- **Revenue**: MRR, ARR, ARPU, LTV, LTV:CAC, payback period
- **Growth**: New users, activation rate, referral rate, viral coefficient
- **Quality**: NPS, CSAT, CES, error rate, support tickets
- **Efficiency**: Time to value, onboarding completion, task completion rate
