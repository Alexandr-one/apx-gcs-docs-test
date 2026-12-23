---
description: Shiva sets the flaps by the airspeed and opens the airbrakes when the vehicle has too much energy or is above the glide path. The settings of shiva.flaps and shiva.airbrk.
---

# Flaps and airbrakes

## Flaps

`cmd.reg.flaps` on (in flight) and `flaps.max` above 0. Twice a second the flaps `ctr.wing.flaps`
are set by the airspeed:

![Automatic flaps](assets/diagrams/reg-wing.svg)

- at `VC` and faster: none;
- between `VSO` and `VC`: from `flaps.max` at `VSO` down to none at `VC`; with `VSI` set, through
  `flaps.min` at `VSI`;
- below `VSO`: full flaps;
- in steps of `flaps.step`.

The takeoff and the landing set their own flaps: `flaps.takeoff`, `flaps.approach` and
`flaps.final`. The landing also counts that flaps worsen the glide: with full flaps the glide
ratio is `shiva.perf.ld` times `flaps.ld`.

The flaps also change the gains and trims of the [roll and pitch](reg-tilt.md) (`gain.flaps`,
`trim.flaps`).

## Airbrakes

The mode is `cmd.reg.airbrk`; the landing sets it. Twice a second the airbrakes `ctr.wing.airbrk`:

| Mode | Opens when |
| --- | --- |
| tecs | The vehicle has more energy than [TECS](reg-tecs.md) wants: only the excess opens them, by `tecs.Kp`, up to `tecs.Lo` % |
| dist | The vehicle is above the glide path of the landing, by `est.wpt.derr` meters: `dist.bias` plus `dist.Kp` and `dist.Ki`, up to `dist.Lo` % |

Each mode works only if its `Lo` is above 0. The landing uses `dist` on the approach and `tecs`
on the flare, and opens them fully on the run. **With `dist.Lo` 0 the airbrakes stay closed on
the approach.**

## Settings

All are 0 by default.

| Setting | Does |
| --- | --- |
| `shiva.flaps.max`, % | Flaps at `VSO`; 0 switches the automatic flaps off |
| `shiva.flaps.min`, % | Flaps at `VSI` |
| `shiva.flaps.step`, % | Flap steps |
| `shiva.flaps.takeoff`, `approach`, `final`, % | Flaps of the takeoff and the landing |
| `shiva.flaps.ld` | Glide ratio with full flaps, as a share of `shiva.perf.ld`, for example 0.6 |
| `shiva.airbrk.tecs.Kp` | Airbrakes on extra energy |
| `shiva.airbrk.tecs.Lo`, % | Their limit; 0 is off |
| `shiva.airbrk.dist.Kp`, `dist.Ki` | Airbrakes on the height above the glide path |
| `shiva.airbrk.dist.Lp`, `dist.Li`, % | Limits of the two parts |
| `shiva.airbrk.dist.Lo`, % | The limit; 0 is off |
| `shiva.airbrk.dist.bias`, % | Airbrakes always open on the approach, to have some to close |

Source code: `src/modules/shiva/reg/wing` in the firmware.
