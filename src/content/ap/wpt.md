---
description: WPT flies the mission. How a waypoint is passed, line tracking, altitude along the leg, actions at a point, points of interest and the end of the mission.
---

# WPT: mission flight

WPT flies the waypoints of the mission one by one. At every point it does the actions set for
it in the mission, and after the last point the vehicle goes to [LANDING](landing.md).

![The route of a mission with a point of interest](assets/diagrams/wpt-scene.svg)

## When to use it

- **The planned flight**: the route is drawn in the
  [mission planner](../gcs/plugins/missionplanner.md) and uploaded before the takeoff.
  [TAKEOFF](takeoff.md) hands over to WPT by itself.
- **Back to the route** from [UAV](uav.md) or [STBY](stby.md): pick a waypoint.

## How it works

At the start the airspeed is at least `shiva.perf.VC` and the altitude at least
`shiva.perf.altitude`. The vehicle flies to the waypoint `cmd.proc.wp`.

A point is passed when the vehicle is closer than `shiva.bearing.radius` (m), or when it flies
by and the bearing to the point turns faster than `shiva.bearing.trig` (deg/s). Then the
actions of the point are done, `cmd.proc.stage` grows by one and the next point is taken. The
console shows *Waypoint passed (n)*.

| Waypoint field | Does |
| --- | --- |
| **Line tracking** | Fly along the line from the previous point, not straight to the point |
| **Altitude** | The altitude of the point |
| **AMSL mode** | The altitude is above the sea, not above home |
| **Altitude tracking** | Change the altitude smoothly along the whole leg |

The first point is always flown straight to it.

![Altitude along the mission](assets/diagrams/wpt-alt.svg)

## Actions of a waypoint

| Action | Does |
| --- | --- |
| **Speed** | The airspeed after the point, between `VSO` and `VNE` |
| **POI** | Circle a point of interest: its radius, turns and time, then go on to the next point |
| **Script** | Run a function of the [onboard script](script.md) |
| **Cam** | One shot, or shots every **Dist** meters or every **Time** seconds |

A point of interest is left when both its time and its turns are done. The time counts from
the moment the vehicle is on the circle.

## In Ground Control

The flight display shows **WPT**, the map shows the current waypoint. The quick buttons are
[STBY](stby.md) and [LANDING](landing.md). On the UV page **NEXT** and **PREV** jump to the next
or the previous waypoint, **ADJ** changes the radius of the circles.

## Good to know

- The mission is not repeated: after the last point it is always LANDING, with the message
  *Mission accomplished*. To keep flying, pick a waypoint or switch to STBY before the end.
- An altitude below the safe altitude gives a warning.
- The vehicle keeps flying a little to one side of the line (a servo zero, a small slip): set
  `shiva.bearing.trim.tc` to 30–60 s. The autopilot then learns the steady correction in
  straight flight and adds it to the bank, up to `shiva.bearing.trim.max` (5° by default). It
  starts again on every flight.
- A VTOL flies the mission at the cruise speed too.

Source code: `src/modules/shiva/proc/wpt` in the firmware.
