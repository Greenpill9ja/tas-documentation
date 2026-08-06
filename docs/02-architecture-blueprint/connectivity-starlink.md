# Connectivity — Satellite Internet Reference

## 1. Why satellite, not local ISP/fiber

Satellite internet is one reported reference choice. Choose a connectivity service after assessing local availability, reliability, cost, data policy, support, redundancy, installation permissions, and the community's actual needs. Do not assume satellite is the best or available choice for every site.

## 2. Reported reference setup

| Component | Spec |
|---|---|
| Kit | Starlink Gen 3 / V4 standard kit reported; verify current local availability, hardware, service terms, and power draw |
| Dish mounting | Roof or pole mount, subject to an obstruction survey and approved structural/wind design |
| Router | Select a managed network design appropriate to the service, privacy, support, and segmentation requirements |

## 3. Dish placement

Starlink performance is highly sensitive to **obstructions** — trees, nearby buildings, and even the hub's own solar array can block the dish's view of the sky and cause dropouts. Before final mounting:

1. Use Starlink's official app/obstruction-mapping tool to scan the candidate mounting location.
2. Mount clear of the solar array's shadow path and clear of any structure that will grow (trees) or be added later (future buildings) into the sightline.
3. Secure the mount against wind load — the dish has a large surface area and acts like a sail in strong wind if under-secured.

## 4. Network setup considerations

- **Segment the network** if the hub will serve multiple concurrent uses (general user Wi-Fi, staking-node compute, any hub management/admin systems) — putting the staking node and general public Wi-Fi on the same flat network is a security and reliability risk. A basic VLAN-capable router behind the Starlink unit is a worthwhile addition even on a tight budget.
- **Bandwidth allocation/QoS**: if the hub runs concurrent workshops with many users streaming or downloading, apply basic traffic shaping so the staking node's uptime-critical traffic isn't starved by general usage spikes.
- **Uptime monitoring:** define the alert owner, backup contact, account recovery process, and response target. Do not rely on a dashboard that nobody is responsible for checking.
- **Data or connectivity metering:** decide whether it is needed, document the purpose, privacy basis, retention period, and access controls before collecting user data.

## 5. Power draw

Starlink's power draw is modest but continuous (the dish self-heats/de-ices and stays active). Include it explicitly in the load calculation in [`sizing-worksheet.md`](sizing-worksheet.md) rather than treating it as negligible — over 24 hours, a "small" continuous load adds up.

**📷 Image checkpoint:** `images/04-connectivity-and-staking/` — dish mounting, obstruction scan results, router/network cabinet.

## 6. Checklist

- [ ] Obstruction scan completed before final mounting
- [ ] Dish mount secured against local wind load
- [ ] Network segmented (general Wi-Fi vs. staking-node/admin traffic)
- [ ] Uptime monitoring in place
- [ ] Starlink power draw included in overall load sizing
