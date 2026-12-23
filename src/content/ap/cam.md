---
description: "Shiva fires the camera shutter by the mission actions and by commands from Ground Control: one shot, every so many meters, every so many milliseconds. Modes, timing and settings."
---

# Camera shots

Shiva gives the shutter pulse `ctr.cam.shot` to the camera. The mission
[camera action](mission.md#actions-of-a-waypoint) and Ground Control set the mode. It works only
with `shiva.cam.mode` on; otherwise the pulse stays off and the commands are ignored.

![Camera by distance](assets/diagrams/cam.svg)

## Modes

The mode is `cmd.cam.mode`.

| Mode | Shots |
| --- | --- |
| off | None |
| single | One shot, then off |
| distance | A shot every `cmd.cam.dshot` meters over the ground |
| time | A shot every `cmd.cam.tshot` milliseconds |

A shot is a 50 ms pulse with at least 20 ms after it, so the fastest is one shot every 70 ms.
A shorter time gives the warning *cam: shot rate limited to 70ms*. The count starts again on
every mode change.

## When the shots stop

The camera mode and its distance and time are reset on every flight mode change and on every
passed waypoint or point of interest. So a camera mode set at one waypoint works until the next
waypoint, unless that one has its own camera action. A mode set from Ground Control also stops at
the next waypoint.

## Settings

| Setting | Default | Does |
| --- | --- | --- |
| `shiva.cam.mode` | off | Shots by the mission and the commands |

Wire `ctr.cam.shot` to the camera output in the [IFC](ifc.md) or another node.

Source code: `src/modules/shiva/cam` in the firmware.
