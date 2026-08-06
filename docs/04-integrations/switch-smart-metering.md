# Switch Electric — Smart Metering

## What it is

Switch Electric is the reported reference meter and gateway choice for the TAS Hub electrical system (see [`../02-architecture-blueprint/electrical-and-metering.md`](../02-architecture-blueprint/electrical-and-metering.md)). Treat the product, its installation position, and available data as items to verify against current manufacturer documentation and the approved local design.

## What it enables

| Capability | Operational use |
|---|---|
| Real-time generation/consumption data | Daily status checks (see [`../03-operational-playbook/daily-operations.md`](../03-operational-playbook/daily-operations.md)) |
| Historical usage trends | Spotting gradual panel/battery degradation before it becomes an outage (see [`../02-architecture-blueprint/solar-power-system.md`](../02-architecture-blueprint/solar-power-system.md)) |
| Remote visibility | Monitoring hub energy status without being physically on-site |
| Usage-based tracking | Internal budgeting, and — if the hub model later allocates costs across multiple resident teams/startups — a fair, measurable basis for that allocation |

## Why metering matters beyond "nice to have" monitoring

Solar + battery systems fail gradually far more often than they fail suddenly — panel output degrades a few percent at a time from dust or minor damage, batteries lose capacity slowly with age and cycling. Without metering data, these gradual failures are invisible until the system can no longer meet peak load, which shows up as an unexplained outage at the worst possible time. With metering data, the same degradation is visible as a trend line weeks or months before it becomes a failure — turning a reactive incident into a scheduled maintenance/replacement decision.

## Integration points

- Feeds directly into the weekly/monthly maintenance checks in [`../03-operational-playbook/maintenance-schedule.md`](../03-operational-playbook/maintenance-schedule.md).
- Abnormal readings are a primary trigger for the incident response process in [`../03-operational-playbook/incident-response.md`](../03-operational-playbook/incident-response.md).
- Historical data is a useful input when planning a second/subsequent hub's sizing (see [`../02-architecture-blueprint/sizing-worksheet.md`](../02-architecture-blueprint/sizing-worksheet.md)) — real measured load data from an operating hub is far more reliable than the estimation-based worksheet alone.

## Setup and access

> Refer to Switch Electric's current documentation and installer guidance for physical installation and dashboard/account setup — this doc covers the metering layer's role within the TAS Hub model.

## If you don't use Switch Electric

Any suitable smart meter or energy-monitoring gateway can fill this role when it meets the approved electrical design, provides the needed data, and has clear account, alert, privacy, and support ownership. The operating requirement is usable energy visibility, not a particular vendor.
