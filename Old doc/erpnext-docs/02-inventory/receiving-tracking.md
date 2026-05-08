# Receiving & Publishing Tracking

> Operational SLA monitoring dashboard that tracks how fast cars move through the publishing pipeline — a key performance tool for operations management.

## Workspace: Receiving & Publishing Tracking

**URL:** `/app/receiving-&-publishing-tracking`

### SLA Summary Cards

| Stage | Count | SLA Status |
|-------|-------|------------|
| All Pending Cars | 2,356 | ❌ Failed SLA |
| Pending Shipping | 1,746 | ❌ Failed SLA |
| Ready For Shipping | 267 | ❌ Failed SLA |
| Pending Polish | 177 | ❌ Failed SLA |
| Pending Photography | 58 | ❌ Failed SLA |
| Post In Review | 39 | ❌ Failed SLA |

> **Note:** In the QA environment, all items show "Failed SLA" which may indicate test data. In production, this provides real-time visibility into bottlenecks.

### Analytics

| KPI | Value | Description |
|-----|-------|-------------|
| Days Purchase To Post (Avg) | **14.95 days** | Average time from purchase to listing |

### Charts
- **Cars Published**: Trend line showing daily and monthly publishing volume
- **Sourcing Timeline**: Tracks the average days from purchase to post

---

## Purpose

This workspace is designed for **operations managers** to:
1. **Identify bottlenecks** — Which stage has the most pending cars?
2. **Monitor SLAs** — Are cars being processed within target timeframes?
3. **Track throughput** — How many cars are published per day/week?
4. **Optimize resources** — Where to allocate more staff (polish, photography, etc.)

---

## SLA Targets

The platform uses time-based SLAs for each stage. When a car exceeds the target time at any stage, it's flagged as "Failed SLA." This data is critical for:
- Weekly operational reviews
- Team performance assessment
- Resource allocation decisions
