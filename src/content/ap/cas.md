---
description: CAS is the air data node of the APX Autopilot. The pitot probe, airspeed and pressure altitude, the heater of the tube.
node: cas
badge: cas
documents:
  - assets/nodes/cas-AP10-footprint.pdf
  - assets/nodes/cas-AP9-footprint.pdf
---

# CAS: air data

CAS measures the air: the total and the static pressure from the pitot tube of the vehicle. They
give the airspeed and the pressure altitude. The airspeed is needed for the automatic
[landing](landing.md), for the stall protection and for the flight without GPS: then
[INS](ins.md) keeps the position by the airspeed and the wind.

![From the pitot tube to INS](assets/diagrams/node-cas.svg)

## Variants

| Variant | Processor | Sensors |
| --- | --- | --- |
| AP10 | STM32F103 | NPA-700 differential pressure, MS5611 barometer |

## Features

- High accuracy sensors with temperature compensation.
- The pressure altitude is fused with the accelerometers in INS: fast and smooth vertical
  speed.
- Heater of the pitot tube with its own temperature control, against ice.
- RS-485 output (NMEA or raw data) for other equipment.

Source code: `src/nodes/cas` in the firmware.
