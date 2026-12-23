---
description: GPS is the GNSS receiver node of the APX Autopilot, with its own compass. Variants, RTK, several receivers on one vehicle.
node: gps
badge: gps
documents:
  - assets/nodes/gps-RS1-footprint.pdf
  - assets/nodes/gps-AP10-footprint.pdf
  - assets/nodes/gps-AP9R1-footprint.pdf
  - assets/nodes/gps-AP9-footprint.pdf
---

# GPS: satellite receiver

The GPS node receives GPS, GLONASS, BeiDou and QZSS at once with a built-in antenna: no radio
cable to an outer antenna. It also has a compass, which [INS](ins.md) may use instead of the one
on NAV, away from the magnetic noise of the motors and the wires.

![From the satellites to INS](assets/diagrams/node-gps.svg)

## Variants

| Variant | Receiver | Compass, IMU | Other |
| --- | --- | --- | --- |
| R4 | u-blox | MMC5983, LSM6DSO | |
| AP10 | u-blox | LSM9DS1 | |
| RS1 | u-blox, RTK | IST8310 | MS5611 barometer, serial port |
| CPL2 | u-blox, RTK | BMM350, ICM-42688 | Humidity sensor |

RTK variants give centimeter position with corrections from a base station.

## Several receivers

A vehicle may have two or more GPS nodes, for example on the two sides of a VTOL. INS takes the
best of them and goes on when one fails. On a helicopter the compass of a GPS node on the tail
boom is far from the magnetic noise.

## Settings

The receiver has its own parameters on the node. How INS uses GPS is set on NAV: `ins.pos.gnss`,
`ins.mag.est`, see [INS](ins.md).

Source code: `src/nodes/gps` in the firmware.
