# Preventive Maintenance Schedule

Preventive maintenance is what keeps a TAS Hub's uptime promise real. Reactive-only maintenance (fixing things only after they fail) undermines the entire model — it's the same power/connectivity unreliability the hub exists to solve, just delayed.

## Daily

| System | Task |
|---|---|
| Power system | Glance at inverter/battery status display for fault codes |
| Connectivity | Confirm Starlink status normal |
| General | Visual walk-through for any obvious physical issue |

## Weekly

| System | Task |
|---|---|
| Solar array | Visual inspection for dust/debris/bird droppings buildup, cracked panels, loose mounting hardware |
| Battery/inverter | Review smart meter data for any abnormal discharge/charge pattern |
| Staking node | Confirm sync status and attestation performance are within expected range |
| Furniture/interior | General wear check, tighten any loose fittings |

## Monthly

| System | Task |
|---|---|
| Solar array | Physical cleaning (more frequent in dusty/harmattan-affected or high-pollen seasons) |
| Electrical | Check all DC/AC connectors for corrosion, confirm distribution panel labeling still accurate |
| Battery | Confirm battery management system (BMS) reporting is healthy, no cell imbalance warnings if your battery exposes this data |
| Connectivity | Re-run Starlink obstruction check if any nearby vegetation/structure has changed |
| Fire safety | Confirm fire extinguisher pressure/inspection tag current |

## Quarterly

| System | Task |
|---|---|
| Structural | Inspect cladding, roof mounting points, foundation area for settlement/drainage issues |
| Electrical | Full system inspection ideally by a qualified electrician — grounding, wiring integrity, breaker function |
| Staking node | Hardware inspection — dust buildup inside enclosure, storage health check (SSD wear indicators) |
| Documentation | Review and update the wiring diagram / operational binder against any changes made during the quarter |

## Annual

| System | Task |
|---|---|
| Solar array | Full performance audit — compare actual generation output against expected output for panel age/degradation curve |
| Battery | Capacity check against original nameplate spec to track degradation |
| All systems | Full BOM/asset review — what's been replaced, what's approaching end-of-life, budget for the coming year's replacements |

## Logging

Every maintenance action — routine or not — should be logged in [GreenGoods](../04-integrations/greengoods-documentation.md). This creates the maintenance history needed to spot recurring problems (e.g. a battery consistently underperforming its spec) and feeds directly into impact/operational transparency reporting.

## Escalation

If a maintenance check surfaces something beyond routine handling (electrical fault, structural concern, node downtime with financial impact), move immediately to [`incident-response.md`](incident-response.md) rather than deferring it to the next scheduled maintenance window.
