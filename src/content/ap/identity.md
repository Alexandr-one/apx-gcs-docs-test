---
description: The identity module makes a vehicle or a ground modem a unit for Ground Control. Callsign, type, squawk address, the link interface and VCP forwarding.
---

# Identity: the unit on the link

The node at the end of the link of a unit (a vehicle or a ground modem) to Ground Control, usually
the radio modem, gives the unit its name and address and wraps all its traffic.

![Units, squawks and packets](assets/diagrams/identity.svg)

- **UID** is the unique hardware ID of the identity node. It never changes.
- **Squawk** is a short address that Ground Control assigns to the UID. Packets carry it, so
  several units can share one radio channel.
- **Callsign** is the name in the fleet list.

Ground Control finds the units by asking with squawk 0. A unit without a squawk answers in
0.5–0.7 s with its UID, callsign and type, and Ground Control assigns it a squawk.

## Parameters

Group `ident` of the node.

| Parameter | Meaning |
| --- | --- |
| `mode` | The interface of the link: `RADIO`, `USB`, `RS232`, `RS422`, `UART`, `LOCAL`… The list depends on the node |
| `callsign` | Name of the unit. Letters are made capital, other signs become `-`. Empty: the node name, or `GCS` |
| `vtype` | `UAV` or `GCS`; Ground Control shows a `GCS` unit as a ground station |
| `vcp.enable`, `vcp.id` | Forward up to 4 [VCP](../fw/vcp.md) ports over the link |

## Which node and which mode

| Unit | Identity node | `mode` | `vtype` |
| --- | --- | --- | --- |
| Vehicle with a radio | COM onboard | `RADIO` | `UAV` |
| Vehicle on a cable to the computer | NAV or IFC | `USB` | `UAV` |
| Ground modem (for example with [ATS](ats.md)) | COM on the ground | `USB` | `GCS` |

Each node answers on its own interface: a NAV with `USB` on its cable, the COM with `RADIO` over
the radio. `LOCAL` on NAV and IFC: no link.

## What goes over the link

| Direction | What |
| --- | --- |
| To the unit | Packets with its squawk; others pass on to the other units |
| From the unit | Replies to Ground Control, telemetry, messages, VCP data |

Requests and the packets of other units are not wrapped again: a ground modem passes the
vehicles to Ground Control as they come.

## When something is wrong

| Symptom | Reason |
| --- | --- |
| Console: `squawk conflict` | Two units got the same squawk; the node resets it and asks for a new one |
| Unit is not in the fleet list | `mode` is not the interface the cable or radio is on |

The node status shows the interface, the squawk and the callsign: `radio @1A2B FALCON`.

Source code: `src/modules/identity` in the firmware.
