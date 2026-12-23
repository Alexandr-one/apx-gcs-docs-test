---
description: The ats module of the APX ground modem turns a directional antenna after the vehicle. How it works, its parameters, how to set it up and how to switch it off.
---

# ATS: antenna tracking

ATS (*antenna tracking system*) turns a directional ground antenna so that it always looks at
the vehicle. A directional antenna reaches farther than an omnidirectional one, but only while it
points at the vehicle.

The work is shared by two parts:

- the `ats` module of the firmware runs in the ground modem node: COM AP10 or
  Ghanta RS1. It computes where the antenna must look and drives the rotator;
- the [ATS plugin](../gcs/plugins/ats.md) of Ground Control tells the module where the vehicle is
  and in which mode to work.

## How it works

![ATS data flow](assets/diagrams/ats.svg)

1. The vehicle sends its position in telemetry.
2. The ATS plugin sends that position and the mode to every ground modem in the fleet, ten times a
   second (`cmd.ats`).
3. The module knows where the antenna stands from its own GPS (`est.ats.lat`, `lon`, `hmsl`).
   From the two positions it computes the bearing and the elevation to the vehicle:
   `cmd.ats.yaw` and `cmd.ats.pitch`.
4. It knows where the antenna looks from the encoder of the rotator or from a dual-antenna RTK
   heading, plus the bias `hbias` (`est.ats.yaw`, `pitch`).
5. The regulator turns the difference into the control values `ctr.ats.yaw` and
   `ctr.ats.pitch`, from −1 to +1. It runs 20 times a second.
6. The [controls mixer](../fw/controls.md) of the node sends them to the output channels that
   drive the rotator motors.

The ground modem also reports its own position and the antenna heading as a unit position and
heading: in Ground Control the station is seen on the map, turned the way the antenna looks.

## Modes

Three different settings are called "mode", do not mix them up:

| Where | Values | What it is |
| --- | --- | --- |
| Parameter `ats.mode` of the node | `off`, `on` | Whether the module runs at all |
| ATS plugin, **ATS units** | AUTO, TRACK, MANUAL | What the operator chooses in Ground Control |
| Mandala `cmd.ats.mode` | `off`, `track`, `manual`, `search` | What the plugin sends to the node; the module works by it |

The operator never sets `cmd.ats.mode` by hand: the plugin turns the choice into it.

| Plugin | `cmd.ats.mode` sent | What the antenna does |
| --- | --- | --- |
| TRACK | `track` | Follows the vehicle |
| MANUAL | `manual` | Turned by the operator with the RC sticks (`cmd.rc.roll` turns, `cmd.rc.pitch` tilts) |
| AUTO | `manual` while this ground modem is the selected unit, `track` otherwise | |
| **Enable** turned off | `off`, once | Stops: the target angle is set to where the antenna looks now, both controls are 0 |

`search` exists in the dictionary, but the plugin never sends it and the module does nothing in it.

In `manual` the result depends on the heading source:

- `hdg` = `enc`: a stick moves the target angle, the regulator holds the antenna there. Full
  stick turns the target by about 70° a second. The tilt target is kept from −6° to 99°;
- `hdg` = `gps`: a stick drives the motor directly, the control value equals the stick. Released
  stick (less than 0.05) stops the motor.

## Parameters

The parameters are in the `ats` group of the ground modem node (COM AP10, Ghanta RS1); the
nodes of the vehicle do not have it. See
[Parameters](../gcs/plugins/parameters.md).

| Parameter | Values | Meaning |
| --- | --- | --- |
| `mode` | `off`, `on` | `on` runs the module. With `off` it computes nothing and publishes nothing |
| `type` | `ground`, `board` | Where the antenna is. Only `ground` works: `board` is not implemented yet |
| `hdg` | `enc`, `gps` | Source of the antenna heading. `enc`: the encoder of the rotator (`sns.com.yaw`). `gps`: the heading of a dual-antenna RTK receiver (`sns.rtk.yaw`) |
| `hbias` | deg | Added to the measured heading. Set it so that the heading is counted from true north |
| `yaw.tc` | s, min 0.3 | Turn gain: the control reaches its limit when the error is π · `tc` radians (`tc` = 1: 180°, `tc` = 0.3: 54°). Smaller is faster and less smooth. Values below 0.3 are taken as 0.3 |
| `pitch.tc` | s, min 0.3 | The same for the tilt |

The regulator is proportional only: control = error ÷ (π · `tc`), limited to ±1.

## In Ground Control

The [ATS plugin](../gcs/plugins/ats.md) is in **Tools**, **ATS**:

- **Enable** sends the vehicle position and the modes. Turning it off sends `off` to every
  antenna once;
