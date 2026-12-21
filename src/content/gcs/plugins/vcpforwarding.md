---
group: Tools
---

# VCP forwarding

A device on board, for example a payload, often has its own program for the computer. This plugin
connects them through the radio link of the vehicle, as if the device was plugged into your
computer. VCP means *virtual communication port*, it is a port of the autopilot the device uses.

![How a port is forwarded](../assets/diagrams/vcp.svg)

Press **Tools**, the dot grid button at the top right, and choose **VCP forwarding**. There are two ways to connect, **Serial** and **UDP**:

![Serial forwarding](../assets/plugins/vcp.webp)

| Setting | Serial | UDP |
| --- | --- | --- |
| VCP | Number of the port of the autopilot | The same |
| Port of the computer | **Serial port**, chosen from the list | **RX UDP port**, 9335 by default |
| Speed or address | **Baudrate**, 115200 by default | **Destination**, `127.0.0.1:9333` by default. This is your own computer |

Set the port and turn on **Enable**. The numbers of the ports of the autopilot are in the
[Unit Parameters](parameters.md) window.

To look at the data yourself, without another program, open the
[Serial Port Console](serialportconsole.md).
