# API Design

Base path: `/v1`

## `GET /summary`

Returns executive-level cost posture.

```json
{
  "forecastCost": 124800,
  "previousMonthCost": 112900,
  "trendPercent": 10.5,
  "identifiedSavings": 21700,
  "optimizationScore": 74
}
```

## `GET /services`

Returns cost and utilization by service.

Query parameters:

- `team`: optional team filter
- `from`: optional start month
- `to`: optional end month

```json
{
  "items": [
    {
      "service": "Compute",
      "team": "Platform",
      "cost": 48200,
      "utilization": 44,
      "wastePercent": 24
    }
  ]
}
```

## `GET /recommendations`

Returns ranked optimization actions.

Query parameters:

- `team`: optional owner team filter
- `priority`: optional `High`, `Medium`, or `Low`
- `minSavings`: optional minimum monthly savings

```json
{
  "items": [
    {
      "id": "rec-001",
      "title": "Rightsize low-utilization compute groups",
      "ownerTeam": "Platform",
      "priority": "High",
      "monthlySavings": 9200,
      "confidence": 88,
      "effort": "Medium",
      "action": "Downsize 18 steady-state instances and move batch workers to scheduled autoscaling windows."
    }
  ]
}
```

## `PATCH /recommendations/{id}`

Updates workflow state for an action.

```json
{
  "status": "accepted",
  "assignee": "platform-lead@example.com",
  "targetDate": "2026-07-17"
}
```

## `GET /anomalies`

Returns unusual cost movements that need investigation.

```json
{
  "items": [
    {
      "title": "Compute spend rose 19% in 7 days",
      "detail": "Platform preview environments stayed active over the weekend.",
      "severity": "medium"
    }
  ]
}
```

## `POST /exports/recommendations`

Creates an export for CSV, BI tooling, or ticketing workflows.

```json
{
  "format": "csv",
  "filters": {
    "team": "Platform",
    "priority": "High"
  }
}
```
