---
description: The mission lives in the autopilot as one file. Its objects (waypoints, runways, taxiways, points of interest, geofences), the actions of a waypoint, how the mission is uploaded and checked, and which procedures use it.
---

# Mission

The mission is planned in the [mission planner](../gcs/plugins/missionplanner.md) of Ground
Control and uploaded to the autopilot. There it is one file, `mission`, kept in the memory of the
node: the vehicle flies it without the ground station.

![The objects of a mission](assets/diagrams/mission-objects.svg)

## Objects

| Object | Holds | Used by |
| --- | --- | --- |
| Waypoint | Position and the actions of the point. The altitude is an action too | [WPT](wpt.md), `cmd.proc.wp` |
| Runway | The touchdown point, the direction and length, the height above the sea (if not 0 it sets the home height), the approach length, the side of the circle (left or right) | [TAKEOFF](takeoff.md), [LANDING](landing.md), `cmd.proc.rw` |
| Taxiway | A chain of ground points | [TAXI](taxi.md), `cmd.proc.wp` |
| Point of interest | Position, the height of the point for the camera, the radius (0: hover over it), the turns and the time in minutes | UAV, STBY, WPT, `cmd.proc.pi` |
| Geofence | A zone: circle, polygon or line, and its role | [Geofence](geofence.md) |

## Actions of a waypoint

![When the actions apply](assets/diagrams/mission-wpt.svg)

| Action | When | Does |
| --- | --- | --- |
| Altitude | As soon as the point is chosen | `cmd.pos.altitude`, above home or above the sea (AMSL). With altitude tracking the altitude changes evenly along the leg. Below the safe altitude: a warning |
| Line tracking | As soon as the point is chosen | Fly along the line from the previous point, not straight to the point |
| Speed | After the point | `cmd.pos.airspeed`, kept between `VSO` and `VNE` |
| POI | After the point | Circle the point of interest, at least one turn, until both its turns and its time are done, then the next point |
| Script | After the point | Run a function of the [onboard script](script.md) by name |
| Camera | After the point | One shot, or shots every so many meters or milliseconds, see [Camera](cam.md) |

## Upload and checks

When Ground Control starts writing a mission, the old one stops counting. When the writing
ends, the autopilot checks the file (format, size up to 32 KB, checksum) and prints
*mission updated: title*. A wrong file gives *no mission*. The same check runs at power-on.

After a new mission is accepted:

- the [geofence](geofence.md) reads the zones again;
- WPT takes the current point again from the new mission;
- TAXI, TAKEOFF and LANDING take the runway or taxiway again; LANDING warns about a missing
  runway in any mode.

## Good to know

- After the last waypoint the vehicle always goes to LANDING, with *Mission accomplished*.
- **WPT with a missing waypoint, or with no mission at all, also goes to LANDING** (*Missing
  waypoint #n*). Check that a mission is uploaded before you switch to WPT.
- LANDING without runway 0 switches to STBY; another missing runway falls back to runway 0.
- The speed of a Speed action is never below `VSO`: 0 means `VSO`, not the cruise speed.
- A camera mode set at one waypoint stops at the next passed waypoint, unless that one has its
  own camera action.

Source code: `src/modules/shiva/mission` in the firmware.
