---
group: Tools
---

# Datalink Inspector

The inspector shows everything that goes between the ground control and the vehicle, packet by
packet. Use it when something does not arrive: a command, a setting, a value.

Press **Tools**, the dot grid button at the top right, and choose **Datalink Inspector**. New lines appear by themselves:

![Datalink Inspector](../assets/plugins/inspector.webp)

| Line | What it means |
| --- | --- |
| Begins with `>` | Sent to the vehicle |
| Begins with `<` | Received from the vehicle |

The number after the sign is the size of the packet. After it go the kind of the packet, yellow, and
the name of the vehicle, green.

At the right there is a list of the kinds of packets with counters. Click a kind to hide it, click
again to show it. Hide the ones that come all the time, and the rare ones are easy to see.

The list begins from zero every time you open the inspector. The last lines are also written to the
file `Protocol-papx.txt` in `Documents/UAVOS/Logs`.

## If the list is empty

The inspector shows only live data. When you play back a recorded flight, there are no packets and
the list stays empty. Connect a vehicle, see [Datalink](../datalink.md), or start the
[Simulator](simulator.md).
