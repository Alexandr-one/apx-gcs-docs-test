---
description: The nodes of the APX Autopilot. The units on one CAN bus, what each of them does, which modules run where, redundancy and the firmware.
---

# Nodes: the units of the autopilot

The APX Autopilot is not one box. It is a set of small units, the **nodes**, on one CAN bus. Each
node has its own processor and firmware and does its part: the navigation computer flies, the
GPS node gives the position, the air data node the speed, the radio node the link. Put in the
nodes the vehicle needs, in the places where they work best.

![The nodes on the CAN bus and the link to Ground Control](assets/diagrams/nodes.svg)

![A unit of the APX Autopilot](assets/nodes/cpu-unit.webp)

## The nodes

| Node | Does | Variants |
| --- | --- | --- |
| [NAV](nav.md) | Navigation computer: IMU, [INS](ins.md), [Shiva](shiva.md) | R4, R41, AP10 |
| [GPS](gps.md) | GNSS receiver and compass | R4, AP10, RS1, CPL2 |
| [CAS](cas.md) | Air data: airspeed and pressure altitude, pitot heater | AP10 |
| [COM](com.md) | Radio link, on board and on the ground | AP10, DLF1, DLH1, PLH1 |
| [IFC](ifc.md) | Interfaces: servos, inputs, serial ports, power lines | R4, R41, AP10, SWMF1 |
| [Servo](servo.md) | Servo drive with its own regulators | 01B, 02B |
| [Ghanta](ghanta.md) | USB-CAN stick for a computer | RS1 |
| [SIM](sim.md) | The autopilot as a program on a computer, for simulation | — |

The processor, the sensors and the ports of every board are on the [Boards](boards.md) page.

## How they work together

- **One network.** All nodes see all values of [Mandala](../fw/mandala.md) on the bus. A module
  takes its data from any node: INS on NAV uses the GPS node and the CAS node as if they were
  inside.
- **The best source is chosen.** When two nodes give the same value, the sensors of the node
  itself come first, then the other nodes by their priority.
- **Redundancy.** Two GPS nodes on the two sides of a vehicle, two IFC for the servos, a second
  COM with its own radio: the system goes on when one of them fails.
- **One firmware.** Every node runs the APX firmware with the modules it needs. The modules are
  the same everywhere: a [script](script.md) or a [protocol](protocols.md) can run on any node
  that has them.

## Setting up

Every node has its own parameters in Ground Control: the
[Parameters](../gcs/plugins/parameters.md) plugin lists the nodes of the vehicle and their
groups. The firmware of the nodes is updated by the
[Firmware loader](../gcs/plugins/firmwareloader.md). A node has a name and a serial number;
two nodes of one kind are told apart by their names.
