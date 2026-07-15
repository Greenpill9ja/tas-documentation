# Ethereum Staking — Software & Operations Layer

## Relationship to the hardware blueprint

This doc covers the **software/operations** layer of the staking node. For the physical hardware spec, placement, power, and network requirements, see [`../02-architecture-blueprint/ethereum-staking-node.md`](../02-architecture-blueprint/ethereum-staking-node.md).

## Core operational responsibilities

| Responsibility | Why it matters |
|---|---|
| Client software installation and updates | Staking clients (execution + consensus layer software) require regular updates for security and protocol compatibility |
| Sync and attestation monitoring | Direct link to node revenue — missed attestations reduce rewards |
| Uptime alerting | Catch outages within minutes, not when someone happens to check |
| Key/custody management | Security-critical; follow official Ethereum staking guidance, not ad hoc practice |
| Node partner coordination | If using a staking-infrastructure partner (Nodebridge Africa in the reference build), maintain a clear support/escalation relationship |

Greenpill Dev with their Staking Protocol will Lead this from education to setup (OBOL, LIDO , DAPP NODE)

## Monitoring setup

At minimum, monitor and alert on:

- **Node online/offline status**
- **Sync status** (is the node fully synced with the network, or falling behind)
- **Attestation performance** (missed vs. successful attestations over time)
- **Hardware health** (disk usage/wear, temperature, memory usage on the mini-PC units)

Route alerts to whoever holds the Technical/Node Operator role (see [`../03-operational-playbook/staffing-and-roles.md`](../03-operational-playbook/staffing-and-roles.md)) — don't rely on someone noticing a dashboard.

## Connection to hub revenue and budgeting

Staking rewards, net of any node-partner fee arrangement, are a hub revenue source that should be tracked alongside the funding model in [`../05-funding-and-impact/README.md`](../05-funding-and-impact/README.md). Over time, as more historical data accumulates, this revenue can be used to model how much of a hub's ongoing operating cost (see [`../03-operational-playbook/maintenance-schedule.md`](../03-operational-playbook/maintenance-schedule.md)) the staking node realistically offsets — an important number for long-term sustainability planning and for evaluating whether the staking-node investment is worth replicating at future hub sites.

## Security note

This documentation intentionally does **not** provide specific validator key management, custody, or wallet-security instructions — that's a specialized security domain with serious consequences for getting wrong, and belongs in official Ethereum staking documentation and/or guidance from your specific staking-infrastructure partner, not in a general hub-operations blueprint. If you're setting up a staking node for the first time, treat key management as its own dedicated research and setup task before going live.
