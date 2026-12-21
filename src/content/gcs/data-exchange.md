# What is data exchange

Ground Control and the autopilot can work together with other programs and devices. For example, your
own program can read the altitude of the vehicle, or a camera computer on board can ask the
autopilot to turn. This section is about such connections.

You do not need it to fly. It is for those who connect their own equipment or write their own
software.

![Your device, the autopilot, Ground Control and your program](assets/diagrams/data-exchange.svg)

## What you can connect

| I want to | Read |
| --- | --- |
| Read values of the vehicle from my program or a browser, send commands | [HTTP server](httpservice.md) |
| See the vehicle on several computers | [Datalink connection](datalink.md#several-ground-stations) |
| Use the own program of a device that is on board | [VCP forwarding](plugins/vcpforwarding.md) |
| Connect a navigation computer or a camera with target tracking | [Alternative navigation](altnav.md) |
| Agree on a simple text format with a payload | [NMEA format for payloads](nmea.md) |
| Teach the autopilot to talk to my device | [Onboard scripts](scriptcompiler.md) |
| Give a flight record to somebody | [Telemetry](plugins/telemetrychart.md) |

If the program itself must be changed, see [Development](development.md).
