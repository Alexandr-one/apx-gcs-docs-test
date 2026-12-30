---
title: Integration manual
description: How to put the APX Autopilot on a vehicle. The order of the work, from the choice of the nodes to the first automatic flight, with links to the reference of every step.
---

# Integration manual

This manual tells how to put the APX Autopilot on your vehicle and bring it to the first automatic
flight. It is a set of instructions, in the order the work is done. What a module does and what
every parameter means is in the two reference sections:

- [Autopilot](../ap/index.md): the modules of the firmware, the flight modes, the nodes;
- [Ground Control](../gcs/index.md): the program of the operator and its plugins.

![The steps of the integration](assets/diagrams/integration.svg)

## The steps

| Step | What you do | Result |
| --- | --- | --- |
| 1. [Plan the system](plan.md) | Choose the nodes and decide what is doubled | A list of the units and their places |
| 2. [Connect Ground Control](connect.md) | Install the program, connect a node, update the firmware | Every node is seen and has the latest firmware |
| 3. [Sensors](sensors.md) | Tell the autopilot how the units are mounted, calibrate the compass | The attitude and the position on the screen are right |
| 4. [Servos and outputs](outputs.md) | Map the controls to the pins, set the directions and the limits | The surfaces follow the sticks the right way |
| 5. [Radio link](link.md) | Set the modems, the telemetry and the action on a lost link | The vehicle is in the fleet list over the radio |
| 6. [Describe the vehicle](airframe.md) | Set the speeds, the altitudes, the safety and the runway | The procedures know what the vehicle can do |
| 7. [Try it at the desk](bench.md) | Fly the mission in the simulator | The crew and the mission are ready |
| 8. [First flights](flights.md) | Go from the manual modes to the mission, tune the regulators | The vehicle flies the mission and lands by itself |

Do the steps in this order: each one uses the result of the steps before it.

## What you need

- The nodes for the vehicle, see [Plan the system](plan.md).
- A computer with [Ground Control](../gcs/install.md), Linux or macOS.
- A USB cable to a node for the work at the desk, and a ground modem for the work over the radio.
- A joystick for the manual modes, see the [Joystick](../gcs/plugins/joystick.md) plugin.

## Rules for the whole work

- **A zero switches a feature off.** Where it makes sense, a parameter set to zero turns its
  feature off.
- **Change one thing at a time**, then check the result. The [Terminal](../gcs/plugins/terminal.md)
  shows the messages of the nodes after every change.
- **Keep the propeller off or the engine disabled** while you set the outputs on the ground.
- **Upload, then check.** A changed parameter is on board only after **Upload** in the
  [Parameters](../gcs/plugins/parameters.md) window. Every uploaded configuration is stored by
  Ground Control and can be loaded again.

> [!NOTE]
> The manual covers the settings of the autopilot. The wiring of the units, their connectors and
> the power supply are not described here yet: ask [UAVOS](../contacts.md) for the drawings of
> your set.
