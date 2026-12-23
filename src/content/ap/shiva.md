---
description: Shiva flies the vehicle. Flight modes, how they change, stages, operator actions, safety and the main settings.
---

# Shiva: how the vehicle flies

Shiva is the module that flies the vehicle. It takes the state from [INS](ins.md), runs the
procedure of the current flight mode and drives the regulators. The regulators move the
[controls](controls.md). This runs 100 times a second.

![Shiva in the control loop](assets/diagrams/shiva-loop.svg)

## A typical flight

![A whole flight from the apron to the runway](assets/diagrams/flight-scene.svg)

1. **[TAXI](taxi.md)**: from the parking place to the start of the runway, by hand or along the
   taxiway of the mission.
2. **[TAKEOFF](takeoff.md)**: **NEXT** starts the run; the vehicle lifts off, climbs to the safe
   altitude and switches to WPT by itself.
3. **[WPT](wpt.md)**: the mission, point by point. **[STBY](stby.md)** to wait,
   **[UAV](uav.md)** to fly by commands, a waypoint to come back.
4. **[LANDING](landing.md)**: after the last point, or when the operator says so. The vehicle
   flies the pattern, lands and stops on the runway.

[EMG](emg.md) and [RPV](rpv.md) are the manual modes for the pilot: on the ground, on the first
flights and when something goes wrong.

## Flight modes

The mode is `cmd.proc.mode`. It is chosen on the [control panel](../gcs/control.md) of Ground
Control. Some modes switch to the next one themselves.

![Flight modes and how they follow each other](assets/diagrams/shiva.svg)

| Mode | The vehicle | Page |
| --- | --- | --- |
| EMG | Sticks go straight to the controls | [EMG](emg.md) |
| RPV | Sticks set the bank and pitch angles | [RPV](rpv.md) |
| UAV | Holds the heading, altitude and speed set by the operator | [UAV](uav.md) |
| WPT | Flies the mission | [WPT](wpt.md) |
| STBY | Circles a point or hovers | [STBY](stby.md) |
| TAXI | Moves on the ground | [TAXI](taxi.md) |
| TAKEOFF | Takes off and climbs | [TAKEOFF](takeoff.md) |
| LANDING | Lands | [LANDING](landing.md) |

On every mode change the regulators are reset and the radius is set back to `shiva.perf.radius`.

## Stages and actions

A procedure such as TAKEOFF or LANDING goes in stages: `cmd.proc.stage`. The operator steps it
with an action, `cmd.proc.action`:

| Action | Button | Does |
| --- | --- | --- |
| `next` | NEXT | Next stage or next waypoint |
| `reset` | CANCEL, RESET | Cancel: back to the start, go around |
| `inc`, `dec` | NEXT, PREV | Next or previous waypoint |

`cmd.proc.adj` (ADJ) makes the circle bigger or smaller.

## Safety

| Parameter | Does |
| --- | --- |
| `shiva.safety.datalink.timeout` | No link for this time, s (0 is off): a warning |
| `shiva.safety.datalink.action` | `off`, `report`, `landing`: land when the link is lost, in the air and not in manual |
| `shiva.safety.datalink.alt` | Lowest altitude before that landing, m |
| `shiva.safety.ers.vs`, `ers.time`, `ers.alt` | Falls faster than this: engine off, parachute out |
| `shiva.safety.geo` | Geofence: `off`, `report`, `avoid` turns away from the zones of the mission |

TAKEOFF and TAXI ignore the link loss. Details: [Safety and emergencies](safety.md).

## Main settings

Group `shiva.perf`: what the vehicle can do. Set them first, all procedures use them.

| Parameter | Meaning |
| --- | --- |
| `type` | `CTOL` airplane or `VTOL` |
| `VC` | Cruise airspeed, m/s |
| `VSO` | Lowest airspeed, m/s |
| `VNE` | Highest airspeed, m/s |
| `altitude` | Safe altitude, m |
| `radius` | Circle radius, m |
| `climb`, `sink` | Climb and sink rate, m/s |

All of them: [Performance](perf.md).

## Inside Shiva

The flight modes are only one part of Shiva. Each cycle the estimators prepare the values, the
procedure of the mode sets the targets, the regulators move the controls, and the safety checks
watch over all of it.

| Part | Does | Pages |
| --- | --- | --- |
| Regulators | Turn the targets into the movements of the controls | [Regulators](reg.md): [roll and pitch](reg-tilt.md), [yaw](reg-yaw.md), [heading and L1](reg-hdg.md), [altitude and speed (TECS)](reg-tecs.md), [engine](reg-eng.md), [taxi](reg-taxi.md), [flaps and airbrakes](reg-wing.md), [hover](reg-hover.md) |
| Mission | Waypoints, runways, taxiways, points of interest, zones | [Mission](mission.md) |
| Geofence | Flight area, no-fly zones, avoidance | [Geofence](geofence.md) |
| Safety | Lost link, parachute, stall | [Safety and emergencies](safety.md) |
| Performance | What the vehicle can do | [shiva.perf](perf.md) |
| Guide | Terminal guidance in UAV | [Guide](guide.md) |
| Camera | Shutter by distance or time | [Camera shots](cam.md) |
| Estimators | Airspeed, bearing, slip, ETA, fuel | [Estimators](estimators.md) |
| Init | Values at power-on, Shiva on and off | [Init](init.md) |

Source code: `src/modules/shiva` in the firmware.
