---
description: "The boards of the APX Autopilot nodes: AP10, R4, R41, RS1, CPL2, DLF1, DLH1, PLH1, SWMF1. Processor, sensors, ports and firmware file of each board."
documents:
  - assets/nodes/nav-AP10-footprint.pdf
  - assets/nodes/gps-AP10-footprint.pdf
  - assets/nodes/cas-AP10-footprint.pdf
  - assets/nodes/com-AP10-footprint.pdf
  - assets/nodes/ifc-AP10-footprint.pdf
  - assets/nodes/mhx-AP10-footprint.pdf
  - assets/nodes/com-DLF1-footprint.pdf
  - assets/nodes/gps-RS1-footprint.pdf
  - assets/nodes/nav-R4-exp-pinouts.pdf
---

# Boards

A node is a role: NAV, GPS, COM. A board is the hardware that plays it. One node has several
boards, and one board family covers several nodes: AP10 has a NAV, a GPS, a CAS, a COM and an IFC
board. Each board has its own firmware, built for its processor and its sensors.

The tables are taken from the firmware files of the latest release of the nodes firmware,
11.2.23. Each file names the node, the board, the processor and the parameters, so the list of
sensors and ports is the one the firmware really has.

## Which board you have

- In Ground Control the list of the nodes shows the board next to the version of the firmware,
  for example `R4 11.2.23`.
- The firmware file has the node and the board in its name: `nav-R4-11.2.23.apxfw` is the firmware
  of NAV on the R4 board. The [Firmware loader](../gcs/plugins/firmwareloader.md) takes the file for
  the board of the node itself; only **Format** asks for the board, and a wrong one stops the node.

## All boards

| Node | Board | Processor | Sensors | Ports |
| --- | --- | --- | --- | --- |
| [NAV](nav.md) | AP10 | STM32F746, Cortex-M7 | ICM-20689 and MPU-6000 (gyro, acc), BMG160 (gyro), BMM150 (mag), MS5611 (baro), voltage sensors, power monitor | UART1, UART2, RS232, RS422, CAN |
| | R4 | STM32F746, Cortex-M7 | ICM-42688 and BMI088 (gyro, acc), MMC5983 (mag), ADC inputs | U1–U8, C1, C2 |
| | R41 | STM32F746, Cortex-M7 | As R4, plus SHT31 humidity and temperature | U1–U8, C1, C2 |
| [GPS](gps.md) | AP10 | STM32F103, Cortex-M3 | u-blox, LSM9DS1 (gyro, acc, mag) | |
| | R4 | STM32F103, Cortex-M3 | u-blox, LSM6DSO (gyro, acc), MMC5983 (mag) | |
| | RS1 | STM32L462, Cortex-M4 | u-blox with RTK, IST8310 (mag), MS5611 (baro) | U3 |
| | CPL2 | STM32L486, Cortex-M4 | u-blox with RTK, ICM-42688 (gyro, acc), BMM350 (mag), SHT31 humidity | |
| [CAS](cas.md) | AP10 | STM32F103, Cortex-M3 | NPA-700 (pitot), MS5611 (baro), pitot heater | |
| [COM](com.md) | AP10 | STM32F746, Cortex-M7 | Microhard radio, power monitor | RS232, RS422, C1, C2 |
| | DLF1 | STM32F765, Cortex-M7 | ICM-20689 (gyro, acc), MMC5983 (mag), MS5611 (baro) | RS422, RSXXX |
| | DLH1 | STM32H753, Cortex-M7 | As DLF1 | RS422, RSXXX |
| | PLH1 | STM32H753, Cortex-M7 | No own sensors | RS422, RSXXX, CAN |
| [IFC](ifc.md) | AP10 | STM32F746, Cortex-M7 | 4 analog inputs 0…5 V, 4 voltage inputs 0…30 V, power monitor | RS232 × 2, RS422 × 2, RS485, CAN |
| | R4 | STM32F746, Cortex-M7 | ADC inputs | U1–U6, C1, C2 |
| | R41 | STM32F746, Cortex-M7 | ADC inputs, SHT31 humidity | U1–U6, C1, C2 |
| | SWMF1 | STM32F407, Cortex-M4 | ADC inputs | U1, U2, U4, U6, C2 |
| [Ghanta](ghanta.md) | RS1 | STM32F407, Cortex-M4 | | U1, U2, U4, U6, C1, C2 |
| [SIM](sim.md) | APX | Linux x86-64, macOS | Simulated | |

The ports are the [VCP](vcp.md) ports of the board: U for a serial port, C for a CAN port.

## What runs on each board

| Board | INS and Shiva | Script | Controls and protocols | Telemetry | ATS |
| --- | --- | --- | --- | --- | --- |
| NAV AP10, R4, R41 | Yes | Yes | Yes | Yes | |
| COM DLF1, DLH1 | Yes | Yes | Yes | Yes | |
| COM PLH1 | INS only | | Yes | Yes | |
| COM AP10 | | Yes | Yes | Yes | Yes |
| IFC AP10, R4, R41, SWMF1 | | Yes | Yes | | |
| Ghanta RS1 | | Yes | Yes | Yes | Yes |
| GPS, CAS | | | | | |
| SIM | Yes | Yes | Yes | Yes | |

A COM DLF1 or DLH1 has its own IMU, barometer, INS and Shiva: it is a radio that can fly the
vehicle alone, or a second flight computer next to NAV. COM PLH1 runs INS on the sensors of the
other nodes.

## Sensors of several boards

A vehicle with NAV R4 and GPS R4 has three gyros: ICM-42688 and BMI088 on NAV, LSM6DSO in the GPS
node. NAV uses one of its own chips, the GPS node publishes its IMU with a lower priority, and INS
switches to it when NAV's IMU is lost. How the chip and the priority are chosen is on the
[Sensors](sensors.md) page.

## Older boards

Boards of the AP7, AP8 and AP9 families have no firmware in the current release. Their footprint
drawings are on the pages of the nodes.

Source code: the drivers of the chips are in `src/drivers`, the nodes in `src/nodes` of the
firmware.
