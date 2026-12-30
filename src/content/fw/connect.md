---
description: Step 2 of the integration. Install Ground Control, connect to a node by USB, find the vehicle in the fleet list, update the firmware and open the parameters.
---

# Connect Ground Control

All the settings of the autopilot are made from Ground Control. In this step the program is
connected to the nodes at the desk and their firmware is updated.

## Install the program

[Install Ground Control](../gcs/install.md) on a Linux or macOS computer. On Linux give the user
the access to the serial ports, as the installation page tells.

## Connect a node

1. Connect a node of the vehicle to the computer by USB. It can be the NAV, an IFC or the COM.
2. In Ground Control click **DL**, then **Local ports**, **Add new port**. Choose the type SERIAL
   and the port, or leave `auto`. The details are on the [Datalink](../gcs/datalink.md) page.
3. The vehicle appears in the fleet list.

The node on the cable has to speak for the vehicle: its group `ident` sets the interface of the
link. For a NAV or an IFC on a USB cable `ident.mode` is `USB` and `ident.vtype` is `UAV`, see
[Identity](../ap/identity.md).

| You see | Reason |
| --- | --- |
| The vehicle is not in the fleet list | `ident.mode` is not the interface the cable is on |
| `squawk conflict` in the console | Two units got the same address; the node asks for a new one by itself |

## Update the firmware

Open the [Firmware loader](../gcs/plugins/firmwareloader.md). Ground Control downloads the latest
firmware release by itself and writes it to every node over the same connection. Do it before
the settings, so that all nodes run the same version.

## Open the parameters

The [Parameters](../gcs/plugins/parameters.md) window shows every node of the vehicle as a tree
of its parameters. **Search** reads the nodes from the vehicle, **Upload** sends the changed
values to it: nothing changes on board before the upload. A node marked `NO CONFIG` has no
configuration yet and must be set up. Every configuration read or written is stored and can be
loaded again. Every module of a node has its own group: `imu`, `ins`, `shiva`,
`controls`, `telemetry`, `ident`. The pages of the [Autopilot](../ap/index.md) section tell what
the parameters of each module do.

Two more tools are used through the whole work:

- the [Terminal](../gcs/plugins/terminal.md) shows the messages of the nodes and takes the
  [shell commands](../ap/shell.md): `sh cpu` shows the load of every node, `sh nav err` the
  errors of NAV since the power-on;
- the [Mandala tree](../gcs/plugins/mandalatree.md) shows every value of the vehicle, see
  [Mandala](../ap/mandala.md).

## Check the set

- Every node of your list is in the parameters, with the name you gave it.
- All nodes have the same, latest, firmware version.
- `sh nav err` shows no errors.

Next: [Sensors](sensors.md).
