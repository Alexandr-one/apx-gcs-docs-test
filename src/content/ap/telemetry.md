---
description: The telemetry module streams the Mandala values of a vehicle to Ground Control. Stream modes, rate, what goes into the stream and how to add values.
---

# Telemetry: the data stream

The telemetry module sends the values of the vehicle to Ground Control. Only the vehicle selected in
Ground Control sends the full stream; the others send a short position packet, so many vehicles fit
on one radio channel.

![Full stream and XPDR](assets/diagrams/telemetry.svg)

## Stream modes

| `telemetry.mode` | What the vehicle sends |
| --- | --- |
| `off` | Nothing |
| `auto` | Full stream while Ground Control asks for it; XPDR once a second when it has not asked for 5 s |
| `always` | Full stream, with or without Ground Control |

XPDR carries the position, altitude, speed, bearing, vertical speed and the flight procedure: enough
to show the vehicle on the map.

## What goes into the stream

![What the stream carries](assets/diagrams/telemetry-data.svg)

| Parameter | Adds |
| --- | --- |
| `data.mode` | The dataset: `minimal`, `normal` (enough for normal operation), `default` (all, for test flights) or `none` |
| `data.usr` … `data.swarm` | Groups: user values, script values, camera, ATS, HAPS, geofences, swarm, sensor redundancy |
| `data.aux` | Up to 24 single Mandala values of your choice |
| `data.sync` | Values that change on board and are not in the stream are added to it by themselves |

A value missing in Ground Control is not in the stream: add its group or put it into `data.aux`.

## Other parameters

| Parameter | Meaning |
| --- | --- |
| `rate` | Packets per second: 1, 5, 10 (default), 20 or 50 Hz |
| `broadcast` | Send the stream to every interface of the node, not only to the one Ground Control asks through. For a second modem on a [VCP](../fw/vcp.md) |

The node status shows the fields in use: `slots: 85/240`.

Source code: `src/modules/telemetry` in the firmware.
