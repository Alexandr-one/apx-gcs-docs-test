---
description: STBY is the waiting mode. An airplane circles the point where the mode was set, a VTOL hovers. The radius, the direction and the points of interest.
---

# STBY: wait

STBY makes the vehicle wait. An airplane circles the point where the mode was set, at the
cruise speed and at least the safe altitude. A VTOL hovers over the point.

![The vehicle circles high over the point](assets/diagrams/stby-scene.svg)

## When to use it

- **A pause** in the mission: the crew decides, the vehicle waits in a known place.
- **Holding over a place** while the payload works.
- **Waiting for the landing**: the runway is busy or the weather changes.

## How it works

The center of the circle is the position at the moment STBY was set. The radius is
`shiva.perf.radius`; a positive radius circles clockwise, a negative one the other way.

| How | Does |
| --- | --- |
| **ADJ**, `cmd.proc.adj` | Bigger or smaller circle |
| `cmd.pos.radius` below zero | Circles the other way |
| **RESET** | The radius back to `shiva.perf.radius`, the circle starts again. A VTOL switches between hover and a circle |
| A point of interest, `cmd.proc.pi` | Circles that point with its radius |
| A waypoint, `cmd.proc.wp` | Switches to [WPT](wpt.md) |

## In Ground Control

The flight display shows **STBY**, the map shows the circle. The quick buttons are
[WPT](wpt.md) and [LANDING](landing.md), the UV page has **RESET**.

## Good to know

- The altitude and the speed can be changed in STBY as in [UAV](uav.md).
- A VTOL with a radius near zero flies straight to the point and hovers there.

Source code: `src/modules/shiva/proc/stby` in the firmware.
