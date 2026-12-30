---
description: Step 1 of the integration. Which nodes of the APX Autopilot a vehicle needs, what can be doubled, where the units go.
---

# Plan the system

The autopilot is a set of units, the [nodes](../ap/nodes.md), on one CAN bus. The first step is to
decide which of them the vehicle needs and where they go.

## Choose the nodes

| You need | Node | Notes |
| --- | --- | --- |
| Flight control | [NAV](../ap/nav.md) | The navigation computer: IMU, [INS](../ap/ins.md) and [Shiva](../ap/shiva.md). Every vehicle has one |
| Position | [GPS](../ap/gps.md) | GNSS receiver and compass |
| Airspeed | [CAS](../ap/cas.md) | Pitot sensor with a heater; for an airplane |
| Link to the ground | [COM](../ap/com.md) | One on board, the same node on the ground |
| Servos, inputs, serial devices | [IFC](../ap/ifc.md) | Optional, there may be several |
| Servo drives | [Servo](../ap/servo.md) | Drives with their own regulators on the bus |
| Work at the desk | [Ghanta](../ap/ghanta.md) | USB to CAN for a computer |

The boards of every node, with their processors, sensors and ports, are on the
[Boards](../ap/boards.md) page. Some boards do two jobs: a COM DLF1 or DLH1 has its own IMU and
runs INS and Shiva, so it can fly the vehicle.

## Decide what is doubled

All nodes see all values on the bus, and a module takes its data from any node. So a second unit
of the same kind is a reserve without extra wiring logic:

- two GPS nodes on the two sides of the vehicle;
- two IFC nodes for the servos;
- a second COM with its own radio.

When two nodes give the same value, the receiver chooses by the priority you set in step 3,
see [Sensors](sensors.md#two-sources-of-one-value).

## Place the units

The nodes are small and are joined only by the bus, so each one goes where it works best. The
usual practice:

- **NAV** rigidly on the airframe, away from the vibration of the engine. Its orientation is set
  in the parameters, so it does not have to look forward, see [Sensors](sensors.md).
- **GPS** with a clear view of the sky. The compass is in the GPS node: keep it away from the
  power wires and the motors.
- **CAS** next to the pitot tube.
- **COM** next to its antenna.
- **IFC** next to the servos and the devices it serves.

The footprint drawings of the units are on the pages of the nodes.

Write down where each sensor is from the center of mass of the vehicle, in metres: step 3 needs
these numbers.

## Name the nodes

Every node has a name and a serial number. Two nodes of one kind are told apart by their names,
so decide the names in advance, for example for the left and the right GPS.

Next: [Connect Ground Control](connect.md).
