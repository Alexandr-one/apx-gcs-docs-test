---
description: INS estimates the attitude, position, velocity and wind from the sensors. Sensor sources, the GPS loss, the height source, settings and commands.
---

# INS: navigation

INS (*inertial navigation system*) takes the sensor data and gives the vehicle state: attitude,
position, velocity and wind. All regulators of the autopilot fly on these values. Inside is one
EKF (extended Kalman filter, taken from PX4) that runs at 100 Hz. INS is in the NAV nodes
(R4, R41, AP10) and in some COM nodes.

![Sensors, EKF and outputs](assets/diagrams/ins.svg)

The sensors may be on any node. INS picks the source itself: its own node first, then the other
nodes of the vehicle, then a fix from Ground Control. How the chips and their priority are set is on the [Sensors](sensors.md) page.

## Outputs

| Mandala | Value |
| --- | --- |
| `est.att.roll`, `pitch`, `yaw` | Attitude |
| `est.pos.lat`, `lon`, `hmsl` | Position |
| `est.pos.altitude`, `agl` | Altitude above home, above the ground |
| `est.pos.speed`, `vspeed` | Ground speed, vertical speed |
| `est.lpos.n`, `e`, `d` | Position from home, m |
| `est.lpos.vx`, `vy`, `vz` | Velocity in the body frame |
| `est.wind.speed`, `heading` | Wind |
| `est.ref.lat`, `lon`, `hmsl` | Home: set from Ground Control or by the first GPS fix |
| `est.pos.status`, `est.lpos.status` | `ok`, `busy`, `warning`, `failure` |
| `est.ins.rest` | The vehicle stands still |
| `est.ins.href` | The height source in use |

## Without GPS

![GPS lost and back](assets/diagrams/ins-gps.svg)

In the air INS keeps the position by the airspeed and the wind it has learned while GPS worked.
On the ground without GPS it holds only the attitude. After a catapult launch GPS is not used for
3 s, so the stroke does not spoil the velocity.

## Commands from the autopilot

Group `cmd.ins`. Shiva sets `inair` and `hsel` itself; the others are set by hand or by a script.

| Mandala | Meaning |
| --- | --- |
| `cmd.ins.inair` | `no`, `yes`, `hover`. In the air the wind and the airspeed are used. Set by Shiva when the airspeed, altitude and speed show a flight |
| `cmd.ins.nogps` | Ignore GPS |
| `cmd.ins.nomag` | `no`, `yes` ignore the magnetometer, `fixed` keep the heading |
| `cmd.ins.hsel` | Height source: `baro`, `gps`, `range`, `vision` |
| `cmd.ins.hagl` | Use the rangefinder for the height above the ground |

## Settings

Group `ins` of the node. Defaults suit most vehicles; set `align` and `offset` for your vehicle.

| Parameter | Meaning |
| --- | --- |
| `align.roll`, `pitch`, `yaw` | How the node is turned in the vehicle, deg |
| `offset.imu`, `gps`, `rng`… | Where the sensors are from the center of mass, m |
| `gyro.lpf`, `nf`, `nfbw` | Gyro filter and notch filter, Hz. Use the notch against the motor vibration |
| `acc.grav` | `auto` use the gravity for the attitude when nothing else helps |
| `mag.est` | `auto`, `heading`, `init` only at start, `disable` |
| `mag.decl` | Declination: `auto` from the position, `constant` (`mag.dv`), `mandala` (`sns.mag.decl`) |
| `pos.hsrc` | Height source at start: `baro`, `gps`, `range`, `vision` |
| `pos.gnss` | `auto`, `manual` do not use GPS again after a failure, `always`, `disabled` |
| `air.baro` | `sensor` or `off` |
| `air.pitot` | `sensor`, `mandala` (`sns.pitot.airspeed`), `raw`, `blocked` |
| `air.min` | Lowest airspeed to use, m/s |
| `agl.min`, `max` | Rangefinder working range, m |
| `debug` | Messages in the console: `off`, `info`, `status`, `full` |

The group `ins.tune` sets the EKF noises and gates. Leave it as it is unless the developer asks.

## Node commands

| Command | Does |
| --- | --- |
| Reset IMU bias | Learn the gyro and accelerometer bias again. Do it on the ground, the vehicle still |
| Reset magnetometer | Learn the magnetometer again, for example after a new payload |
| Reset barometer | Reset the barometric height in the EKF |
| Full reset | Restart the EKF |

Source code: `src/modules/ins` in the firmware.
