---
description: COM is the radio node of the APX Autopilot. The same node on board and on the ground links the vehicle with Ground Control. Variants, ATS, USB and Bluetooth.
node: com
badge: com
documents:
  - assets/nodes/com-AP10-footprint.pdf
  - assets/nodes/com-DLF1-footprint.pdf
  - assets/nodes/com-AP9R1-footprint.pdf
  - assets/nodes/com-AP9-footprint.pdf
  - assets/nodes/mhx-AP10-footprint.pdf
  - assets/nodes/mhx-AP9R1-footprint.pdf
  - assets/nodes/mhx-AP9-footprint.pdf
---

# COM: radio link

COM carries the telemetry down and the commands up. The same node is used on both sides: one on
board, one on the ground connected to the Ground Control computer by USB. The radio is a
Microhard 900/400 MHz modem on an interface board of the node.

![The radio link between the vehicle and Ground Control](assets/diagrams/node-com.svg)

![The onboard telemetry unit](assets/nodes/com-unit.webp)

## Variants

| Variant | Processor | Other |
| --- | --- | --- |
| AP10 | STM32F746 | Microhard modem, [ATS](ats.md), power monitor |
| DLF1 | STM32F765 | Own IMU and barometer, [INS](ins.md) and [Shiva](shiva.md): a radio that can fly |
| DLH1 | STM32H753 | Own IMU and barometer, INS and Shiva |
| PLH1 | STM32H753 | INS without Shiva |

## Features

- Up to 100 km line of sight, 230 kbaud.
- USB for the computer, powered from it on the ground.
- Bluetooth 4.0 for the maintenance.
- 12 GPIO ports, RS-232, RS-485 and two CAN interfaces.

## On board and on the ground

The two nodes are told apart by their [identity](identity.md): on the ground the interface is
USB, on board the radio. A ground COM also runs the [ATS](ats.md) module of the tracking
antenna. What the vehicle sends is set by the [telemetry](telemetry.md) module.

Source code: `src/nodes/com` in the firmware.
