---
description: LANDING lands the vehicle on the runway of the mission. How to set up the runway, the landing pattern, the stages, the go-around, parachute and helipad landing, the settings.
---

# LANDING: automatic landing

LANDING brings the vehicle down on the runway of the mission. It starts by the operator, at the
end of the mission in [WPT](wpt.md), or when the link is lost if `shiva.safety.datalink.action`
is `landing`. The type is set by `shiva.landing.mode`: `runway`, `parachute` or `helipad`.

## Setting up the runway

1. In the [mission planner](../gcs/plugins/missionplanner.md) add a runway: its start (the
   threshold) and its end.
2. Set **Approach**: the length of the straight approach before the threshold, m (800 by default).
3. Set **Type**: on which side the circle is, left or right.
4. Set **HMSL** to the height of the runway above the sea. Then the altitude during the landing is
   counted from the runway.
5. Upload the mission. Several runways: choose one by `cmd.proc.rw`.

Set `shiva.perf` first, then the flare and touchdown values below.

## Runway landing

![Landing pattern, top view](assets/diagrams/landing.svg)

The vehicle goes to a circle at the start of the approach, descends on it, then flies the
approach line to the runway. The circle and the approach grow or shrink by themselves so that
the vehicle comes in at the right height.

![Landing stages, side view](assets/diagrams/landing-profile.svg)

| Stage | What happens | Next when |
| --- | --- | --- |
| INIT | Flies to the circle at the safe altitude | On the circle |
| TA | Circles and descends to the approach height | Height and place are right |
| APP | Flaps to `flaps.approach`, the last turn to the approach line | On the line |
| FINAL | Flaps to `flaps.final`, descends along the line | Below `flare.alt` |
| FLARE | Throttle to zero, the nose up, the sink slows to `flare.sink` | Below `touch.alt` |
| TOUCHDOWN | The wheels touch, the nose wheel steers | Slower than `run.speed` |
| RUN | Air brake and wheel brakes | Stopped, then FINISHED |

At FINISHED the parking brake is on and the engine is handled by `run.thr`: `cut`, `override`,
`shutdown` or `ignore`.

## Go-around

![Go-around from the final](assets/diagrams/landing-goaround.svg)

**CANCEL** on the [control panel](../gcs/control.md), or a new target on the map, cancels the
landing. Before FINAL the vehicle goes back to INIT. From FINAL on it goes around: full throttle,
climb to the safe altitude, and the landing starts again from INIT. To stop it, change the mode.

`shiva.landing.runcheck` makes the go-around automatic when the vehicle is about to miss the
runway.

## In Ground Control

The flight display shows **LANDING** in blue, the console shows every new stage as
*Landing stage: …*. The UV page has **NEXT**, **CANCEL** (go-around), **BRAKE**, **AIRBR** and
the air brake slider **ABR**; the quick buttons are [WPT](wpt.md) and [STBY](stby.md).

## Good to know

- With a strong wind the vehicle flies faster on the approach and warns *High wind speed*.
- Without a valid runway the vehicle holds its heading; without any runway it goes to
  [STBY](stby.md).
- `shiva.landing.hsrc` `gps` uses the GPS height for the landing, for a runway where the
  pressure height is not good enough.

## Parachute and helipad

**Parachute** flies the same pattern. Past the threshold or near `flare.alt` it cuts the engine,
slows down and opens the parachute (`ctr.ers.launch`).

**Helipad** is for a VTOL. It flies to the pad, stops and hovers over it, then goes down at
`flare.sink` until it feels the ground. The rotors slow down and the procedure ends.

## Settings

Group `shiva.landing` of the node.

| Parameter | Meaning |
| --- | --- |
| `mode` | `runway`, `parachute`, `helipad` |
| `hsrc` | Height source in the landing: `default` or `gps` |
| `agl` | Below this height the rangefinder helps, m |
| `app.thr` | Throttle on the approach, % |
| `app.Kp` | How much the speed changes to correct the height |
| `flare.alt` | Height to start the flare, m |
| `flare.sink` | Sink rate in the flare, m/s |
| `flare.pitch` | Lowest pitch in the flare, deg |
| `touch.alt` | Height of the touchdown, m |
| `touch.pitch` | Pitch at the touchdown, deg |
| `run.speed` | Speed that ends the touchdown, m/s |
| `run.brakes` | How fast the wheel brakes come in, %/s |
| `run.thr` | Engine after the stop |
| `runcheck` | Go around if the runway is too short |

From other groups: `shiva.perf` (speeds, radius, safe altitude, sink), `shiva.flaps.approach`,
`flaps.final`.

Source code: `src/modules/shiva/proc/landing` in the firmware.
