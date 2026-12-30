---
description: Step 5 of the integration. The onboard and the ground modem, the identity of the vehicle, the telemetry stream and what the vehicle does when the link is lost.
---

# Radio link

Until now the vehicle was on a cable. In this step it goes on the radio: a
[COM](../ap/com.md) node on board, the same node on the ground at the Ground Control computer.

## The two modems

| Node | Connected | `ident.mode` | `ident.vtype` |
| --- | --- | --- | --- |
| COM on board | To the bus of the vehicle | `RADIO` | `UAV` |
| COM on the ground | To the computer by USB, powered from it | `USB` | `GCS` |

The node at the end of the link gives the vehicle its name: set `ident.callsign` of the onboard
COM, it is the name in the fleet list. Several vehicles can share one radio channel: Ground
Control gives each of them a short address by itself. See [Identity](../ap/identity.md).

A node that was the identity of the vehicle on the cable (`ident.mode` = `USB` on NAV or IFC)
still answers on its cable. On NAV and IFC `LOCAL` means no link.

## Connect on the ground

Connect the ground modem to the computer and add its port in Ground Control: **DL**,
**Local ports**, **Add new port**, type SERIAL. The baud rate must be the same as in the modem.
All of it is on the [Datalink](../gcs/datalink.md) page. The vehicle appears in the fleet list
with its callsign.

A ground station with a tracking antenna runs the [ATS](../ap/ats.md) module on the ground COM.

## Telemetry

The [telemetry](../ap/telemetry.md) module sets what the vehicle sends down. The defaults work;
look at three parameters:

| Parameter | Choose |
| --- | --- |
| `telemetry.mode` | `auto`: the full stream for the selected vehicle, a short position packet once a second for the others |
| `telemetry.data.mode` | `default` (everything) for the test flights, `normal` for the usual work |
| `telemetry.rate` | Packets per second, 10 by default |

A value that Ground Control does not show is not in the stream: add its group or put it into
`telemetry.data.aux`.

## When the link is lost

Decide now what the vehicle does without the link, see [Safety](../ap/safety.md):

| Parameter | Set |
| --- | --- |
| `shiva.safety.datalink.timeout` | The time without the link, s; 0 switches it off |
| `shiva.safety.datalink.action` | `report` only warns, `landing` starts the landing |
| `shiva.safety.datalink.alt` | The lowest altitude before that landing, m |

The landing is not started on the ground, in TAXI and TAKEOFF, and while the RC is in the manual
mode. The timer starts only after the first packet from the ground since the power-on.

## Check the step

- Take the cable off: the vehicle stays in the fleet list over the radio.
- The node status of the onboard COM shows the interface, the address and the callsign.
- Switch the ground modem off for longer than the timeout: the console shows *uplink timeout*,
  then *uplink restored* when it is back.

Next: [Describe the vehicle](airframe.md).
