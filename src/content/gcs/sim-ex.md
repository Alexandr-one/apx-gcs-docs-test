# Simulation scenarios

This page is for those who connect their own program or device to the simulation. It shows which
programs take part in it and what data they send to each other.

If you only want to fly, you do not need it:

| Page | What it is about |
| --- | --- |
| [Simulation](sim.md) | The first flight step by step |
| [Simulator](plugins/simulator.md) | The menu of the plugin, its settings, X-Plane and apx-fdm |
| Simulation scenarios, this page | How the parts are connected, and how to add your own |

## Parts of the simulation

| Part | What it does |
| --- | --- |
| Ground control | Starts the other parts, shows the flight and sends commands |
| Autopilot | The [autopilot program](../ap/sim.md) on the computer, `sim-linux` or `sim-darwin`. It comes with the [firmware](https://github.com/uavos/apx-ap/releases/latest) |
| Simulator | [X-Plane or apx-fdm](plugins/simulator.md#two-simulators), it plays the aircraft. Both use the same data |

They talk over the network, UDP, so they can also run on different computers:

| Data | From | To | Port |
| --- | --- | --- | --- |
| Sensors | Simulator | Autopilot | 9233 |
| Controls | Autopilot | Simulator | 9231 |
| Commands | Ground control | Autopilot | 9225 |
| Telemetry | Autopilot | Ground control | 9223 |

The telemetry and the commands are the same as over the radio with a real vehicle. The data is
binary, the formats are open: [telemetry](https://github.com/uavos/apx-lib/tree/main/xbus/telemetry),
[packets](https://github.com/uavos/apx-lib/tree/main/xbus/serial),
[sensors and controls](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/System/Simulator/xplane).

## 1. Usual simulation

Everything runs on one computer, nothing else is needed. This is what starts when you press
**Start** in the [Simulator](plugins/simulator.md) menu.

```mermaid
flowchart TB
    subgraph pc["Computer"]
        direction TB
        sim["Simulator: X-Plane or apx-fdm"]
        ap["Autopilot"]
        gcs["Ground control"]
    end

    sim-- sensors -->ap
    ap-- controls -->sim

    ap-- telemetry -->gcs
    gcs-- commands -->ap
```

## 2. Changed sensor data

Here the data of the sensors is changed on the way to the autopilot, for example to see what it
does when the GPS is wrong. The simplest changes are built into the ground control: **Simulator**,
**Jamming**.

| Setting | What it does |
| --- | --- |
| Enable Jamming | The sensors go through the ground control first |
| Autopilot port | Where the changed data is sent. The autopilot must listen on this port |
| GPS Spoofing | Shifts the position and the altitude, or makes the speed swing |
| Enable External JSON mods | Sends the data to your own program and takes the answer |

```mermaid
flowchart TB
    subgraph pc["Computer"]
        direction TB
        sim["Simulator: X-Plane or apx-fdm"]
        gcs["Ground control, Jamming"]
        usr["Your program"]
        ap["Autopilot"]
    end

    sim-- sensors -->gcs
    gcs-- JSON -->usr
    usr-- changed JSON -->gcs
    gcs-- changed sensors -->ap
    ap-- controls -->sim
```

Your program gets the data as JSON text on the port 9237, changes what it needs and sends **all** the
fields back to the port 9239, as in this example:

```json
{
  "att_deg": [0, 2.5, 180], "gyro_deg": [0, 0, 0],
  "acc_ned": [0, 0, -9.81],
  "lat_deg": 47.46, "lon_deg": -122.31, "hmsl": 132, "agl": 1,
  "vel_ned": [0, 0, 0], "airspeed": 0, "slip": 0, "rpm": 900,
  "baro_mbar": 997, "air_temp": 14, "room_temp": 34
}
```

If the program does not answer for 2 seconds, the autopilot gets the data without it. The ports and
the time are changed in the same menu.

## 3. A real sensor

A real device is connected to the computer with a USB or serial cable, and the simulated autopilot
works with it as if it were on board. For example, a vision navigation system looks at the picture of
X-Plane on the screen and tells the autopilot where the aircraft is. This scenario needs X-Plane,
since apx-fdm has no picture.

1. Connect the sensor to the computer.
2. In the ground control open **Tools**, **VCP forwarding**, choose the serial port and the number of
   the [virtual port](../fw/ports_vcp.md) of the autopilot, turn on **Enable**.
3. Load a [script](../fw/script.md) into the autopilot. It reads the data of the sensor from the
   virtual port and gives it to the autopilot. It can also send data back to the sensor, for example
   the attitude of the aircraft.

```mermaid
flowchart TB
    cam["Sensor: vision navigation"]

    subgraph pc["Computer"]
        direction TB
        sim["X-Plane"]
        gcs["Ground control, VCP forwarding"]
        subgraph ap["Autopilot"]
            vcp["Virtual port"]
            vm["Script"]
        end
    end

    cam <== USB or serial ==> gcs
    gcs <-- datalink --> vcp
    vcp <--> vm
    sim -- sensors --> ap
    ap -- controls --> sim
```

The script works here in the same way as on board, so you can write and check it without the real
autopilot.

## Your own scenario

You can replace any part with your own program, if it uses the same ports and data. The formats are
in the open repositories [apx-lib](https://github.com/uavos/apx-lib) and
[apx-gcs](https://github.com/uavos/apx-gcs). An example of a small simulator that does this is
[apx-fdm](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/System/Simulator/apx-fdm), its protocol is described there.
