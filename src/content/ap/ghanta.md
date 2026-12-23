---
description: Ghanta is a USB stick that links a computer with the CAN network of the vehicle, for setup on the bench and for a ground station.
node: ghanta
badge: ghanta
documents:
  - assets/nodes/ghanta-AP9-footprint.pdf
  - assets/nodes/ghanta-RUS-footprint.pdf
---

# Ghanta: USB to CAN

Ghanta is a USB stick that connects a computer with Ground Control to the CAN network of the
vehicle. With it the nodes are set up and updated on the bench without the radio.

![Computer, Ghanta, the nodes of the vehicle](assets/diagrams/node-ghanta.svg)

## Variants

| Variant | Processor | Modules |
| --- | --- | --- |
| RS1 | STM32F407 | Telemetry, identity, [ATS](ats.md), scripts, ports |

With the ATS module Ghanta RS1 can also drive a tracking antenna in a ground station.

Source code: `src/nodes/ghanta` in the firmware.
