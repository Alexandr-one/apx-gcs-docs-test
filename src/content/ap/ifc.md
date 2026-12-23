---
description: IFC is the interfaces node of the APX Autopilot. Servos, analog inputs, serial ports and power lines, all through one multiplexer.
node: ifc
badge: ifc
documents:
  - assets/nodes/ifc-AP10-footprint.pdf
  - assets/nodes/ifc-AP9R1-footprint.pdf
  - assets/nodes/ifc-AP9-footprint.pdf
---

# IFC: interfaces

IFC connects the autopilot to the rest of the vehicle: the servos, the sensors with analog
outputs, the serial devices, the power lines. It is optional, and there may be several of them
on one vehicle.

![The multiplexer and the ports](assets/diagrams/node-ifc.svg)

The ports of the board are not fixed: a multiplexer maps any signal of the node, a servo output,
an analog input, a serial port, to any of its physical pins. Which signal goes to which pin is
set in the parameters, see [GPIO](../fw/controls_gpio.md).

## Variants

| Variant | Processor | Other |
| --- | --- | --- |
| AP10 | STM32F746 | Multiplexer, voltage and current sensors, power monitor |
| R4 | STM32F746 | |
| R41 | STM32F746 | Humidity sensor |
| SWMF1 | STM32F407 | |

## Features

- 12 general purpose ports through the multiplexer: 8 analog inputs (4 of them for high
  voltage), 2 CAN, 2 serial ports (TTL, RS-232, RS-485), 1-wire.
- 12 drivers of 5 V for PWM and digital outputs.
- Power switches: 2 inputs, 3 outputs; two switched 5 V and 3.3 V outputs, 0.5 A each.
- Some variants have isolated RS-232/485/422 and CAN.

## Modules on the node

[Controls](controls.md) for the servo outputs, [VCP](vcp.md) and [protocols](protocols.md) for
the devices on the ports, [script](script.md) for your own logic.

Source code: `src/nodes/ifc` in the firmware.
