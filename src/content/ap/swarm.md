---
description: The swarm module flies several vehicles in formation after a master. Roles, the slot of a slave, parameters and how to turn it on.
---

# Swarm: formation flight

The master flies its own route. The slaves repeat its commands (speed, altitude, bearing) and
correct them to hold their slot next to it. The module is in the firmware of NAV R41 and of the
simulator.

![Swarm formation](assets/diagrams/swarm.svg)

## Roles

| `shiva.swarm.mode` | What the vehicle does |
| --- | --- |
| `off` | No swarm, the module is not started |
| `master` | 5 times a second sends its commands and its position |
| `slave` | Follows the master in the `UAV` procedure; with no master data for 10 s goes to `STBY` |

A slave that flies `WPT` or `STBY` joins the formation by itself when the master starts it.

## Parameters

Group `shiva.swarm` of the NAV node.

| Parameter | Meaning |
| --- | --- |
| `id` | Swarm ID of the vehicle |
| `offset.dx`, `dy`, `dz` | Slot: m forward and right of the master along its track, m below it |
| `bearing.kp`, `tc` | How sharply the slave turns to its slot; `kp` = 0 turns the correction off |
| `bearing.limit` | Largest bearing correction, deg |
| `speed.kp` | Speed change per m of `ltrack`; 0 turns it off |
| `speed.lp` | Speed stays within `VC` ± `lp`, not below `VSO` |

## Turn it on

1. Set `shiva.swarm.mode` = `master` on one vehicle and `slave` on the others, set the slots.
2. In Ground Control: **Tools**, [**Swarm**](../gcs/plugins/swarm.md), enter the master in
   **Unit Callsign**, turn on **Enable**. Twice a second it passes the master data to every
   other vehicle of the fleet.

Try it in the simulator first.

## Mandala

| Path | Meaning |
| --- | --- |
| `cmd.swarm.mode` | `off`, `auto`, `manual` |
| `cmd.swarm.dx`, `dy`, `dz` | Slot now in use |
| `cmd.swarm.bearing`, `speed` | Bearing and speed the slave is told to fly |
| `est.wpt.xtrack`, `ltrack` | Slave off its slot: across and along the track, m |

Source code: `src/modules/swarm` in the firmware, `src/Plugins/Tools/Swarm` in Ground Control.
