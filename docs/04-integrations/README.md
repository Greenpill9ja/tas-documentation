# 04 · Operating Capabilities & Options

This section separates the operating capabilities a hub needs from the tools used by the Awka reference program. A replicating hub may choose different tools, but it must make ownership, data handling, support, and continuity explicit.

## Capability map

| Capability | Minimum decision | Reference implementation |
|---|---|---|
| Operational records | Who logs sessions, maintenance, incidents, and access, and where are records retained? | [`GreenGoods`](greengoods-documentation.md) |
| Impact and funder reporting | Which measures are public, who verifies them, and what privacy rules apply? | [`Karma GAP`](karma-gap-impact-tracking.md) |
| Energy visibility | Who sees alerts, owns the meter account, and responds to abnormal readings? | [`Switch Electric`](switch-smart-metering.md) |
| Optional revenue compute | Is the business case, custody model, security support, and downtime risk approved? | [`Ethereum staking`](ethereum-staking-integration.md) |

## Required operating controls

Before launch, document an owner and backup for operational records, energy alerts, incident escalation, account recovery, and any data sharing with funders or tool providers. These controls are required even when a different software product is selected.

## Optional revenue compute

Ethereum staking is not a prerequisite for a useful TAS Hub. Treat it as a separate, optional system with its own custody, security, client-compatibility, monitoring, taxation, support, and financial-risk review. Do not represent expected revenue as operating certainty.
