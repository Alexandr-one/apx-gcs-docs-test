---
description: The tilt regulator holds the bank and the pitch angles with the ailerons and the elevator. The way of the command, the two loops, the stall protection and all settings of shiva.roll and shiva.pitch.
---

# Roll and pitch

The tilt regulator holds the bank angle with the ailerons and the pitch angle with the
elevator. All other regulators of the flight end here: the [heading](reg-hdg.md) regulator gives
it the bank, [TECS](reg-tecs.md) and [hover](reg-hover.md) give it the pitch and the bank.

![The way of the roll command](assets/diagrams/reg-tilt.svg)

## When it works

`cmd.reg.tilt` on, and the RC is not in manual mode. RPV uses only this regulator: the stick sets
the angle. In EMG it is off: the stick goes to the servo, and the command follows the real
attitude, so switching on later gives no jump.

## The command

The command `cmd.att.roll` (or `cmd.att.pitch`) goes through these steps:

1. Plus `cmd.offset`.
2. Limited to `cmd.max` (uneven with `cmd.diff`).
3. Plus the bias of the procedure.
4. Plus the stick: the whole stick adds `cmd.max`, but at least 20°. So the pilot can correct the
   autopilot in any automatic mode.
5. The limits of the procedure (for the roll before the stick, for the pitch after it).
6. Slewed: no faster than `cmd.slew` deg/s.
7. Pitch only: no faster than `shiva.perf.pacc` (up) and `shiva.perf.nacc` (down) allow at this
   speed. The airframe never gets more load than that.

If no procedure gives a command, the stick sets the angle, as in RPV.

## The loops

The angle error divided by `tc` gives the rate command, and the rate loop moves the servo, as on
[Regulators](reg.md#two-loops). The rate is turned into the axes of the vehicle: in a bank the
pitch rate also needs some yaw rate.

After the loop the airspeed and flaps trims are added. Without a valid gyro the stick goes to the
servo.

## Stall

The [stability estimator](safety.md#stability) gives `est.air.stab` from 0 (normal) to 1 (the
vehicle does not turn as it should).

- **Roll**: the ailerons are scaled by `shiva.roll.gain.stab`. A negative value reverses the
  ailerons in a stall.
- **Pitch**: the elevator goes down by `shiva.pitch.trim.stab` % times the stability value.

## Settings

Group `shiva.roll`, defaults: `tc` 0.1, `Kp` 2, `Ki` 2.5, `Lp` 40, `Li` 10, `Lo` 100,
`cmd.max` 45, `cmd.slew` 40.
Group `shiva.pitch`, defaults: `tc` 0.5, `Kp` 6, `Ki` 3.5, `Lp` 40, `Li` 25, `Lo` 100,
`cmd.max` 20, `cmd.slew` 10. The others are 0.

| Setting | Does |
| --- | --- |
| `tc`, s | Angle error to rate; 0 makes a simple PID on the angle |
| `Kp` | The main gain, servo % per deg/s |
| `Ki` | Removes a steady error |
| `Kd` | Damping by the angular acceleration |
| `Kff` | Servo from the rate command |
| `Lp`, deg/s | The largest roll or pitch rate |
| `Li`, % | Integrator limit |
| `Lo`, % | Output limit; 0 switches the regulator off |
| `rdiff` | Uneven rate limit |
| `ifactor`, deg/s | Less integration on large errors |
| `ktas` | Scale by the true airspeed |
| `trim.low`, `trim.high`, `trim.flaps`, % | Servo trims by speed and flaps |
| `gain.low`, `gain.high`, `gain.flaps` | Gains by speed and flaps, see [Regulators](reg.md#gains-by-airspeed) |
| `cmd.max`, deg | The largest bank or pitch. The heading, TECS and hover regulators keep to it too |
| `cmd.slew`, deg/s | How fast the command may change |
| `cmd.diff` | Uneven `cmd.max`: for example, less pitch down than up |
| `cmd.offset`, deg | Added to the command |
| `shiva.roll.gain.stab` | Aileron gain in a stall, −1 to 1; negative reverses the ailerons |
| `shiva.pitch.trim.stab`, % | Elevator down in a stall |

## Tuning

The usual steps; the firmware has no tuning procedure of its own. Fly RPV in calm air at the
cruise speed.

1. Give a sharp half stick in roll and let go. The vehicle must reach the angle and stop without
   swinging back. Swings: lower `Kp`; slow: raise `Kp`.
2. A bank that creeps away in straight flight: raise `Ki`, or set the servo zero first.
3. `Lp` limits how fast it rolls; `tc` how sharply it goes for the angle.
4. Then the same for the pitch.
5. Fly fast and slow. If the vehicle swings only fast, use `gain.high`; if it is soft only slow, use `gain.low`.

Source code: `src/modules/shiva/reg/tilt` in the firmware.
