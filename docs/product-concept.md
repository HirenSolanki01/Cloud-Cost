# Product Concept

## Problem

Cloud bills grow across many services, teams, and accounts. Finance sees the total spend, but engineering owns the technical decisions that create the spend. The gap is not only visibility; it is the lack of clear, owner-specific actions.

Cloud Cost Intelligence turns cloud cost data into ranked actions that engineering and finance can use together.

## What We Built

This submission is a browser-based MVP that demonstrates the core product experience:

- Monthly cloud spend trend and forecast.
- Spend breakdown by service and owning team.
- Ranked recommendations with savings, priority, confidence, effort, and owner.
- Anomaly watchlist for unusual cost movement.
- API preview for how the same data would be served in production.
- CSV export for finance reviews, BI tools, or ticket creation.
- Explainable recommendation model and real-life operating workflow.

The MVP uses sample data so judges can evaluate the product without cloud credentials, billing exports, or a live AWS account.

## Who Uses It

- **Engineering leadership:** prioritizes cost work without asking every team for manual analysis.
- **Finance:** understands why the bill moved and which savings are realistic.
- **Team leads:** receive concrete actions tied to their services.
- **Platform / FinOps:** builds governance, tracking, and optimization workflows.

## Core Product Idea

The product is not just a cost dashboard. It is an action-ranking system.

A normal billing dashboard answers:

> Where did we spend money?

This product answers:

> Which team should take which action first, why, and how much will it save?

## Recommendation Logic

Each recommendation is ranked using four practical dimensions:

- **Impact:** estimated monthly savings.
- **Confidence:** quality and consistency of the underlying usage data.
- **Owner clarity:** whether the responsible team can be identified.
- **Effort:** estimated complexity, operational risk, and reversibility.

This helps avoid a common FinOps failure: recommending large theoretical savings that teams do not trust or cannot safely execute.

## Current MVP vs Production

| Area | MVP | Production |
|---|---|---|
| Data source | Bundled sample data | Billing exports, usage metrics, tags, account metadata |
| Insight logic | In-browser JavaScript | Backend insight engine |
| Storage | None | Data warehouse or relational database |
| Identity | Not required | SSO, RBAC, audit logs |
| Workflow | CSV export | Ticketing, Slack/Teams, BI, approval workflows |
| Deployment | Static browser app | Web app, API service, scheduled ingestion jobs |

## Why This Is Useful In Real Life

In a real company, cloud costs keep moving every day. A team needs more than a monthly bill review. They need a repeated operating loop:

1. Ingest fresh cost and usage data.
2. Normalize data by team, service, product, and environment.
3. Detect waste and anomalies.
4. Rank actions by value and confidence.
5. Assign owners.
6. Track accepted, rejected, and completed recommendations.
7. Measure realized savings in future billing periods.

The MVP demonstrates this loop with enough fidelity to explain the full product.
