---
description: "The sensors of the APX Autopilot: IMU chips, magnetometers, barometer, pitot, GPS, humidity, analog inputs. Which chip is chosen, the priority on the bus, orientation and calibration parameters."
---

# Sensors and drivers

The sensors sit on several nodes: IMU chips on NAV, a compass and an IMU in the GPS nodes, the
pitot sensor in CAS. Each sensor has a driver in the firmware. The driver reads the chip, applies
the bias, the scale and the orientation, and publishes the data on the CAN bus. [INS](ins.md)
takes the best data it hears, from its own node or from the others.

![Chips, selector, priority and INS](assets/diagrams/sensors.svg)

## Supported chips

| Kind | Chips | Parameter group |
| --- | --- | --- |
| Gyroscope and accelerometer | ICM-42688, ICM-20689, MPU-6000, BMI088, LSM6DSO, LSM9DS1 | `imu.gyro`, `imu.acc` |
| Gyroscope only | BMG160 | `imu.gyro` |
| Magnetometer | MMC5983, BMM150, BMM350, IST8310, LSM9DS1 | `imu.mag` |
| Barometer | MS5611 | `baro` |
| Differential pressure (pitot) | NPA-700, 1 PSI or 5 PSI | `pitot` |
| Humidity and temperature | SHT31 | `humid` |
| GNSS receiver | u-blox (UBX protocol), RTK | `gps` |
| Analog inputs | Internal ADC, ADS1115, LTC2945 power monitor, DS2484 1-Wire | `analog` |

Which chips a board really has is in the table on the [Boards](boards.md) page. The parameters show
only the chips of the board: a NAV R4 lists `icm42688` and `bmi088g` under `imu.gyro`, a NAV AP10
lists `icm20689`, `mpu6000` and `bmg160`.

## One chip of several: src

A board may have two or three gyros. The node uses one of them, the others are turned off.

- `imu.gyro.src`, `imu.acc.src`, `imu.mag.src` pick the chip.
- If the chosen chip is not on the board, the node takes the first one it has.
- When the selection changes, the terminal shows which chip is used now.

## Priority on the bus: mode

Every sensor group has the parameter `mode`. It says how important the data of this node is for
the other nodes.

| mode | The data goes | Used by INS of other nodes |
| --- | --- | --- |
| `off` | Nowhere, the sensor is not used | No |
| `local` | To the modules of this node only | No |
| `primary` | On the bus, first choice | Yes |
| `secondary` | On the bus, second choice | When primary is silent |
| `failsafe` | On the bus, last choice | When primary and secondary are silent |
| `auxillary` | On the bus, never chosen as a source | No |

How INS chooses:

1. The sensors of its own node come first.
2. A better source is taken as soon as it is heard.
3. A source counts as alive after 5 packets in a row without a gap.
4. A worse source is taken only when the better one has been silent: 400 ms for `secondary`,
   600 ms for `failsafe`.
5. A source that comes or goes is shown in the terminal with its priority and the number of the
   sources alive.

## Orientation of the unit

The IMU has to know how the unit is mounted. These parameters are in the `imu` group of the node
with the IMU:

| Parameter | Values | Meaning |
| --- | --- | --- |
| `imu.flip` | `default`, `top`, `left`, `right`, `front`, `rear` | Which side of the unit looks down |
| `imu.hdg` | `default`, `90`, `180`, `270` | The turn of the unit around the vertical axis |
| `imu.align.roll`, `pitch`, `yaw` | deg | A small correction after flip and hdg |

Check after a change: tilt the vehicle to the right, the roll on the [EFIS](../gcs/efis.md) must
go to the right; lift the nose, the pitch must go up.

## Bias and scale of each chip

Every chip has its own `bias` and `scale` for the three axes:

- gyro bias in deg/s, for example `imu.gyro.icm42688.bias`;
- accelerometer bias in m/s²;
- magnetometer bias and scale without units, set by the compass calibration.

Most of these values stay zero and one. INS estimates the gyro and accelerometer bias itself.
The magnetometer is calibrated with the [compass calibration](../gcs/plugins/compasscalibration.md)
plugin. The gyro can be checked with the shell command `sh nav gyro calib`, see
[Shell](shell.md).

## Air data

| Parameter | Meaning |
| --- | --- |
| `pitot.range` | Range of the NPA-700 chip: 1 PSI or 5 PSI |
| `pitot.bias` | Zero offset, Pa |
| `pitot.lpf` | Filter of the airspeed, cut-off frequency |
| `pitot.eas` | Scale from the indicated to the equivalent airspeed |
| `heater.temp`, `heater.duty` | Pitot heater of CAS: target temperature, default 120 °C, and PWM, default 50 % |
| `heater.safety.ocp`, `uvp` | Heater off above 7 A or below 10 V |

How INS uses the barometer and the airspeed is set on NAV: `ins.air.baro`, `ins.air.pitot`,
`ins.air.min`, see [INS](ins.md).

## GPS receiver

| Parameter | Meaning |
| --- | --- |
| `gps.model` | Dynamic model of the receiver: `default`, `portable`, `stationary`, `pedestrian`, `automotive`, `sea`, `airborne 1g`, `2g`, `4g` |
| `gps.aux` | Extra constellations: `all`, `glonass`, `beidou` |
| `gps.itfm.mode`, `bb`, `cw` | Interference monitor and its thresholds, dB |
| `gps.rtk.mode` | RTK: `off`, `mb` moving base, `sb` static base, `rv` rover |
| `gps.rtk.baseline`, `yaw_offset` | Distance between the two antennas, cm, and their angle: the heading from two antennas |
| `gps.debug` | Messages of the receiver in the terminal |

The signal of the satellites is shown by `sh gps ubx cno`.

## Analog inputs

| Group | Inputs | Meaning |
| --- | --- | --- |
| `analog.adc` | Internal ADC (R4, R41, SWMF1 boards) | Each input: Mandala variable `bind`, `mult`, `bias`, rate 1, 10 or 100 Hz, type voltage, PT1000 or NTC |
| `analog.asns` | 4 × 0…5 V | Analog sensors, with `bind`, `mult` and `bias` |
| `analog.vsns` | 4 × 0…30 V | Voltage of the power lines into Mandala variables |
| `analog.imon` | LTC2945 | Voltage and current of the node |
| `analog.owire` | up to 16 | 1-Wire temperature sensors, with a CRC check |

Source code: `src/drivers/sensors` and `src/drivers/analog` in the firmware.
