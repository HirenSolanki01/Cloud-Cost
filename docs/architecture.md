# Architecture Diagram

```mermaid
flowchart LR
  A["Sample cloud usage exports"] --> B["Ingestion adapter"]
  B --> C["Normalized cost model"]
  C --> D["Insight engine"]
  D --> E["Recommendation ranking"]
  D --> F["Anomaly detection"]
  E --> G["Dashboard MVP"]
  F --> G
  C --> H["API layer"]
  E --> H
  F --> H
  H --> I["CSV / ticketing / BI export"]
```

## MVP Architecture

The prototype runs entirely in the browser with bundled sample data. The `app.js` file acts as the sample data source, insight engine, recommendation ranking layer, and UI controller.

This was an intentional MVP choice. It lets evaluators open the product without cloud credentials, infrastructure setup, or a database, while still showing the core product loop.

## Production Target

In production, the same boundaries would become separate services:

- **Ingestion adapter:** imports billing exports, usage metrics, tags, account metadata, and commitment coverage.
- **Normalized cost model:** converts raw provider records into team, product, environment, service, and resource-level cost facts.
- **Insight engine:** detects waste patterns such as idle compute, underutilized databases, orphaned storage, anomalous data transfer, and low commitment coverage.
- **Recommendation ranking:** scores savings by impact, confidence, implementation effort, owner clarity, and risk.
- **API layer:** exposes dashboards, recommendations, anomalies, and exports.
- **Dashboard:** helps finance and engineering teams act on prioritized savings.

## Production View

```mermaid
flowchart TB
  A["Cloud billing exports"] --> D["Raw data lake / warehouse"]
  B["Usage and utilization metrics"] --> D
  C["Tags, accounts, teams, cost centers"] --> D
  D --> E["Normalization jobs"]
  E --> F["Cost fact tables"]
  F --> G["Insight engine"]
  G --> H["Recommendation store"]
  G --> I["Anomaly store"]
  H --> J["Secure API"]
  I --> J
  F --> J
  J --> K["Web dashboard"]
  J --> L["CSV / BI / ticketing integrations"]
```

## Core Data Model

| Entity | Purpose |
|---|---|
| Cost fact | Stores normalized cost by provider, account, service, resource, team, product, environment, and billing period. |
| Utilization fact | Stores resource usage such as CPU, memory, storage, network, and database load. |
| Ownership mapping | Maps accounts, tags, services, and cost centers to teams. |
| Recommendation | Stores title, action, owner, savings, confidence, effort, priority, status, and verification baseline. |
| Anomaly | Stores unusual cost movement, suspected driver, severity, and investigation status. |
| Export / audit event | Tracks downloads, workflow changes, and integration events. |

## Key Design Decisions

- **Use sample data in the MVP:** reduces setup friction and keeps the demo reliable.
- **Keep recommendations explainable:** finance and engineering need to trust why an action is ranked.
- **Separate raw and normalized data in production:** preserves auditability and allows replay when rules improve.
- **Use asynchronous processing:** cloud billing exports can be large, so expensive insight jobs should not run during dashboard requests.
- **Track confidence:** incomplete tags or missing metrics should reduce confidence instead of hiding uncertainty.
