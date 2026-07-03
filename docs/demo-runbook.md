# Demo Runbook

## Demo Goal

Show that Cloud Cost Intelligence is not only a dashboard. It is a decision system that helps finance and engineering agree on the highest-value cloud cost actions.

## One-Minute Opening

Cloud spend usually fails in the handoff between finance and engineering. Finance knows the bill is increasing, but engineering needs specific, safe, owner-assigned actions. Our product converts cost and usage data into ranked recommendations with savings, confidence, effort, and team ownership.

This MVP uses sample data so the workflow is easy to evaluate without connecting a live cloud account.

## Demo Flow

1. **Start with the forecast**
   - Show current month forecast.
   - Explain that leadership immediately sees whether spend is rising.

2. **Show savings identified**
   - Explain that the product surfaces concrete savings opportunities, not only charts.
   - Connect this number to the recommendation list.

3. **Use the team filter**
   - Select a team such as Platform.
   - Show how the spend breakdown and recommendations narrow to that owner.
   - Explain that self-service ownership avoids long manual review cycles.

4. **Use the priority filter**
   - Select High priority.
   - Show that the list becomes focused on the most urgent action.

5. **Explain a recommendation**
   - Read one action end to end:
     - What is the action?
     - Who owns it?
     - How much can it save?
     - How confident is the product?
     - How hard is implementation?

6. **Show anomalies**
   - Explain that the product also detects unusual spend movement.
   - Position anomalies as investigation triggers, not automatic blame.

7. **Show API preview**
   - Explain that the dashboard is only one client.
   - The same data can power BI tools, ticketing, and automation.

8. **Export recommendations**
   - Click export.
   - Explain how finance or engineering leads can take actions into weekly planning.

9. **Close with production path**
   - Point to the Recommendation Model and Real-Life Workflow sections.
   - Explain the future architecture: ingest, normalize, detect, rank, assign, verify.

## Questions To Be Ready For

### Is this connected to AWS?

No. The MVP uses sample data to demonstrate the product logic without requiring credentials. In production, the ingestion adapter would connect to billing exports, usage metrics, tags, and account metadata.

### How are recommendations generated?

Recommendations are ranked by impact, confidence, owner clarity, and effort. Production rules would use utilization metrics, billing trends, resource metadata, and tagging quality.

### How do you avoid unsafe recommendations?

The product exposes confidence and effort. Risky changes are not automatically applied. Teams validate and approve actions before implementation.

### How do you know savings were achieved?

The production system compares future billing and utilization data against the recommendation baseline after implementation.

### What happens if tags are missing?

The product would fall back to account ownership and service ownership rules, then flag unowned spend as a governance issue.

### Why is this better than a normal cloud billing dashboard?

A billing dashboard shows where money went. This product prioritizes what to do next, who owns it, and how confident the team should be.

## Strong Closing

Our focus is actionability. The MVP proves the main product loop: cost visibility, owner-specific recommendations, anomaly detection, exports, and an API-ready design. The production version turns this into a repeatable FinOps operating system.
