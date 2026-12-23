---
description: TAKEOFF takes the vehicle from the ground to the safe altitude. Runway, launcher and helipad takeoff, the stages, the checks and the settings.
---

# TAKEOFF: automatic takeoff

TAKEOFF lifts the vehicle from the ground to the safe altitude `shiva.perf.altitude` and then
switches to [WPT](wpt.md). The type is set by `shiva.takeoff.mode`.

![Three takeoff types](assets/diagrams/takeoff-modes.svg)

## Before the takeoff

1. Upload a mission with a runway: its start is where the run begins, its end gives the
   direction. Several runways: choose one by `cmd.proc.rw`.
2. Set `shiva.takeoff.mode` and the speeds of `shiva.perf` for the vehicle.
3. Taxi to the start of the runway, nose along it ([TAXI](taxi.md)).
4. Switch to **TAKEOFF**: the vehicle stands in READY with the brake on.
5. Press **NEXT**. The checks run, the engine spins up and the run starts.

## Runway takeoff

![Runway takeoff stages](assets/diagrams/takeoff.svg)

The runway is taken from the mission: number `cmd.proc.rw`, from its start to its end.

| Stage | What happens | Next when |
| --- | --- | --- |
| READY | Brake on, flaps to `shiva.flaps.takeoff`, the nose on the runway heading | **NEXT** |
| START | Checks, the engine spins up | The engine has reached its RPM |
| RUN | Brake off, full throttle, the run along the runway | Airspeed `takeoff.run.speed` |
| LIFTOFF | Pitch up to `takeoff.climb.pitch` | Altitude `takeoff.climb.altitude` |
| CLIMB | Climb at `shiva.perf.climb` to the safe altitude | 80 % of the safe altitude, then WPT |

**NEXT** on the [control panel](../gcs/control.md) moves READY to START. **CANCEL** before
LIFTOFF stops the takeoff and returns to READY with the brake on. After LIFTOFF it is ignored.

During the takeoff the link loss and the other safety actions are blocked: the takeoff is
never interrupted by them. A missing runway gives *Missing runway #n* and keeps the brake on; a
refused **NEXT** gives *Takeoff action failure*, a cancel gives *Takeoff cancelled*.

At START the vehicle is checked; a failure cancels the takeoff:

| Parameter | Check |
| --- | --- |
| `takeoff.check.pwr` | The power of the autopilot, the servos and the engine is on |
| `takeoff.check.hdg` | The heading differs from the runway by no more than this, deg |
| `takeoff.check.xtrack` | The vehicle is no farther than this from the runway line, m |

## Launcher

From a catapult. In READY the vehicle waits; after **NEXT** (START) it is ready to fly. The push
itself is caught by the acceleration `takeoff.launcher.acc` (1.5 g if 0). Then the controls
start after `launcher.cdelay` s and the throttle after `launcher.tdelay` s. For 3 s GPS is not
used by [INS](ins.md), so the push does not spoil the navigation.

## Helipad

Vertical takeoff. START spins up the rotors, LIFTOFF holds the place and climbs to
`takeoff.climb.altitude`, CLIMB goes on to the safe altitude.

## In Ground Control

The flight display shows **TAKEOFF** in blue. The UV page has **NEXT** (the next stage),
**CANCEL** and **BRAKE**; the quick buttons are [WPT](wpt.md) and [STBY](stby.md).

## Settings

Group `shiva.takeoff` of the node.

| Parameter | Meaning |
| --- | --- |
| `mode` | `runway`, `launcher` or `helipad` |
| `run.speed` | Airspeed to lift off, m/s |
| `run.pitch` | Pitch during the run, deg |
| `climb.pitch` | Pitch at liftoff, deg |
| `climb.altitude` | Altitude where LIFTOFF ends, m |
| `climb.thr` | Throttle in the climb, % (100 if 0) |
| `launcher.acc`, `cdelay`, `tdelay` | Launcher: push detection and delays |

From other groups: `shiva.perf.altitude` (safe altitude), `shiva.perf.climb` (climb rate),
`shiva.perf.VY`, `VC` (climb speed), `shiva.flaps.takeoff`.

Source code: `src/modules/shiva/proc/takeoff` in the firmware.
