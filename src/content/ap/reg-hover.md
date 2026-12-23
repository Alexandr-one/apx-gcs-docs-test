---
description: The hover regulator of a VTOL holds the position or the velocity over the ground with the bank and the pitch angles. Modes, how it takes over near a point, and the settings of shiva.hover.
---

# Hover

A VTOL or a helicopter at hover speeds is steered by tilting: pitch forward to fly forward, bank
to fly sideways. The hover regulator gives these angles to the [tilt regulator](reg-tilt.md).
It works only with `shiva.perf.type` VTOL.

![Hover](assets/diagrams/reg-hover.svg)

## Modes

The mode is `cmd.reg.hover`.

| Mode | The vehicle |
| --- | --- |
| pos | Holds the point. The distance divided by `hover.tc` gives the velocity command, up to `VSO` |
| vel | Flies with the velocity `cmd.pos.vx`, `cmd.pos.vy` from Ground Control or a joystick |

It switches from pos to vel when an airspeed command of 1 m/s or more is given, and back when the
command is below 1 and the vehicle is almost still: then the present place is the new point.

The velocity command grows no faster than 1 m/s² and falls no faster than `shiva.spd.slew`.
For each axis: angle = `Kp` × velocity error + `Kff` × velocity command − `Kd` × acceleration +
integrator, within `Li` and the limits `shiva.pitch.cmd.max` and `shiva.roll.cmd.max`.

## Taking over near a point

In STBY, or at a point of interest with a radius near zero, the [heading regulator](reg-hdg.md)
flies the VTOL to the point. Near it (closer than the speed times `hover.tc`, or the braking
distance) the speed command goes to 0, the heading and speed regulators switch off, and hover pos
takes over. The point counts as reached when the vehicle is within `VSO / 2`, slower than `VSO / 2`
and turned within 15°.

[STBY](stby.md) of a VTOL, the helipad [takeoff](takeoff.md) and [landing](landing.md) use hover.

## Settings

Group `shiva.hover`.

| Setting | Default | Does |
| --- | --- | --- |
| `tc`, s | 4 | Distance to velocity in pos mode |
| `pitch.Kp`, `roll.Kp` | 3 | Angle per m/s of velocity error |
| `pitch.Ki`, `roll.Ki` | 0.1 | Integrator: wind |
| `pitch.Kd`, `roll.Kd` | 0 | Damping by acceleration |
| `pitch.Kff`, `roll.Kff` | 0 | Angle from the velocity command |
| `pitch.Li`, `roll.Li`, deg | 8, 5 | Integrator limit |

Source code: `src/modules/shiva/reg/hover` in the firmware.
