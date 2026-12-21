# Datalink connection

Datalink is the connection between the program and the vehicle. Everything goes through it:
the telemetry comes down from the vehicle, and the commands and the mission go up to it. The
link can be a radio modem on a USB port, a network, Bluetooth, or another ground station.

The state of the link is always visible at the top left of the main window, and a click there
opens the settings. To look inside the packets, use the
[Datalink Inspector](plugins/datalinkinspector.md).

## Is there a connection

![The link fields at the top left](assets/datalink/status.webp)

| Field | What it shows |
| --- | --- |
| RSS | The signal strength: the upper bar on board, the lower bar on the ground. Red is below 30%, yellow is below 70% |
| DL | Packets received, errors and packets sent |
| RS | Other ground stations in the network: connected / found |
| LOS | The straight distance from home to the vehicle |

![The three numbers of the DL field](assets/datalink/dl.webp)

Look at the left number of **DL**. If it is changing, data comes from the vehicle. If it
stands still, there is no data. After 7 seconds without data the program plays a sound, and the
EFIS shows DISCONNECTED.

The numbers show only the last digits, so they run in a circle. Hold **DL** pressed to reset the
errors. The field is gray-blue while nothing is connected, and orange in the read only mode.

## The menu

Click **DL** to open the menu.

![The Datalink menu](assets/datalink/menu.webp)

| Item | What it does |
| --- | --- |
| Read only | This program receives data but sends nothing to the vehicle |
| Send heartbeat | Tells the vehicle that the ground station is on the line. On by default |
| Nodes from GCS | Takes the settings of the vehicle's devices from other ground stations |
| Statistics | How much data is sent and received |
| Protocols | The language of the exchange, `papx` for APX vehicles |
| Server | Lets other computers connect to this program |
| Remote servers | Connects this program to another ground station |
| Local ports | Modems, radios and permanent network connections |

The numbers next to **Local ports** are connected / enabled / all ports.

## Connecting a modem

1. Click **DL**, then **Local ports**, **Add new port**.
2. In **Type** choose the link, for a USB modem it is SERIAL.
3. In **URL** choose the port. With `auto` the program looks for it by itself.
4. Turn on **Persistent** to connect again after a restart.
5. Press **Save**.

![Adding a port](assets/datalink/port.webp)

| Type | What to enter in URL |
| --- | --- |
| SERIAL | The name of the port, such as `ttyUSB0`, or `auto` |
| BLE | The name of the Bluetooth device, or `auto` |
| HTTP | The address of another ground station |
| UDP, TCP | The network address of the modem or the simulator |

**Baud rate** must be the same as in the modem, 460800 by default. Leave **Codec** and
**Data routing** as they are.

## Several ground stations

One computer is connected to the modem, and the others see the vehicle through it. On the
other computers click **RS**, or **DL** and **Remote servers**. Ground stations of the same
network are found by themselves: turn on the one you need. If it is not in the list, press
**Connect to host** and enter its address.

On the computer with the modem, the **Server** page says what the others may do.

![The Server page](assets/datalink/server.webp)

| Switch | What it allows |
| --- | --- |
| HTTP server | Connections from other ground stations, port 9280 |
| UDP datalink | Connections over UDP, port 9223 |
| Controls from clients | The others can send commands to the vehicle |
| Service requests from clients | The others can read and change the settings of its devices |

> [!WARNING]
> All four switches are on by default. If the others must only watch, turn off the last two.

## Statistics

![The Statistics page](assets/datalink/statistics.webp)

**Uplink** is what goes to the vehicle, **Downlink** is what comes from it. Without a
connection Downlink stays at 0, as in the picture.
