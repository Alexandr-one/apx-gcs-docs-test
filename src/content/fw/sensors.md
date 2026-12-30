---
description: Step 3 of the integration. The orientation of the units, the place of the sensors, the priority of doubled sensors, the compass calibration and the checks of the attitude, the airspeed and the GPS.
---

# Sensors

In this step the autopilot learns how its units are mounted, and you check that the attitude, the
position and the airspeed on the screen are right. The reference is on the
[Sensors](../ap/sensors.md) and [INS](../ap/ins.md) pages.

## Orientation of the unit with the IMU

Set how the NAV is mounted. The parameters are in the `imu` group of the node:

1. `imu.flip`: which side of the unit looks down.
2. `imu.hdg`: the turn of the unit around the vertical axis, in steps of 90°.
3. `imu.align.roll`, `pitch`, `yaw`: a small correction in degrees after the two above.

Check on the [EFIS](../gcs/efis.md): tilt the vehicle to the right, the roll must go to the
right; lift the nose, the pitch must go up. Do not go on until both are right.

## Place of the sensors

In the `ins` group of the NAV node:

| Parameter | Set |
| --- | --- |
| `ins.align.roll`, `pitch`, `yaw` | How the node is turned in the vehicle, deg |
| `ins.offset.imu`, `gps`, `rng` | Where each sensor is from the center of mass, m: the numbers written down in [step 1](plan.md) |

The other parameters of `ins` suit most vehicles as they are. Leave the group `ins.tune` alone.

## Which chip is used

A board may have two or three gyros, the node uses one of them. `imu.gyro.src`, `imu.acc.src`
and `imu.mag.src` pick the chip; the terminal shows which one is in use. `sh nav imu ls` lists
the IMU chips of the board.

## Two sources of one value

Every sensor group has the parameter `mode`: how important the data of this node is for the
others. Set it on each node that carries a doubled sensor.

| The sensor is | `mode` |
| --- | --- |
| The main one | `primary` |
| The reserve | `secondary` |
| The last reserve | `failsafe` |
| Used only inside its node | `local` |
| Not used | `off` |

INS takes the sensors of its own node first, then the best source it hears. It goes to a worse
source only after the better one has been silent: 400 ms for `secondary`, 600 ms for `failsafe`.
Switch a unit off and look at the terminal: it shows that the source has gone and how many are
alive.

## Compass

Calibrate the magnetometer with the
[Compass calibration](../gcs/plugins/compasscalibration.md) plugin, with the vehicle fully
assembled. After a new payload do it again, or use the node command **Reset magnetometer** of
[INS](../ap/ins.md#node-commands).

## Gyro

Put the vehicle on the ground, do not touch it, and send `sh nav gyro calib` in the
[Terminal](../gcs/plugins/terminal.md). The node prints the bias and the noise. A noise above
1 deg/s is an error: the vehicle moved, or the engine or a fan shakes it. The check only
measures: INS estimates the gyro bias itself. See [Shell](../ap/shell.md#gyro-check-calib).

With the engine running, look at the vibration: the gyro filter and the notch filter of INS
(`ins.gyro.lpf`, `nf`, `nfbw`) are there against it.

## Airspeed

For a vehicle with a [CAS](../ap/cas.md) node:

| Parameter | Set |
| --- | --- |
| `pitot.range` | The range of the sensor chip: 1 PSI or 5 PSI |
| `pitot.bias` | The zero offset, Pa |
| `heater.temp`, `heater.duty` | The pitot heater |

How INS uses the airspeed and the barometer is set on NAV: `ins.air.pitot`, `ins.air.baro`,
`ins.air.min`.

## GPS

| Parameter | Set |
| --- | --- |
| `gps.model` | The dynamic model of the receiver, for example one of the `airborne` models |
| `gps.aux` | Extra constellations |
| `gps.rtk.mode`, `baseline`, `yaw_offset` | For two antennas: the heading from the GPS |

`sh gps ubx cno` shows how well the node hears the satellites.

## Check the step

Open the [EKF Status](../gcs/plugins/ekfstatus.md) window: it shows which sensors the filter uses
and what is wrong with them. Outside, with a GPS fix:

- the attitude on the EFIS follows the vehicle;
- the vehicle is at its real place on the map, the heading is right;
- `est.pos.status` is `ok`.

Next: [Servos and outputs](outputs.md).
