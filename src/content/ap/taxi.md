---
description: TAXI moves the vehicle on the ground, by hand or along the taxiway of the mission. How auto taxi works and how to stop it.
---

# TAXI: ground moving

TAXI is the mode for moving on the ground. The brake is on when it starts. The vehicle is
steered by hand (roll and yaw of the sticks turn the nose wheel) until auto taxi starts.

![From the apron along the taxiway to the runway](assets/diagrams/taxi-scene.svg)

## When to use it

- **Before the takeoff**: from the parking place to the start of the runway.
- **After the landing**: back from the runway to the apron.
- **Short moves by hand** on the ground: TAXI steers the nose wheel from the sticks.

## By hand

In TAXI without auto taxi the roll and yaw of the sticks turn the nose wheel together, the
throttle stick drives the engine and **BRAKE** holds the wheels. The brake is on when the mode
starts.

## Auto taxi

1. Draw a taxiway in the mission and upload it.
2. In TAXI press **AUTO** on the [control panel](../gcs/control.md).
3. The vehicle follows the points one by one at the speed `shiva.perf.GS`.
4. At the last point it stops with the brake on and stays in TAXI.

**NEXT** and **PREV** choose the point (`cmd.proc.wp`). **STOP**, a full brake or a new target on
the map stop auto taxi and return to manual.

The vehicle steers to a point ahead on the line, `shiva.taxi.track.dist` meters away, so it
follows the line smoothly. A point is taken when the vehicle is closer than
`shiva.taxi.track.trig` or has passed it. Far from the line it slows down to the taxi speed. The
brakes hold the speed, the nose wheel regulator holds the direction. At the end the console
shows *Taxi finished*.

Auto taxi starts only when the navigation is ready: attitude, position and home are valid.

## In Ground Control

The flight display shows **TAXI** in yellow. The quick buttons are [TAKEOFF](takeoff.md) and
[EMG](emg.md). The UV page has **AUTO** (it becomes **STOP** while auto taxi runs), **NEXT**,
**PREV** and **BRAKE**.

After taxi the next mode is set by the operator, usually [TAKEOFF](takeoff.md).

## Settings

| Parameter | Meaning |
| --- | --- |
| `shiva.perf.GS` | Taxi speed, m/s |
| `shiva.taxi.track.dist` | How far ahead the vehicle looks on the line, m. More is smoother |
| `shiva.taxi.track.trig` | Distance to a point to take the next one, m |
| `shiva.taxi.str.*` | Nose wheel regulator |
| `shiva.taxi.brakes.*` | Brake regulator that holds the speed |

Source code: `src/modules/shiva/proc/taxi` in the firmware.
