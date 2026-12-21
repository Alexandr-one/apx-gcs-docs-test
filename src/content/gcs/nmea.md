# NMEA format for payloads

This page describes a simple text format for the exchange between the autopilot, a payload on board
and a payload computer on the ground. NMEA is the format GPS receivers use: one line of text is one
message, so it is easy to read and to write in any language.

> [!NOTE]
> It is a description of the format, not a setting: there is no NMEA switch in Ground Control 11.2.33.
> On board a [script](scriptcompiler.md) reads and writes the lines, on the ground a
> [plugin](plugins.md) made for your project. [Ask us](../contacts.md) before you start.

## What a message looks like

![The parts of a message](assets/diagrams/nmea.svg)

| Part | In the example | What it is |
| --- | --- | --- |
| Start | `$` | Every message begins with it |
| Sender | `AP` | Who sends the message |
| Type | `D2` | What is inside |
| Fields | `1.2,3.4,0.1,0.4` | The data, with commas between them. An empty field means there is no data |
| Checksum | `*66` | A code to find errors, two characters after `*`. It can be left out |
| End | not visible | CR and LF, or only LF |

A message is not longer than 400 characters.

| Sender | Who it is |
| --- | --- |
| `AP` | Autopilot |
| `GC` | Ground Control |
| `PL` | Payload |
| `AX` | Payload computer on the ground |

## Two types of data

| Type | What is inside |
| --- | --- |
| `D` and a number | Values: altitude, speed, angles. The number says which set of values it is, you agree on the sets beforehand |
| `S` and a number | Bytes for a device, written as hexadecimal digits. The number is the port of the autopilot, [VCP](../fw/vcp.md) |

## Examples

| Message | What it means |
| --- | --- |
| `$GCD1,55.75,37.61,120.5` | Ground Control sends the values of set 1 to the payload computer |
| `$APD2,1.2,3.4,0.1,0.4` | The autopilot sends the values of set 2 to the payload |
| `$PLS54,0A0BF3040506070809` | The payload sends 9 bytes to the ground through port 54 |
| `$APS54,01020304050607` | The autopilot gives the payload 7 bytes that came from the ground through port 54 |

On the ground the bytes of a port come out of a serial or a network port of the computer. It is set
up in [VCP forwarding](plugins/vcpforwarding.md).
