---
description: On the ground Shiva steers the nose wheel along the taxiway by L1 and holds the speed with the brakes. How the steering and the brakes work, the settings of shiva.taxi.
---

# Taxi: steering and brakes

On the ground three regulators work together: the **track** follows the taxiway, the
**steering** turns the nose wheel (and the [rudder](reg-yaw.md) in `taxi` mode helps), the
**brakes** hold the speed. [TAXI](taxi.md) uses them, and the run of the
[takeoff](takeoff.md) and the [landing](landing.md).

![Taxi](assets/diagrams/reg-taxi.svg)

## Track

`cmd.reg.taxi` on. The same L1 guidance as in [flight](reg-hdg.md), along the points of the
taxiway, with `track.dist` and `track.damp`. It gives the heading command. If the vehicle is off
the line by more than `track.trig` meters, TAXI slows it down to `shiva.perf.GS`.

## Steering

`cmd.reg.str` on. The heading error (to the course over the ground) divided by `str.tc` gives the
turn rate, within `str.Lp`. The rate loop with the gyro moves the nose wheel `ctr.str.rud`. At
speed the gain falls to `str.gain` times at `VSO`, so the wheel does not throw the vehicle off
the runway.

## Brakes

`cmd.reg.brk` on. The brakes grow while the ground speed is above the target and fall when it is
below: `brakes.Kp` sets how fast. `brakes.Kd` adds braking on a forward acceleration. The brake
`ctr.str.brake` stays between 1 % and 91 %. The target is `cmd.pos.airspeed`, used here as the
ground speed; TAXI sets it to `shiva.perf.GS`.

## Settings

Group `shiva.taxi`.

| Setting | Default | Does |
| --- | --- | --- |
| `str.tc`, s | 2.5 | Heading error to turn rate |
| `str.Kp` | 5 | Nose wheel gain |
| `str.Ki` | 0.1 | Nose wheel integrator |
| `str.Kff` | 0 | Nose wheel from the rate command |
| `str.Lp`, deg/s | 1000 | Largest turn rate |
| `str.Li`, % | 5 | Integrator limit |
| `str.gain` | 0.1 | Steering gain at `VSO` and faster |
| `track.dist` | 6 | L1 period on the ground: larger is softer |
| `track.damp` | 1.7 | L1 damping on the ground |
| `track.trig`, m | 15 | Off the line by more: slow down |
| `brakes.Kp` | 10 | How fast the brakes grow and fall |
| `brakes.Kd` | 0 | Braking on acceleration |

From other groups: `shiva.perf.GS` (taxi speed), `shiva.perf.VSO`.

Source code: `src/modules/shiva/reg/taxi` in the firmware.
