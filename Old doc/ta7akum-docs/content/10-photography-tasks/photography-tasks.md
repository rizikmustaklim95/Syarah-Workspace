# Photography Tasks

> **What it is**: Manage **photography assignments** — create tasks for photographers, assign cars to be photographed, and track completion.

---

## What is a Photography Task?

A photography task is a **work order** telling a photographer: "Go photograph this car at this location." Tasks include:

| Field | Description |
|-------|-------------|
| **Car/Post** | Which car needs photography |
| **Template** | Which photography template to follow (angles, photo count, specifications) |
| **Photographer** | Who is assigned (or unassigned for any photographer to claim) |
| **Dealer/Location** | Where the car is physically located |
| **Priority** | Normal / High / Urgent |
| **Status** | Active / Completed / Cancelled |
| **Color** | Expected exterior/interior color for the photo template |
| **Created By** | Which admin created the task |

---

## Task Lifecycle

```
Task Created (by admin)
    │
    ▼
Assigned to a photographer (or claimed from queue)
    │
    ▼
Photographer completes on their app
├── Takes all required photos per template
├── Selects colors and features
└── Submits for review
    │
    ▼
Submission appears in Photography Task Submissions
    │
    ▼
Content team reviews and approves/rejects
```

---

## Business Context

- **Workload management**: How many tasks are in queue vs. completed?
- **Template compliance**: Are photographers following the correct template for each car type?
- **Turnaround time**: How quickly from task creation to photography completion?

---

> **Parent**: [← Content](../README.md)
