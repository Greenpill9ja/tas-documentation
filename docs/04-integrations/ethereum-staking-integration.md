# Optional Ethereum Staking — Software & Operations Layer

## Relationship to the hardware blueprint

This optional document covers the **software and operations** layer of a staking node. It does not authorize a staking deployment or provide custody instructions. For physical hardware, placement, power, and network considerations, see [`../02-architecture-blueprint/ethereum-staking-node.md`](../02-architecture-blueprint/ethereum-staking-node.md).

## Core operational responsibilities

| Responsibility | Why it matters |
|---|---|
| Client software installation and updates | Staking clients (execution + consensus layer software) require regular updates for security and protocol compatibility |
| Sync and attestation monitoring | Direct link to node revenue — missed attestations reduce rewards |
| Uptime alerting | Catch outages within minutes, not when someone happens to check |
| Key/custody management | Security-critical; follow official Ethereum staking guidance, not ad hoc practice |
| Node partner coordination | If using a staking-infrastructure partner (Nodebridge Africa in the reference build), maintain a clear support/escalation relationship |

Assign a named technical owner and backup before setup. Record the selected client stack, support arrangement, monitoring account owner, update process, incident runbook, and custody boundary in the project-specific as-built record.

## Monitoring setup

At minimum, monitor and alert on:

- **Node online/offline status**
- **Sync status** (is the node fully synced with the network, or falling behind)
- **Attestation performance** (missed vs. successful attestations over time)
- **Hardware health** (disk usage/wear, temperature, memory usage on the mini-PC units)

Route alerts to whoever holds the Technical/Node Operator role (see [`../03-operational-playbook/staffing-and-roles.md`](../03-operational-playbook/staffing-and-roles.md)) — don't rely on someone noticing a dashboard.

## Connection to hub revenue and budgeting

If a hub elects to operate a staking system, record actual net results, operating costs, fees, taxes, downtime, and support effort alongside the funding model in [`../05-funding-and-impact/README.md`](../05-funding-and-impact/README.md). Do not budget assumed rewards as a guaranteed operating-cost offset.

## Security note

This documentation intentionally does **not** provide specific validator key management, custody, or wallet-security instructions — that's a specialized security domain with serious consequences for getting wrong, and belongs in official Ethereum staking documentation and/or guidance from your specific staking-infrastructure partner, not in a general hub-operations blueprint. If you're setting up a staking node for the first time, treat key management as its own dedicated research and setup task before going live.
