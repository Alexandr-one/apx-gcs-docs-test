---
description: NAV is the navigation computer of the APX Autopilot. The IMU, INS and Shiva on one board. Variants, sensors, ports and modules.
node: nav
badge: nav
documents:
  - assets/nodes/nav-R4-exp-pinouts.pdf
  - assets/nodes/nav-AP10-footprint.pdf
  - assets/nodes/nav-AP9R1-footprint.pdf
  - assets/nodes/nav-AP9-footprint.pdf
---

# NAV: navigation computer

NAV is the heart of the autopilot. It has its own inertial sensors and runs the navigation and
the flight control: [INS](ins.md) estimates the state, [Shiva](shiva.md) flies the vehicle, the
[controls](controls.md) mixer drives the servos. The telemetry for Ground Control is made here
too.

![The navigation unit of the APX Autopilot](assets/nodes/nav-unit.webp)

![What goes into NAV and what comes out](assets/diagrams/node-nav.svg)

## Variants

| Variant | Processor | Inertial sensors | Other |
| --- | --- | --- | --- |
| R4 | STM32F746 | ICM-42688, BMI088, MMC5983 compass | |
| R41 | STM32F746 | ICM-42688, BMI088, MMC5983 compass | Humidity sensor, [swarm](swarm.md) |
| AP10 | STM32F746 | ICM-20689, MPU-6000, BMG160, BMM150 compass, MS5611 barometer | Power and voltage monitor |

Two or three IMU chips on one board give redundant rates and accelerations; INS takes the best.

## Features

- Redundant IMU: gyros, accelerometers, compass, pressure.
- Backup battery and real-time clock, non-volatile NVRAM memory.
- 12 GPIO ports (3 V), RS-232, RS-485 and two CAN interfaces.

## Modules on the node

| Module | Page |
| --- | --- |
| Navigation | [INS](ins.md) |
| Flight control | [Shiva](shiva.md) |
| Output mixer | [Controls](controls.md) |
| Telemetry, identity | [Telemetry](telemetry.md), [identity](identity.md) |
| Onboard programs | [Script](script.md) |
| Ports and devices | [VCP](vcp.md), [protocols](protocols.md) |

Source code: `src/nodes/nav` in the firmware.
