# Incident Response

## Severity levels

| Level | Definition | Example | Response time target |
|---|---|---|---|
| **Critical** | Immediate safety risk, or complete loss of power/connectivity | Electrical fault with fire risk, total system outage | Immediate |
| **High** | Core function degraded but not fully down | Staking node offline, battery discharging abnormally fast | Same day |
| **Medium** | Non-critical system issue | One panel underperforming, minor furniture damage | Within the week, next maintenance window |
| **Low** | Cosmetic or very minor | Paint touch-up needed, minor cable tidying | Next scheduled maintenance |

## Response process

1. **Stop and assess.** If there's any safety risk (electrical, fire, structural), prioritize evacuating/securing the space over diagnosing the system.
2. **Contain.** If safe to do so, isolate the affected system (e.g. switch off the affected circuit at the distribution panel) rather than letting a fault propagate.
3. **Escalate per severity.** Critical/High incidents go to the Infrastructure/Maintenance Lead and Hub Coordinator immediately (see [`staffing-and-roles.md`](staffing-and-roles.md)); Medium/Low can wait for scheduled review.
4. **Diagnose and repair**, involving a qualified electrician/technician for anything beyond routine troubleshooting.
5. **Document resolution** — what the root cause was, what fixed it, and whether it changes the maintenance schedule or BOM going forward (e.g. if a component failed early, that's worth flagging in the repo's issue tracker as a build note for other replicators).
6. **Post-incident review** for anything Critical or High — a short written note on what happened and what (if anything) should change structurally to prevent recurrence.

## Specific scenarios

**Total power loss (battery depleted, no solar recovery):**
- Check smart meter history to identify when discharge became abnormal — this points to either a load spike, a generation drop, or a fault.
- If a backup grid/generator tie-in exists, use it to restore service while diagnosing root cause.
- If not, prioritize diagnosing and restoring solar/battery function immediately — treat as Critical.

**Starlink/connectivity outage:**
- Confirm it's not a broader service-provider outage (check Starlink status channels) before assuming a local hardware/obstruction fault.
- Check physical dish/mount and obstruction status if the outage is localized.

**Staking node downtime:**
- Confirm whether the cause is power, network, or hardware/software — check each layer in that order since it's usually the fastest to isolate.
- Given the financial impact of extended downtime (see [`../02-architecture-blueprint/ethereum-staking-node.md`](../02-architecture-blueprint/ethereum-staking-node.md)), treat unresolved node downtime beyond a few hours as High severity even if everything else in the hub is functioning normally.

**Security incident (break-in, theft, unauthorized access):**
- Secure the space, do not disturb the scene, contact appropriate campus/local authorities per your site's protocol.
- Log the incident and review the access control model in [`access-and-scheduling.md`](access-and-scheduling.md) for any needed changes.

## Contact log template

Maintain a simple, always-current contact sheet (physical and/or digital) with:

- Hub Coordinator and backup
- Infrastructure/Maintenance Lead and backup
- Qualified electrician contact
- Starlink/ISP support
- Staking infrastructure partner support
- Local emergency services / campus security
