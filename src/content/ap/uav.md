---
description: UAV is the mode of flight by commands. The operator sets the heading, altitude and airspeed, the autopilot holds them. Fly here, points of interest.
---

# UAV: flight by commands

In UAV the autopilot flies, the operator only tells it where: the heading, the altitude and the
airspeed. All regulators work. A new heading turns the vehicle on a smooth arc, a new altitude
starts a climb or a descent at the speed it keeps.

![A new heading turns the vehicle](assets/diagrams/uav-scene.svg)

## When to use it

- **Flying without a mission**: look around, follow a road, go to a point shown by the crew.
- **After a manual mode**: the vehicle is handed from [RPV](rpv.md) to the autopilot here.
- **Changing the plan in flight**: leave the mission, fly by commands, then pick a waypoint to
  go back to [WPT](wpt.md).

## How it works

At the start the vehicle keeps its current heading. An airplane takes the cruise speed
`shiva.perf.VC` and climbs to the safe altitude `shiva.perf.altitude` if it is lower.

| How | Does |
| --- | --- |
| `cmd.pos.bearing` | New heading. Also a click on the heading scale of the [EFIS](../gcs/efis.md) |
| `cmd.pos.altitude` | New altitude. Also a click on the altitude scale |
| `cmd.pos.airspeed` | New airspeed. Also a click on the speed scale |
| **Fly here** on the map | The heading turns to that point |
| A point of interest, `cmd.proc.pi` | The heading turns to it |
| A waypoint, `cmd.proc.wp` | Switches to [WPT](wpt.md) from that waypoint |

## In Ground Control

The flight display shows **UAV** and the magenta marks of the set heading, altitude and speed.
The quick buttons are [WPT](wpt.md) and [LANDING](landing.md); the UV page has NEXT and CANCEL.

## Good to know

- **Fly here** points the heading once. To stay over a place use [STBY](stby.md).

Source code: `src/modules/shiva/proc/uav` in the firmware.
