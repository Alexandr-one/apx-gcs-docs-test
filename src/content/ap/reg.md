---
description: The regulators of Shiva turn the targets of a procedure into the movements of the controls. Which regulator works in which mode, the two loops, the common settings, the gains by airspeed and the order of tuning.
---

# Regulators: overview

A procedure decides *what* the vehicle must do: hold a heading, climb to 300 m, keep 25 m/s. The
regulators decide *how*: how much aileron, elevator, rudder and throttle it takes right now.
Each regulator holds one value and moves one or two controls.

![A regulator in two loops](assets/diagrams/reg-cascade.svg)

## The regulators

| Regulator | Holds | Moves | Settings | Page |
| --- | --- | --- | --- | --- |
| Tilt | Bank and pitch angles | Ailerons, elevator | `shiva.roll`, `shiva.pitch` | [Roll and pitch](reg-tilt.md) |
| Yaw | Slip, heading of the nose | Rudder | `shiva.yaw` | [Yaw](reg-yaw.md) |
| Heading | Bearing, the line, the circle | Bank command | `shiva.bearing` | [Heading and L1](reg-hdg.md) |
| TECS | Altitude and airspeed together | Pitch command, engine command | `shiva.spd`, `shiva.alt` | [Altitude and speed](reg-tecs.md) |
| Engine | RPM | Throttle, prop pitch, starter | `shiva.eng` | [Engine](reg-eng.md) |
| Taxi | The taxiway, the ground speed | Nose wheel, brakes | `shiva.taxi` | [Taxi](reg-taxi.md) |
| Wing | Flaps by speed, the energy | Flaps, airbrakes | `shiva.flaps`, `shiva.airbrk` | [Flaps and airbrakes](reg-wing.md) |
| Hover | Position or velocity of a VTOL | Bank and pitch commands | `shiva.hover` | [Hover](reg-hover.md) |

They form a chain. The heading regulator gives the bank angle to the tilt regulator, TECS gives
the pitch angle to it and the engine command to the engine regulator. Only the last regulators
of the chain move the servos.

## Which regulator works when

Every regulator has a switch in `cmd.reg`. The procedure of the flight mode sets them on entry,
and all of them are switched off on every mode change. Ground Control can also set them by hand.

| Switch | Values |
| --- | --- |
| `cmd.reg.tilt` | off, on |
| `cmd.reg.yaw` | off, fixed, slip, taxi, track |
| `cmd.reg.hdg` | off, fixed, direct, track, loiter |
| `cmd.reg.spd`, `cmd.reg.alt` | off, on; altitude also `rate` (hold the vertical speed) |
| `cmd.reg.eng` | off, on |
| `cmd.reg.hover` | off, vel, pos |
| `cmd.reg.str`, `cmd.reg.taxi`, `cmd.reg.brk` | off, on |
| `cmd.reg.flaps` | off, on |
| `cmd.reg.airbrk` | off, tecs, dist |

| Mode | Regulators on |
| --- | --- |
| [EMG](emg.md) | None: the sticks go to the controls |
| [RPV](rpv.md) | Tilt only |
| [UAV](uav.md), [WPT](wpt.md) | Tilt, yaw (slip), heading, TECS, engine, flaps |
| [STBY](stby.md) | The same with heading `loiter`; a VTOL hovers |
| [TAXI](taxi.md) | Taxi, steering, yaw (taxi), brakes |
| [TAKEOFF](takeoff.md), [LANDING](landing.md) | Change by stage: wheels on the ground, then flight, then wheels again |

A VTOL in hover uses tilt, TECS for the height, engine and hover, with the yaw fixed and the
heading regulator off.

## Two loops

Roll, pitch, yaw and steering work in two loops. The outer loop takes the angle error and
divides it by the time constant `tc`: an error of 10° with `tc` 0.5 s asks for a rate of 20°/s,
never more than `Lp`. The inner loop compares that rate with the gyro and drives the servo:

- the outer loop runs 100 times a second, with the INS;
- the inner loop runs on every gyro sample, faster.

| Term | Does |
| --- | --- |
| `tc`, s | Angle error to rate. Smaller is faster and sharper |
| `Kp` | Servo per deg/s of rate error: the main gain |
| `Ki` | Removes a steady error: a servo zero, a heavy side |
| `Kd` | Damps by the angular acceleration |
| `Kff` | Servo straight from the rate command, before an error appears |
| `Lp`, deg/s | The largest rate command |
| `Li`, % | The largest share of the integrator |
| `Lo`, % | The largest servo output. **0 switches the regulator off**: the stick goes through |
| `rdiff`, `cmd.diff` | Make the limits uneven: a positive value cuts only the positive side to `limit × diff`, a negative one only the negative side |

When the output is at `Lo`, the integrator only moves back toward the middle. When a regulator
is switched on, its integrator starts from the present servo position, so the controls do not jump.

With `tc` = 0 the roll and pitch regulators work as a simple PID on the angle, 100 times a
second, without `Kff`. The yaw regulator always works in two loops.

## Gains by airspeed

The same servo movement turns the vehicle much harder at high speed. The gains can follow the
airspeed between the speeds of [shiva.perf](perf.md):

![Gain by airspeed](assets/diagrams/reg-gain.svg)

| Setting | Does |
| --- | --- |
| `gain.low` | The gain at `VSO`, falling to 1 at `VC`. Works only above 1 |
| `gain.high` | The gain at `VNE`, from 1 at `VC`. Works only between 0 and 1 |
| `gain.flaps` | The gain with full flaps |
| `trim.low`, `trim.high`, % | Servo added at `VSO` and at `VNE`, none at `VC` |
| `trim.flaps`, % | Servo added with full flaps |
| `ktas` | Scale by the true airspeed: for high altitudes |

On a VTOL these gains stay at 1.

## Limits from the procedures

A procedure can add a bias to a command or narrow its limits for a moment: the landing keeps
the bank small near the ground, the geofence closes a sector of headings. These are not
settings: the procedure sets them again on every cycle, and the tightest limit wins.

## Order of tuning

The firmware has no built-in tuning order. This order goes from the inner loops to the outer ones:

1. **[shiva.perf](perf.md)**: the speeds, the climb and sink rates, the safe altitude. Most gains
   and limits are counted from them.
2. **[Roll and pitch](reg-tilt.md)** in RPV: the vehicle holds the angle from the stick without
   swinging.
3. **[Yaw](reg-yaw.md)**: the ball in the middle in the turns.
4. **[Heading](reg-hdg.md)** in UAV and WPT: the turns and the lines without snaking.
5. **[Altitude and speed](reg-tecs.md)** and the **[engine](reg-eng.md)**: climbs, descents and
   speed changes without swings.
6. **[Flaps and airbrakes](reg-wing.md)**, then the takeoff and the landing.

Change one value at a time and fly the same manoeuvre again.
[Telemetry](../gcs/plugins/telemetrychart.md) shows the command and the result on one chart.

Source code: `src/modules/shiva/reg` in the firmware.
