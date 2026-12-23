---
description: Geofences are zones of the mission. Shiva checks the flight area, the no-fly zones and the termination zones, reports them, and in avoid mode turns the vehicle away from a no-fly zone. Roles, shapes, reactions and settings.
---

# Geofence

The zones are drawn in the [mission planner](../gcs/plugins/missionplanner.md) and uploaded with
the [mission](mission.md). Shiva checks where the vehicle is and, if asked, turns it away from
the no-fly zones.

![Geofence](assets/diagrams/geofence.svg)

## Modes

`shiva.safety.geo`:

| Mode | Does |
| --- | --- |
| off | The zones are ignored (default) |
| report | The state of the zones is computed and shown, the flight is not changed |
| avoid | The same, and the vehicle turns away from the no-fly zones |

The geofence works when Shiva is on, the mode is not off and the mission has at least one zone.
The console shows *geo: enabled* with the number of zones. It is set up again after every
parameter save and every mission upload.

## Roles of a zone

The safe distance D is two loiter radii (`2 × shiva.perf.radius`).

| Role | State | Reaction |
| --- | --- | --- |
| SAFE: flight area | `est.geo.safe`: ok deep inside, warning closer than 2 D to the edge, critical outside. `est.geo.sdist`: distance to the edge, negative inside | Status only |
| DENY: no-fly zone | `est.geo.avoid`: off (no such zones), ok, active. `est.geo.adist` | In **avoid** mode the heading is turned away |
| TERM: termination zone | `est.geo.term`: active inside, warning closer than 2 D outside. `est.geo.tdist` | Status only: the firmware does not terminate the flight by itself |
| AUX | `est.geo.aux`: inside, outside. `est.geo.xdist` | None, for scripts |

Several zones of one role count as one: inside any flight area is inside.

## How the vehicle turns away

Inside a no-fly zone the vehicle heads for the closest edge. Outside but closer than D it heads
away from the edge, the more the closer it is. The [heading regulator](reg-hdg.md) may then fly
only within a sector around that escape heading: ±36° at the edge, wider farther away. The flight
mode does not change: in WPT the vehicle goes around the zone and back to its route.

## Shapes

| Shape | Notes |
| --- | --- |
| Circle | The radius is kept in steps of 100 m |
| Polygon | At least 3 points |
| Line | The left side of the line (from the first point to the second) is inside. Counts only alongside the line |

The bottom and top altitudes of a zone are kept in the mission but not checked: the zones work
at any altitude.

## Good to know

- One zone is checked every 100 ms, so with many zones the state updates more slowly.
- Without a valid position the geofence waits.
- The state values are in the telemetry and can be shown in the [numbers](../gcs/numbers.md)
  panel or used by a [script](script.md), for example to act on a TERM zone.

Source code: `src/modules/shiva/geofence` in the firmware.
