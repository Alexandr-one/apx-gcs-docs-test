---
description: The heading regulator steers the vehicle with the bank angle by the L1 guidance. It holds a bearing, flies to a point, along a line or on a circle, learns the side trim. Modes and settings of shiva.bearing.
---

# Heading and L1

The heading regulator steers the vehicle over the ground. It does not move the servos: it gives
the bank angle to the [tilt regulator](reg-tilt.md). The way is computed by L1 guidance: the
vehicle aims at a point a little ahead on its way and banks just enough to get there.

![L1 guidance](assets/diagrams/reg-hdg.svg)

## Modes

The mode is `cmd.reg.hdg`; the procedure sets it.

| Mode | The vehicle | Used by |
| --- | --- | --- |
| fixed | Holds the bearing `cmd.pos.bearing` | UAV |
| direct | Flies straight to the point | WPT without line tracking, the first point |
| track | Flies along the line from the previous point to the next one | WPT with line tracking, landing final |
| loiter | Circles the point with `cmd.pos.radius`; a positive radius clockwise | STBY, POI, landing circle |

In **track** mode a vehicle far behind the start of the line first flies to the start. **ADJ**
(`cmd.proc.adj`) moves the line or the circle to the side by that many meters. In loiter each
full circle counts down `cmd.proc.orbs`.

A VTOL with a radius near zero flies straight to the point, and the [hover regulator](reg-hover.md)
takes it there.

## How it works

The distance to the aim point L1 grows with the ground speed and with `dist` (an L1 period:
larger is softer) and `damp`. The side acceleration that brings the vehicle onto the way gives
the bank: bank = atan(acceleration / g), up to `shiva.roll.cmd.max`. Near the target the turn is
softened, so the vehicle does not circle around the point.

- **Turn direction** (`topt`): `optimized` keeps turning the same way when the target is behind
  and the vehicle is already banked; `shortest` always turns the shorter way.
- **Geofence**: in `avoid` mode the [geofence](geofence.md) closes a sector of headings here.
- **Waypoint passed**: closer than `min(radius, L1)` (the radius is `bearing.radius`, 20 m if 0),
  or the bearing to the point turns faster than `trig` deg/s, which means it is flying past.

## Side trim

A vehicle that flies a little to one side of the line (a servo zero, a small slip) can learn the
correction. With `trim.tc` above 0 the regulator slowly collects the side acceleration it needs in
straight flight and adds it to the bank, up to `trim.max` degrees. It learns only on the line, in
fixed, direct or track mode, in the air, in automatic RC, above `VSO`, with the bank not at its
limit. It keeps the value on circles and starts from zero on the ground.

## Settings

Group `shiva.bearing`.

| Setting | Default | Does |
| --- | --- | --- |
| `dist` | 25 | L1 period. Larger: softer, wider turns; smaller: sharper, may snake |
| `damp` | 0.9 | L1 damping |
| `radius`, m | 50 | Waypoint switch distance |
| `trig`, deg/s | 10 | Waypoint passed when the bearing to it turns faster |
| `topt` | optimized | Turn direction: `optimized` or `shortest` |
| `trim.tc`, s | 0 | Side trim learning time; 0 is off. Use 30–60 s |
| `trim.max`, deg | 5 | The largest side trim |
| `est` | vel | Bearing source: `vel` (course over the ground) or `yaw`, see [estimators](estimators.md#bearing) |

## Tuning

The usual steps; the firmware has no tuning procedure of its own. Tune roll and yaw first.

1. Fly a mission with long lines in WPT with line tracking.
2. Snakes along the line: raise `dist`. Comes onto the line too slowly, overshoots in the
   corners: lower `dist`.
3. Overshoot after a turn: raise `damp` a little.
4. Steady side offset on long lines: `trim.tc` 30–60 s.

Source code: `src/modules/shiva/reg/hdg` in the firmware.
