# Optional Ethereum Staking Node Infrastructure

## 1. Purpose

An Ethereum staking node is an optional revenue-compute system. A TAS Hub can meet its community purpose without one. Adopt it only when its business case, custody boundary, client requirements, power resilience, connectivity, monitoring, support, and local compliance responsibilities have been approved separately.

## 2. Reference hardware

| Component | Spec | Notes |
|---|---|---|
| Compute units | 2 × mini-PC reported | Reported reference hardware; not a current deployment recommendation |
| RAM | 16GB reported | Verify against the selected clients and operating-system requirements |
| Storage | 2TB NVMe SSD reported | Verify capacity, endurance, growth, backup, and replacement plan |
| CPU | 6th-generation Intel Core i5 reported | Verify compatibility, performance, and support status |

The reported two-unit arrangement does not itself establish redundancy. Document the actual node roles, failure domains, backup/recovery plan, and operator handoff before relying on it.

## 3. Why this matters for uptime requirements

Ethereum staking has real **penalties for downtime** (missed attestations reduce validator rewards, and prolonged or repeated downtime can trigger more serious penalties). This is the direct technical link between the *solar + battery + Starlink* systems documented earlier and the staking node's viability as a revenue source: **the node is only a good investment if the power and connectivity backing it are genuinely reliable.** This is why the staking-node/connectivity circuit is specified as dedicated and protected in [`electrical-and-metering.md`](electrical-and-metering.md) — an outage there isn't just an inconvenience, it's a direct financial cost.

## 4. Setup considerations

- **Physical placement:** ventilated, dust-protected location within the hub — compute hardware running continuously generates heat and is sensitive to the dust levels common in the same environments where this documentation is likely to be used.
- **Network:** connected via the segmented/prioritized network path described in [`connectivity-starlink.md`](connectivity-starlink.md), not sharing raw bandwidth contention with general public Wi-Fi.
- **Power:** connected to the dedicated protected circuit described in [`electrical-and-metering.md`](electrical-and-metering.md), ideally with the inverter's UPS-style seamless switchover (battery-backed systems typically don't even notice a grid/generator transition, unlike systems relying on generator start-up delay).
- **Remote monitoring:** set up alerting for node health, sync status, attestation performance, and hardware capacity. Record the remote-access tool, account owner, recovery method, and access-review process; do not rely on someone physically checking a screen in the hub. The software and operations boundary is covered further in [`../04-integrations/ethereum-staking-integration.md`](../04-integrations/ethereum-staking-integration.md).
- **Custody and key management:** validator keys and any custody-related setup are a serious security topic beyond the scope of this physical-infrastructure blueprint — follow official Ethereum staking documentation and your staking-service partner's security guidance directly; do not treat this repo as security guidance for key management.

**📷 Image checkpoint:** `images/04-connectivity-and-staking/` — mini-PC units, mounting/enclosure, network and power cabling.

## 5. Checklist

- [ ] Business case, custody boundary, and named operator approved before deployment
- [ ] Compute hardware sized appropriately for the selected node software/client
- [ ] Placed in a ventilated, dust-protected location
- [ ] Connected to dedicated protected power circuit
- [ ] Connected via prioritized/segmented network path
- [ ] Remote health/uptime monitoring and alerting configured
- [ ] Recovery runbook, account ownership, support path, and update process tested
- [ ] Key management and custody handled per official staking documentation, not ad hoc
