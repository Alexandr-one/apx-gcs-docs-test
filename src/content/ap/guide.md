---
description: Guide is a sub-procedure of UAV mode that brings the vehicle to a point along a slope and fires a trigger near it. Stages, the trigger, what it blocks and the settings of shiva.guide.
---

# Guide: terminal guidance

Guide brings the vehicle onto a point on the ground along a steep line and fires a trigger near
the point. It is a part of [UAV](uav.md) mode and works only with `shiva.guide.mode` on.

![Guide](assets/diagrams/guide.svg)

The target is the point set in Ground Control (`cmd.pos.lat`, `cmd.pos.lon`). Its height is
`shiva.guide.altitude`, or, if that is 0, the height of the gimbal target `cmd.gimbal.hmsl`.

## Stages

The stage is `cmd.proc.stage`; **NEXT** goes to the next one. *action failure* means the next
stage is not possible now.

| Stage | The vehicle |
| --- | --- |
| READY | Flies as in UAV; the present altitude command is kept as the safe altitude |
| ACTIVE | Flies straight to the target. Waits until the target is within 45° of the course and the line to it is steeper than `slope` |
| GUIDED | Speed and altitude regulators off. The pitch follows the line to the target, with `sgain`; the throttle is fixed at `thr` % |
| FINISHED | Throttle 0, heading regulator off, the pitch holds the slope |

With `shiva.guide.altitude` above 0 Guide is a test approach: at the point it prints *arrived*
and starts again from READY. **RESET** or leaving UAV restores the altitude to at least the
saved safe altitude and `shiva.perf.altitude`.

## Trigger

The trigger sets `cmd.guide.trg` and sends a short packet to the [VCP](vcp.md) port
`shiva.guide.vcp`. It fires:

- when the distance to the target is below `cmd.guide.tdist` m;
- or when the time to the target is below `cmd.guide.tdelay` ms;
- or on a hit: the forward acceleration above `shiva.guide.acc` in GUIDED or later.

The distance in 3D is `cmd.guide.dist`. `est.wpt.xtrack`, `est.wpt.ltrack` and `est.wpt.derr`
show the side, along and height errors, like an approach display.

## Safety

While Guide works, the lost link landing and the parachute of [safety](safety.md) are blocked.

## Settings

Group `shiva.guide`.

| Setting | Default | Does |
| --- | --- | --- |
| `mode` | off | Guide in UAV mode |
| `altitude`, m | – | Target height; 0: from the gimbal target; above 0: test approach |
| `slope`, deg | 5 | Least slope to start GUIDED; 0 is off |
| `sgain` | 3 | Slope hold gain |
| `thr`, % | 80 | Throttle in GUIDED |
| `acc`, m/s² | – | Acceleration that fires the trigger; 0 is off |
| `vcp` | – | VCP port of the trigger packet |

Source code: `src/modules/shiva/guide` in the firmware.
