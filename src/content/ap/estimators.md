---
description: The estimators of Shiva compute from the INS state what the regulators and the procedures need - airspeed, energy, glide ratio, in the air, bearing, slip, the distance to the target, ETA, fuel and range.
---

# Estimators

Before the procedures and the regulators run, the estimators of Shiva turn the state of the
[INS](ins.md) into the values they need. They run on every cycle, 100 times a second; the slower
ones once a second.

![Estimators](assets/diagrams/estimators.svg)

## Airspeed

`est.air.airspeed`: the airspeed. With `shiva.spd.est.type` set to `sensor` and a working pitot
tube, the sensor value is smoothed by a filter that also uses the acceleration. With `vel`, or
without the sensor, it comes from the velocity of the INS.

Also:

- `est.air.vse`: how fast the speed energy changes, used by [TECS](reg-tecs.md) and the stability
  estimator;
- `est.air.ld`: the glide ratio measured in a glide, starting at `shiva.perf.ld` and never above it.

| Setting | Default | Does |
| --- | --- | --- |
| `shiva.spd.est.type` | sensor | `sensor` or `vel` |
| `shiva.spd.est.err`, m/s | 20 | Sensor error |
| `shiva.spd.est.proc` | 0.001 | Process noise |
| `shiva.spd.est.bias` | 0.01 | Bias noise |
| `shiva.spd.est.lpf` | 0.01 | Smoothing of the energy rate |

## In the air

`cmd.ins.inair` becomes `yes` when, for one second, the attitude is valid, the position is good,
the airspeed is at least `VSO`, the altitude at least 0.5 m and the ground speed at least 1 m/s.
For a VTOL it becomes `hover`, and changes between `hover` and `yes` by the forward speed. Shiva
does not set it back to `no` by itself: the procedures do.

The lost link landing and the side trim of the [heading regulator](reg-hdg.md#side-trim) need it.

## Bearing

`est.pos.bearing`: the direction the vehicle moves. With `shiva.bearing.est` set to `vel` it is the
heading of the nose when slow or still, and the course over the ground when it flies (from 0.5 m/s
up to `VSO`). With `yaw` it is always the heading of the nose.

## Slip

`est.air.slip`: the side slip. With `shiva.yaw.slip.type` set to `acc` it comes from the side
acceleration. With `sensor` it comes from a slip sensor `sns.air.slip`; if the sensor is silent for
500 ms, *Slip sensor timeout* and the acceleration is used until it comes back (*Slip available*).

## Target

`cmd.pos.lat`, `cmd.pos.lon`: where the vehicle flies now. The procedures set it, or Ground Control
with a click on the map. From it: `est.wpt.dist` and `est.wpt.hdg` (distance and bearing to it),
`est.wpt.tdist` and `est.wpt.thdg` (length and direction of the leg from the previous point).

## ETA

`est.wpt.eta`, seconds, once a second. The procedure chooses how: by the distance and the speed, by
the time (the turns at a point of interest), by the climb or the sink. 0 when the vehicle stands,
the target moved, or the time is more than 18 hours.

## Fuel

Once a second: `est.sys.fuel` (%), `est.sys.weight` (kg), `est.sys.ttl` (minutes left),
`est.sys.range` (km, plus the glide from the present height).

The fuel comes from the first of these that works:

1. the fuel level sensor `sns.fuel.level`;
2. the fuel flow sensor `sns.fuel.rate`;
3. the throttle and `shiva.perf.endurance`, corrected by `shiva.eng.thr.fuel`.

The estimates are shown only: no action of the autopilot depends on them.

Source code: `src/modules/shiva/est` in the firmware.
