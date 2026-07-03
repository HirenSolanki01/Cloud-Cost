# Real-Life Implementation

## Production Data Flow

1. **Cloud billing ingestion**
   - Import AWS Cost and Usage Reports or equivalent exports from other providers.
   - Run scheduled jobs daily or hourly depending on business need.
   - Store raw billing records for auditability.

2. **Usage and utilization ingestion**
   - Pull CPU, memory, storage, network, database, and container metrics.
   - Join utilization with billing records using account, service, region, resource ID, and tags.

3. **Ownership mapping**
   - Use tags such as `team`, `product`, `environment`, and `cost_center`.
   - Fall back to account ownership or service ownership rules when tags are incomplete.
   - Flag unowned spend as a governance issue.

4. **Normalized cost model**
   - Convert raw provider data into consistent facts:
     - Month
     - Provider
     - Account
     - Service
     - Resource
     - Team
     - Product
     - Environment
     - Cost
     - Utilization

5. **Insight engine**
   - Detect underutilized compute.
   - Detect idle or orphaned resources.
   - Identify storage lifecycle opportunities.
   - Identify commitment coverage opportunities.
   - Flag unusual spend increases.
   - Estimate savings and confidence.

6. **Recommendation workflow**
   - Rank actions by impact, confidence, owner clarity, and effort.
   - Assign each action to an owner team.
   - Export to CSV, ticketing tools, or BI dashboards.
   - Track status such as new, accepted, rejected, implemented, and verified.

## Example Production Scenario

The Platform team owns preview environments. The system sees compute spend rising faster than product traffic. It joins billing data with utilization metrics and detects that many preview instances are active during weekends with low CPU usage.

The recommendation engine creates an action:

- Title: Rightsize low-utilization compute groups.
- Owner: Platform.
- Savings: Estimated monthly reduction.
- Confidence: High because usage is consistently low.
- Effort: Medium because autoscaling and scheduling rules need review.
- Action: Downsize steady-state instances and schedule non-production workloads.

Priya, the Head of Engineering, exports the recommendation list for the weekly review. The Platform lead validates the action, implements it, and next month the dashboard verifies whether spend decreased.

## Production Architecture

The production version would use these components:

- **Frontend dashboard:** self-service views for finance, engineering, and team leads.
- **API service:** secure access to summaries, recommendations, anomalies, and exports.
- **Ingestion jobs:** scheduled import of billing and utilization data.
- **Processing engine:** normalization, anomaly detection, and recommendation ranking.
- **Database / warehouse:** historical cost facts, recommendations, workflow status, and audit logs.
- **Integration layer:** CSV, ticketing, Slack/Teams, BI tools, and alerts.

## Non-Functional Requirements

### Security

- SSO for user authentication.
- Role-based access by team, account, and cost center.
- No long-lived cloud credentials in the frontend.
- Secrets stored in a managed secret store.
- Audit logs for recommendation status changes and exports.

### Scalability

- Partition cost data by billing period, account, service, and provider.
- Process large exports asynchronously.
- Cache dashboard summaries.
- Use incremental ingestion to avoid reprocessing all historical records.

### Performance

- Pre-aggregate dashboard metrics.
- Keep expensive recommendation jobs out of request paths.
- Use pagination and filters for recommendation APIs.
- Target fast dashboard load times by serving summarized data.

### Reliability

- Retry failed ingestion jobs.
- Track data freshness for each source.
- Preserve raw import files for replay.
- Alert when billing data, metrics, or ownership mappings are missing.

### Data Quality

- Validate required tags and ownership mappings.
- Show confidence levels when data is incomplete.
- Keep assumptions visible so savings are not treated as guaranteed.

## Deployment Path

For a hackathon, the MVP can be hosted as a static site.

For production:

- Host the frontend on a CDN-backed static hosting service.
- Deploy the API as a containerized service.
- Run ingestion and insight jobs on a scheduler.
- Store raw and normalized cost data in a warehouse or relational database.
- Use CI/CD for tests, linting, build, and deployment.
