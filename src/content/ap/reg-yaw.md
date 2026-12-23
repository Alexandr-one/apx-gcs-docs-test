---
description: The yaw regulator moves the rudder. It keeps the turns coordinated, holds the nose on a heading, follows the steering on the ground or the line of the track. Modes and settings of shiva.yaw.
---

# Yaw

The yaw regulator moves the rudder. In flight it keeps the slip at zero: the vehicle turns
without skidding, the "ball" stays in the middle. On the ground it helps the nose wheel.

![Yaw in slip mode](assets/diagrams/reg-yaw.svg)

## Modes

The mode is `cmd.reg.yaw`; the procedure sets it.

| Mode | The rudder | Used by |
| --- | --- | --- |
| off | Trims and the stick only | EMG, RPV |
| fixed | Holds the nose on `cmd.pos.bearing` | Hover of a VTOL |
| slip | Keeps the slip at `cmd.att.slip` (zero) and adds the yaw rate of a coordinated turn | UAV, WPT, STBY, flight stages of takeoff and landing |
| taxi | Follows the yaw rate of the [steering](reg-taxi.md) | TAXI, the run of takeoff and landing |
| track | Holds the nose along the line of the waypoints | Procedures that need it |

In **slip** mode the error is the slip times `slip.gain`. In a turn the rate of a coordinated turn
for the present bank (up to 30°) is added, times `slip.turn`. A VTOL at low speed holds the nose
on its course instead, and changes to the slip as it speeds up from `VSO` to the middle between
`VSO` and `VC`.

The slip comes from the [slip estimator](estimators.md#slip): from the side acceleration, or from a
slip sensor if `shiva.yaw.slip.type` is `sensor`.

The rate loop is the same as for the roll, see [Regulators](reg.md#two-loops). The stick of the
rudder is always added.

## Settings

Group `shiva.yaw`, defaults: `tc` 2.5 (at least 0.1), `Kp` 6, `Ki` 1.1, `Lp` 40, `Li` 5,
`Lo` 100; the others are 0.

| Setting | Does |
| --- | --- |
| `tc`, `Kp`, `Ki`, `Kd`, `Kff`, `Lp`, `Li`, `Lo` | The two loops, as for the [roll](reg-tilt.md#settings) |
| `rdiff`, `ifactor`, `ktas`, `trim.*`, `gain.*` | The same as for the roll |
| `trim.zero`, % | Rudder offset in flight |
| `slip.gain` | Slip error to yaw rate, 2 by default. The main setting |
| `slip.turn` | Gain of the coordinated-turn rate, 1 by default |
| `slew`, deg/s | How fast the heading command may change; 0 is no limit |
| `slip.type` | Where the slip comes from: `acc` or `sensor` |

## Tuning

The usual steps; the firmware has no tuning procedure of its own.

1. Tune the [roll](reg-tilt.md) first.
2. Fly turns in UAV. If the ball goes out in the entry of a turn, raise `slip.turn`; if the
   rudder swings, lower `Kp` or `slip.gain`.
3. A steady slip in straight flight: `trim.zero` or `Ki`.

Source code: `src/modules/shiva/reg/yaw` and `src/modules/shiva/est/slip` in the firmware.