- **Unit** is the vehicle to follow. *ACTIVE* is the one selected in the fleet;
- **ATS units** lists the ground modems, each with its mode: AUTO (follows the vehicle,
  switches to manual while this ground modem is the selected unit), TRACK or MANUAL, and its
  RSSI window;
- **Overlay**, **Show beam** draws on the map where the antenna looks.

## Set it up to work

1. **Rotator.** Connect the motors of the rotator to the outputs of the ground modem node.
2. **Encoder.** With `hdg` = `enc` the rotator angles must come to the node as
   `sns.com.yaw` and `sns.com.pitch` (radians). The firmware has no driver of its own
   for an encoder: they are written by the [protocol](../fw/protocols.md) or the
   [script](../fw/script.md) that reads the rotator.
   With `hdg` = `gps` the node needs a dual-antenna RTK receiver that gives `sns.rtk.yaw`.
3. **GPS.** The node needs a GPS fix of its own: without it the antenna does not know where it
   stands and points wrong.
4. **Controls.** In the [controls mixer](../fw/controls.md) of the node bind `ctr.ats.yaw`
   and `ctr.ats.pitch` to the channels of the motors. Use `mult` with a negative value if a
   motor turns the wrong way, `ch_min` and `ch_max` for the limits of the drive.
5. **Parameters.** Set `ats.mode` = `on`, `type` = `ground`, `hdg` to your heading source.
   Leave `yaw.tc` and `pitch.tc` at 1 to begin with.
6. **Heading bias.** Point the antenna at a known landmark, compare the heading of the station
   on the map with the true bearing and set `hbias` to the difference.
7. **Check by hand.** In Ground Control turn on **Tools**, **ATS**, **Enable**, set the mode of
   this ground modem to MANUAL and turn the antenna with the RC sticks: both axes must turn the
   right way.
8. **Track.** Set the mode to AUTO or TRACK, choose the vehicle in **Unit**. The antenna turns
   to the vehicle. If it overshoots and swings, raise `tc`; if it lags, lower it.

## Switch it off

| Goal | What to do |
| --- | --- |
| Stop following for now | Turn off **Enable** in the ATS plugin: every antenna gets `off` and stops |
| Hold one antenna | Set its mode in **ATS units** to MANUAL and release the sticks |
| Remove ATS from the node | Set `ats.mode` = `off` on the node. Stop the antenna with **Enable** first: after `off` the module publishes nothing, the last control values are not reset by it |
| Ground modem without a rotator | Keep `ats.mode` = `off` (the default when nothing is set) and leave the plugin off |

## When it does not turn

| Symptom | Reason |
| --- | --- |
| Nothing moves | `ats.mode` is `off` on the node, **Enable** is off in Ground Control, or `ctr.ats` is not bound in the controls mixer |
| Moves in manual, not in AUTO | The ground modem is the selected unit: in AUTO it is manual then. Select the vehicle, or use TRACK |
| Mode does not change | With AUTO and no vehicle to follow nothing is sent: the antenna keeps its last mode |
| Points to a wrong place | No GPS fix on the node, or a wrong `hbias` |
| Stops while tracking | `hdg` = `gps` and no RTK heading for more than 3 s: both controls go to 0 until it returns |
| Turns the wrong way | Sign of `mult` in the controls mixer, or the encoder counts the other way |
| Does not follow the vehicle above the station | Closer than about 3 m the target is not updated |
| Swings around the target | `tc` too small for the rotator: raise it |

## Mandala

The paths are written as Ground Control shows them. The firmware code names the same fields
with one more level: `cmd.nav.ats.mode`, `est.env.ats.yaw`.

The ATS fields belong to the ground modem, not to the vehicle: they have values in the Mandala of
the ground modem unit. The telemetry of a vehicle, and so its replay, does not carry them. The
`ats` parameters are in the ground modem node only, and only in firmware built with the module.

| Path | Meaning |
| --- | --- |
| `cmd.ats.mode` | Mode from Ground Control |
| `cmd.ats.yaw`, `pitch` | Target bearing and elevation, rad |
| `cmd.ats.roll`, `p`, `q`, `r` | In the dictionary, not used by the module |
| `est.ats.yaw`, `pitch`, `roll` | Where the antenna looks, rad |
| `est.ats.lat`, `lon`, `hmsl` | Antenna position from the node GPS |
| `ctr.ats.yaw`, `pitch` | Controls to the rotator, −1…+1 |
| `sns.com.yaw`, `pitch`, `roll` | Rotator encoder, rad |
| `sns.rtk.yaw` | RTK heading, with `hdg` = `gps` |

Source code: `src/modules/ats` in the firmware, [`src/Plugins/Tools/Ats`](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/Tools/Ats)
in Ground Control.
