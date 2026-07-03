# Key Assumptions

- The MVP uses assumed sample data and does not connect to live AWS accounts.
- Costs are represented as monthly USD run-rate values.
- Teams and services are mapped from tags or account ownership metadata.
- Utilization is simplified into a single percentage per service for the prototype.
- Savings estimates are monthly and pre-tax.
- Recommendation confidence is based on data completeness, usage consistency, and operational risk.
- Production implementation would require billing exports, usage metrics, tagging policy, identity controls, and audit logging.
- The most important product goal is actionable owner-specific savings, not generic cost reporting.
- Recommendations are decision-support outputs, not automatic infrastructure changes.
- Engineering owners validate and approve recommendations before implementation.
- Realized savings are verified in later billing periods against the recommendation baseline.
