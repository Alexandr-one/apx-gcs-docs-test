---
description: Step 6 of the integration. The type and the speeds of the vehicle in shiva.perf, the safety settings, the geofence, the runway and the takeoff.
---

# Describe the vehicle

The procedures of [Shiva](../ap/shiva.md) fly any vehicle the same way. What differs is in the
parameters of this step: what the vehicle is and what it can do.

## Performance: shiva.perf

Set this group first. The procedures, the regulators and the estimators all count from it. The
full list is on the [Performance](../ap/perf.md) page.

| Parameter | Set |
| --- | --- |
| `type` | `CTOL` for an airplane; `VTOL` for a VTOL or a helicopter: the procedures hover |
| `VSO` | The lowest airspeed, m/s. The vehicle counts as in the air above it; on a VTOL it is the edge of hover |
| `VC` | The cruise airspeed, m/s: the speed of the mission and of the landing |
| `VNE` | The highest airspeed, m/s |
| `altitude` | The safe altitude, m |
| `radius` | The radius of the circles, m; with a minus sign they go counterclockwise |
| `climb`, `sink` | The largest climb and sink rates, m/s |

> [!IMPORTANT]
> The safe altitude `shiva.perf.altitude` is used by many procedures at once. It is the least
> altitude of WPT, UAV and STBY, and it is also the altitude the vehicle climbs to in
> [TAKEOFF](../ap/takeoff.md). To take off to another height, change this value.

The throttle limits are in the engine regulator: `shiva.eng.thr.min` and `thr.max`, see
[Engine](../ap/reg-eng.md).

## Safety

| What | Parameters | Page |
| --- | --- | --- |
| Lost link | `shiva.safety.datalink.*`, set in [step 5](link.md) | [Safety](../ap/safety.md) |
| Parachute on a fall | `shiva.safety.ers.vs`, `ers.time`, `ers.alt` | [Safety](../ap/safety.md) |
| Flight area and no-fly zones | `shiva.safety.geo`: `off`, `report`, `avoid` | [Geofence](../ap/geofence.md) |

Some things are not automatic: the autopilot never switches to the manual mode by itself, and
the fuel and endurance estimates do not start any action. A [script](../ap/script.md) can add
your own rules.

## Runway, takeoff and landing

The takeoff and the landing need a runway in the mission:

1. In the [mission planner](../gcs/plugins/missionplanner.md) add a runway: its start and its
   end. Set its approach length, the side of the circle and its height above the sea.
2. Upload the mission.
3. Set `shiva.takeoff.mode` for the way the vehicle starts: a runway, a launcher or a helipad,
   see [TAKEOFF](../ap/takeoff.md).
4. Go through the settings of the landing, the flare and the touchdown, see
   [LANDING](../ap/landing.md). A parachute landing and a vertical landing on a pad are
   described there too.

A vehicle that moves on the ground by itself also needs the [TAXI](../ap/taxi.md) settings.

## Check the step

Waypoints below the safe altitude give a warning. The real check of this step is the next one:
the mission and the procedures fly in the simulator.

Next: [Try it at the desk](bench.md).
