---
description: The engine regulator holds the RPM with the throttle or the prop pitch, starts the engine, cuts it, works as a glider. How TECS drives it and the settings of shiva.eng.
---

# Engine

The engine regulator gives the throttle `ctr.eng.thr` and the prop pitch `ctr.eng.prop`. With an
RPM sensor it works as a governor: it holds the RPM. Without one, [TECS](reg-tecs.md) sets the
throttle directly.

![Engine governor](assets/diagrams/reg-eng.svg)

## What TECS drives

| Setup | TECS sets |
| --- | --- |
| No governor (`Kp` 0, or no RPM limits) | The throttle, between `thr.min` and `thr.max` |
| Governor and a variable pitch prop (`prop.max` above `prop.min`) | The prop pitch; the governor holds the RPM |
| Governor, fixed prop | The RPM, between `rpm.min` and `rpm.max`; the governor makes the throttle |

## The governor

The RPM error, divided by `rpm.max`, goes through `Kp`, `Ki` and `Kd` (on the RPM change), plus a
feed-forward from the RPM command and the prop pitch (`gain.Kff`, `gain.min`). The RPM command
changes no faster than `rpm.slew`, the throttle no faster than `thr.slew`. An RPM command below 1
closes the throttle. At low RPM the positive prop pitch is reduced down to `prop.gain` times.

The RPM comes from `sns.eng.rpm`, filtered (`rpm.filter.*`). Without RPM data for more than a
second the regulator still runs, five times a second.

**Glider** (`cmd.eng.hgl`): the governor holds the RPM with the prop pitch (`glider.Kp`, `Ki`,
`Kd`), and TECS drives the throttle.

## Start, spin, cut

The engine mode is `cmd.eng.mode`:

- **start**: horn, `starter.pause`, then the starter at `starter.thr` for `starter.time`;
- **spin**: the RPM command `rpm.cruise`, the prop at `prop.start`, the throttle grows by
  `thr.start` %/s; at the RPM it goes to auto. Without a governor the throttle goes up to 100 %;
- `cmd.eng.cut` closes the throttle; `cmd.eng.ovr` or the regulator off gives the stick throttle.

`est.eng.status` warns when the throttle is at `thr.max` or the RPM is out of its limits.

## Settings

Group `shiva.eng`.

| Setting | Default | Does |
| --- | --- | --- |
| `Kp` | 2.5 | Governor gain; 0 switches the governor off |
| `Ki`, `Kd` | 0, 3.1 | Governor integrator and damping |
| `gain.Kff`, `gain.min` | 0 | Feed-forward from the RPM command and the prop |
| `rpm.cruise`, `rpm.min`, `rpm.max` | – | RPM: cruise, the range TECS may use |
| `rpm.slew`, rpm/s | 500 | How fast the RPM command changes |
| `rpm.start`, rpm/s | – | RPM growth that counts as started in spin |
| `rpm.filter.err`, `proc`, `rate` | 100, 0.2, 0.1 | RPM filter |
| `thr.min`, `thr.max`, % | 0, 100 | Throttle range. `thr.min`: 0 electric, small for a folding prop, idle for a fuel engine. Lower `thr.max` on an overpowered vehicle |
| `thr.slew`, %/s | – | How fast the throttle changes |
| `thr.start`, %/s | 10 | Throttle growth in spin |
| `prop.min`, `prop.max`, % | 0, 100 | Prop pitch range |
| `prop.slew`, `prop.start`, % | – | Prop pitch speed and the pitch at the start |
| `prop.gain` | 0.1 | Prop pitch share at low RPM |
| `glider.Kp`, `Ki`, `Kd` | – | Governor on the prop pitch in glider mode |
| `starter.pause`, `starter.time`, s; `starter.thr`, % | – | The start sequence |
| `thr.fuel` | – | Throttle to endurance factor for the [fuel estimate](estimators.md#fuel) |

Source code: `src/modules/shiva/reg/eng` in the firmware.
