# Cloud Cost Intelligence MVP

Cloud Cost Intelligence is a self-contained prototype for **Challenge 5 - Cloud Cost Intelligence**.

The product helps a growing SaaS company turn cloud spend data into ranked, owner-specific savings actions. The main idea is simple: finance and engineering should not only see where money was spent; they should know which action to take next, who owns it, how much it can save, and how confident the recommendation is.

## What Is Built

- Browser-based working MVP.
- Monthly cloud spend forecast and trend chart.
- Spend breakdown by service and team.
- Team and priority filters for self-service analysis.
- Ranked savings recommendations with owner, priority, confidence, effort, and monthly savings.
- Cost anomaly watchlist.
- CSV export for recommendations.
- API response preview.
- Explainable recommendation model.
- Real-life production workflow section.

## Run The Demo

Open `index.html` in a browser.

No install step, cloud account, AWS credentials, or live integration is required.

Optional local server:

```bash
python -m http.server 8021
```

Then open:

```text
http://127.0.0.1:8021/index.html
```

## Demo Story

1. Start with the current month forecast and trend.
2. Show total identified savings.
3. Filter by team to demonstrate owner-specific cost visibility.
4. Filter by priority to focus the highest-value actions.
5. Explain one recommendation using savings, confidence, effort, and owner.
6. Show anomalies as investigation triggers.
7. Show the API preview to explain production integration.
8. Export recommendations to demonstrate workflow handoff.
9. Close with the Recommendation Model and Real-Life Workflow sections.

## 🎥 Project Demo

This video demonstrates:

- Dashboard Overview
- Cost Analysis
- Team & Priority Filters
- Optimization Recommendations
- Cost Anomalies
- CSV Export

📹 Demo Video:
https://drive.google.com/file/d/1BdIPEcGcPnAhAoCgFZsY7rO-LPvawGA4/view?usp=sharing

## How It Works Today

The MVP runs entirely in the browser:

- `app.js` contains sample cost, service, recommendation, and anomaly data.
- JavaScript filters the data by team and priority.
- Summary metrics are recalculated when filters change.
- A canvas chart renders monthly spend.
- Recommendations can be exported as CSV.
- The API preview shows the intended backend response shape.

This keeps the demo reliable and easy to evaluate without requiring external cloud access.

## How It Works In Real Life

In production, this would become a full FinOps workflow:

1. Ingest billing exports, utilization metrics, tags, account metadata, and ownership data.
2. Normalize costs by team, service, product, environment, and resource.
3. Detect waste, anomalies, idle resources, and commitment opportunities.
4. Rank recommendations by impact, confidence, owner clarity, and effort.
5. Send actions to the dashboard, CSV, BI tools, or ticketing systems.
6. Track accepted, rejected, implemented, and verified recommendations.
7. Compare future billing periods to validate realized savings.

## Architecture

See [docs/architecture.md](docs/architecture.md).

The MVP is static, but the architecture document explains the production target: ingestion jobs, normalized cost model, insight engine, recommendation store, API layer, dashboard, and exports.

## API Documentation

See [docs/api-design.md](docs/api-design.md).

The proposed API includes:

- `GET /summary`
- `GET /services`
- `GET /recommendations`
- `PATCH /recommendations/{id}`
- `GET /anomalies`
- `POST /exports/recommendations`

## Documentation

- [Product Concept](docs/product-concept.md)
- [Architecture](docs/architecture.md)
- [API Design](docs/api-design.md)
- [Real-Life Implementation](docs/real-life-implementation.md)
- [Customer Journey](docs/customer-journey.md)
- [Demo Runbook](docs/demo-runbook.md)
- [Key Assumptions](docs/key-assumptions.md)
- [AI Tools Used](AI_TOOLS_USED.md)

## Evaluation Mapping

| Evaluation Area | How This Submission Addresses It |
|---|---|
| Working Product | Static MVP with dashboard, filters, recommendations, anomalies, export, and API preview. |
| Innovation & Product Thinking | Focuses on action ranking, owner clarity, and confidence, not just cost visualization. |
| Solution Architecture & NFRs | Documents production ingestion, normalization, insight engine, API, security, scalability, and reliability. |
| Business Understanding | Targets finance-engineering handoff, team ownership, savings prioritization, and leadership reporting. |
| Engineering Quality | Small, readable frontend, clear separation of data/rendering logic, docs, and demo runbook. |
| Final Demo | Demo runbook provides a structured walkthrough and Q&A answers. |

## Assumptions

See [docs/key-assumptions.md](docs/key-assumptions.md).

Important MVP assumptions:

- Sample data is used instead of live cloud integrations.
- Costs are monthly USD run-rate values.
- Team ownership comes from tags or account metadata in production.
- Savings are estimates and should be verified after implementation.
- Recommendations require human approval before production changes.

## Current Limitations

- No live AWS, Azure, or GCP integration yet.
- No backend database in the MVP.
- No authentication or role-based access in the static prototype.
- No automated test suite yet.
- Presentation deck is planned separately.

## Suggested Next Build Steps

1. Add a backend API around the documented endpoints.
2. Add a small database schema for cost facts, recommendations, and anomalies.
3. Add sample automated tests for filtering and recommendation ranking.
4. Add workflow statuses such as new, accepted, rejected, implemented, and verified.
5. Add a hosted demo link.
