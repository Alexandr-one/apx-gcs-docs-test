---
description: Protocols connect devices on a VCP port to the autopilot. Servos, turbojet engines, RC receivers, MAVLink sensors. How to set one up.
---

# Protocols: devices on a port

A protocol talks to a device in its own language over a [VCP](vcp.md) port and turns its messages
into Mandala values and back.

![A device, its port and its protocol](assets/diagrams/protocols.svg)

## Set up a protocol

1. Set the port of the device: `vcp.<port>.mode` = `NODE` or `LAN`, an `id`, the baud rate.
2. In `protocols.<name>` set the same `id` and `mode`: `NODE` when the port is on this node, `LAN`
   when it is on another node.
3. Turn on `protocols.mode`.

## Protocols

| Protocol | Device | What it does |
| --- | --- | --- |
| `volz` | Volz servos | Drives up to `cnt` servos from the output channels (`ctr.ch`), reads their position and temperature |
| `sbus.sbusctr` | SBUS servos | Sends the output channels as SBUS, every `interval` |
| `sbus.sbusrc` | SBUS RC receiver | 16 channels into Mandala values (`bind`); `chrc` is the channel that switches to RC mode |
| `canas` | CANaerospace servos | Sends the output channels as CAN messages (`MsgID`, `OutCH`) |
| `jetcat` | JetCat turbojet | Throttle, start and power to the engine; rpm, EGT, voltage back |
| `swiwin` | Swiwin turbojet | Throttle and power to the engine; its data into `tlm` values |
| `mavlink.mavgps` | MAVLink GPS | A GPS source, with priority `pri` |
| `mavlink.mavev` | MAVLink vision navigation | Velocity and position from a vision system |
| `mavlink.mavrc` | MAVLink commands | Commanded position and velocity from the device; `hpos`, `vpos`, `vel` turn each one on |

The output channels are the channels of the [controls mixer](controls.md).

Source code: `src/modules/protocols` in the firmware.
