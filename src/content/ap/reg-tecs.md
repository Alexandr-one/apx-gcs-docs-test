---
description: TECS holds the altitude and the airspeed together through the energy of the vehicle. The throttle sets the total energy, the pitch shares it between height and speed. How it works and the settings of shiva.spd and shiva.alt.
---

# Altitude and speed (TECS)

An airplane trades height for speed and back: nose down, it speeds up; nose up, it slows down.
So the altitude and the speed are not held separately. TECS (Total Energy Control System) looks
at the energy of the vehicle:

- the **throttle** sets the total energy: height plus speed;
- the **pitch** shares it between height and speed.

![TECS](assets/diagrams/reg-tecs.svg)

## When it works

`cmd.reg.spd` (the pitch part) and `cmd.reg.alt` (the throttle part) on, in UAV, WPT, STBY and in
the flight stages of takeoff and landing. `cmd.reg.alt` set to `rate` holds the vertical speed
`cmd.pos.vspeed` instead of an altitude: the helipad landing uses it. The targets are
`cmd.pos.altitude` and `cmd.pos.airspeed`.

## How it works

1. **Targets.** The airspeed target is limited to `VNE`. In a bank the stall speed grows, so the
   least airspeed is `VSO / √cos(bank)`. The speed target changes no faster than `spd.slew`.
2. **Vertical speed.** The altitude error divided by `alt.tc`, within `shiva.perf.climb` and
   `shiva.perf.sink`, changing no faster than `alt.slew`. At low speed the climb and sink limits
   are cut by `alt.gain.climb` and `alt.gain.sink`.
3. **Speed change.** The speed error divided by `spd.tc`.
4. **Throttle.** The wanted rate of total energy minus the real one, through `alt.Kp` and
   `alt.Ki`. In a bank `alt.gain.roll` adds throttle for the drag of the turn. The throttle stays
   between `shiva.eng.thr.min` and `thr.max` and goes to the [engine regulator](reg-eng.md).
5. **Pitch.** The balance of the energies by the weight `spd.weight` (0: height first, 1: speed
   first), through `spd.Kp` and `spd.Ki`, within `shiva.pitch.cmd.max`. It goes to the
   [pitch regulator](reg-tilt.md).

The weight is `spd.weight` times `cmd.pos.tecs`; the landing changes `cmd.pos.tecs` by stage, every
mode change sets it back to 1. With `spd.wgain` the weight goes to 1 (speed first) when the
airspeed falls below `VC`: the vehicle gives up height, not speed, near the stall.

On a VTOL below `VC` the throttle holds only the height, the pitch only the speed, and the ground
speed is used instead of the airspeed at hover speeds.

## Settings

| Setting | Default | Does |
| --- | --- | --- |
| `shiva.spd.tc`, s | 6 | Speed error to the rate of speed change |
| `shiva.spd.Kp` | 0.5 | Pitch gain |
| `shiva.spd.Ki` | 1.1 | Pitch integrator. **Works only with `spd.Li` above 0** |
| `shiva.spd.Li`, deg | 0 | Pitch integrator limit |
| `shiva.spd.weight` | 1 | 0: altitude first, 1: speed first, 0.5: both |
| `shiva.spd.wgain` | 0 | Speed first near the stall |
| `shiva.spd.slew`, m/s² | 1 | How fast the speed target changes |
| `shiva.alt.tc`, s | 10 | Altitude error to vertical speed |
| `shiva.alt.Kp` | 0.3 | Throttle gain |
| `shiva.alt.Ki` | 0.1 | Throttle integrator |
| `shiva.alt.gain.roll` | 0 | More throttle in turns |
| `shiva.alt.gain.climb`, `gain.sink` | 0 | Smaller climb and sink limits at low speed, 0 to 1 |
| `shiva.alt.slew`, m/s² | 1 | How fast the vertical speed target changes |

From other groups: `shiva.perf.climb`, `sink`, `VSO`, `VC`, `VNE` and `shiva.eng.thr.min`, `thr.max`.

## Tuning

The usual steps; the firmware has no tuning procedure of its own. Tune roll and pitch first, set
`shiva.perf` and the throttle limits.

1. In UAV give a climb of 50 m and a descent of 50 m. The vehicle must keep the speed and not
   swing in height at the end. Swings: raise `alt.tc` or lower `alt.Kp`.
2. Give a speed change of 5 m/s. It must reach it without swinging in pitch. Swings: raise
   `spd.tc` or lower `spd.Kp`.
3. A steady speed error: give `spd.Li` a few degrees, then `spd.Ki` works.
4. Loses height in turns: `alt.gain.roll`.
5. An overpowered vehicle: lower `shiva.eng.thr.max` to just enough to climb.

Source code: `src/modules/shiva/reg/tecs` in the firmware.
