---
description: VCP turns a serial or CAN port of a node into a data port with an id, or into a link of the APX network. Port modes and serial settings.
---

# VCP: serial and CAN ports

VCP (*virtual comm port*) is a port of a node (RS232, RS485, RS422, UART or CAN) that other parts of
the system reach by its `id`: a [protocol](protocols.md), a [script](script.md), or Ground Control
through the [VCP forwarding](../gcs/plugins/vcpforwarding.md) plugin.

![A device on a VCP port](assets/diagrams/vcp.svg)

## Port modes

Group `vcp` of the node, one entry per port.

| `mode` | The port is |
| --- | --- |
| `off` | Powered off |
| `NODE` | A data port, its data stays in this node |
| `LAN` | A data port, its data goes to all nodes of the vehicle |
| `BUS` | A link of the APX network: passes all packets, like the CAN bus |
| `NMT` | A link that passes only the service packets (parameters, firmware) |
| `TELEMETRY` | A link that sends only telemetry, for a second modem |
| `IDENT` | The link of the [identity](identity.md) module, for a modem on this port |

In `NODE` and `LAN` the `id` is the address of the port. `name` is a note.

## Serial settings

| Parameter | Values |
| --- | --- |
| `baud` | Baud rate |
| `parity` | `off`, `odd`, `even` |
| `bits` | Stop bits: `SB1`, `SB2` |
| `line` | `RXTX`, `RX` only, `TX` only |
| `codec` | `COBS`: data is sent and received as COBS-framed packets |

A CAN port has `baud`: 1 Mb, 500 Kb or 250 Kb.

The node status shows each port: `LAN #3 GPS2`, or `PHY ERROR` when the port did not open.

Source code: `src/modules/vcp` in the firmware.
