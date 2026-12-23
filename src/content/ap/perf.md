---
description: "shiva.perf describes what the vehicle can do: the type, the speeds, the safe altitude, the loiter radius, the climb and sink rates, the weight and the endurance. All procedures and regulators read them."
---

# Performance: shiva.perf

`shiva.perf` describes the vehicle itself. Set it first: the procedures, the regulators and the
estimators all count from these values.

![The speeds on one scale](assets/diagrams/perf-speeds.svg)

## Speeds

| Setting | Default | Used for |
| --- | --- | --- |
| `VSO`, m/s | 20 | Stall speed with flaps: the lowest airspeed allowed. In the air above it; full flaps below it; the start of the gains by speed. On a VTOL it is the edge of hover |
| `VSI`, m/s | – | Stall speed without flaps: the automatic flaps; the airplane flight of a VTOL |
| `VY`, m/s | – | Best climb speed: the takeoff climb |
| `VC`, m/s | 30 | Cruise speed: the speed of the mission, the landing, the middle of the gains by speed |
| `VNO`, m/s | – | Normal largest speed: the limit in the landing pattern |
| `VNE`, m/s | 50 | Never exceed: the largest speed command |
| `VFE`, m/s | – | Largest speed with flaps. Not used by the present firmware |
| `GS`, m/s | 1 | Taxi speed |

## Flight

| Setting | Default | Used for |
| --- | --- | --- |
| `type` | CTOL | `CTOL`: airplane. `VTOL`: VTOL or helicopter, the procedures hover |
| `altitude`, m | 100 | Safe altitude: the least altitude of WPT, UAV, STBY, takeoff, landing; low waypoints give a warning |
| `radius`, m | 200 | Loiter radius: set on every mode change; the landing circle; the safe distance of the geofence is two radii |
| `climb`, m/s | 4 | Largest climb rate: [TECS](reg-tecs.md), takeoff, landing |
| `sink`, m/s | 5 | Largest sink rate |
| `ld` | – | Glide ratio: the landing, the glide range |
| `pacc`, `nacc`, m/s² | 7, 7 | Largest up and down load from the pitch command, always active |

## Weight and endurance

| Setting | Used for |
| --- | --- |
| `mtow`, kg | Take-off weight: the start of the weight estimate |
| `fuel`, kg | Fuel weight; 0 for a battery |
| `endurance`, min | Flight time on a full tank: the time and range estimates |

These give the [fuel, weight, time and range estimates](estimators.md#fuel). No regulator or
safety action uses them now.

## Good to know

- On a VTOL the gains by speed stay at 1.
- `shiva.perf.radius` with a minus sign circles counterclockwise.
- The throttle limits are in [`shiva.eng`](reg-eng.md): `thr.min`, `thr.max`.

Source code: `src/modules/shiva/perf` in the firmware.
