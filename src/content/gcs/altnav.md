# Alternative navigation

GPS can be lost or jammed. Then the vehicle needs another way to know where it is: a camera that
compares the ground with a map, a radio beacon, a computer with its own algorithms. Such a device can
be connected to the APX autopilot. It can also ask the autopilot to fly somewhere, for example after
a target.

## Who does what

The device only advises. The autopilot flies the vehicle, and it checks every request against the
safety rules.

| The device | The autopilot |
| --- | --- |
| Finds the position or the target | Keeps the vehicle stable |
| Sends the position to the autopilot | Decides whether to use it |
| Asks for a maneuver | Does the maneuver, if the limits and the operator allow it |
| Tells about its state | Passes this to the ground |

This way you can develop the navigation without touching the part that keeps the vehicle in the air.

## What the device can ask for

| Request | Example |
| --- | --- |
| Hold a direction | Fly to the north |
| Fly along a line | Through this point, at this angle |
| Fly around a point | A circle of 500 m |
| Hold a speed | 30 m/s, within the limits |
| Hold a bank angle | 20 degrees to the left |

These are examples: the list of the requests is written in the script on board, so you make your own.
Direct control of the rudders is possible, but it can make the flight unstable. Do not begin with it.

## How it is connected

![How a navigation device is connected](assets/diagrams/altnav.svg)

1. The device is connected to a serial port of the autopilot, UART or RS232.
2. An [onboard script](scriptcompiler.md) reads its messages, gives the data to the autopilot and
   answers the device. The language of the device is described in this script.
3. If the ground must see the data, the script sends it through the same radio link, and a
   [plugin](plugins.md) of Ground Control shows it.
4. A device with a lot of data, such as video, can have its own radio link to the payload operator.

## Where to start

1. Set up the port in the settings of the autopilot: [Comm ports](../fw/vcp.md).
2. Check that the data comes with the [Serial Port Console](plugins/serialportconsole.md).
3. Write the script. The example `SerialTest.cpp` shows the work with a port.
4. Test it in the [simulation](sim.md): turn on **Jamming** there to spoil the GPS.
