---
description: Servo is the node of the servo drive. It takes the position command and turns its motor with its own regulators. Settings and protections.
node: servo
badge: servo
---

# Servo: servo drive

The servo node is the controller of a servo drive. It takes the position command from the
autopilot and turns its motor with its own position and velocity regulators. Back it sends its
telemetry and its faults.

![Command, regulators, motor](assets/diagrams/node-servo.svg)

![A servo drive](assets/nodes/servo.webp)

## Variants

| Variant | Processor |
| --- | --- |
| 01B | STM32F765 |
| 02B | STM32F765 |

## Settings

Group `core` of the node.

| Parameter | Meaning |
| --- | --- |
| `min_pos`, `max_pos`, `zero_pos` | Travel of the output and its zero |
| `max_vel` | Highest speed |
| `pr_max_vel`, `pr_max_acc` | Speed and acceleration of a move |
| `peak_curr`, `peak_curr_time` | Peak current and how long it is allowed |
| `reg.pos_kp`, `pos_ki`, `vel_kp`, `vel_ki` | Position and velocity regulators |
| `foll_err.*` | How far the output may lag behind the command |
| `actions.posferr` | On a large lag: `Power Off` or `Do Nothing` |
| `ovoltlev` | Over voltage level |

Node commands: load the basic configuration, read the serial number, the version and the
telemetry, stop, reset a fault.

Source code: `src/nodes/servo` in the firmware.
