---
description: SIM is the autopilot as a program on a computer. It runs the real firmware modules with the X-Plane simulator and Ground Control.
node: sim
badge: sim
---

# SIM: the autopilot on a computer

SIM is not a board: it is the firmware of the autopilot built as a program for Linux and macOS.
It runs the same modules as [NAV](nav.md): [INS](ins.md), [Shiva](shiva.md), telemetry,
[scripts](script.md), [swarm](swarm.md). The sensors come from the X-Plane flight simulator,
the controls go back to it, Ground Control sees it as a vehicle.

![X-Plane, SIM and Ground Control](assets/diagrams/node-sim.svg)

## Use

Ground Control downloads it with the firmware release and unpacks it to
`Documents/UAVOS/Firmware/sim`. The simulator plugin starts it for you: see the
[simulation quickstart](../gcs/sim.md).

- Fly a new mission at the desk before the real flight.
- Train the crew on the [control panel](../gcs/control.md) and the procedures.
- Try the parameters of [Shiva](shiva.md) and the scripts without hardware.

It also speaks MAVLink for external vision, GPS and RC sources.

Source code: `src/nodes/sim` in the firmware.
