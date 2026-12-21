# Simulation

You can fly without a vehicle: the autopilot runs on your computer and a simulator plays the
aircraft. It is called *software in the loop*, SIL. Use it to learn the program, to check a mission
or to try new settings safely.

There are two simulators, [X-Plane and apx-fdm](plugins/simulator.md#two-simulators). This page is
about X-Plane 12, with 3D graphics. For apx-fdm nothing has to be installed, see
[Without X-Plane](#without-x-plane).

## What to install

1. [APX Ground Control](install.md). Start it once with the internet on: it downloads the autopilot
   for the simulation.
2. [X-Plane 12](https://www.x-plane.com) with its own installer. Start it once, set low graphics
   settings and close it.
3. The aircraft: download
   [apx-sim-xpl](https://github.com/uavos/apx-sim-xpl/archive/refs/heads/main.zip) and copy the
   folders from `models` into the `Aircraft` folder of X-Plane.

On Linux this is, for example:

```sh
git clone https://github.com/uavos/apx-sim-xpl.git
cp -r apx-sim-xpl/models/* "$HOME/X-Plane 12/Aircraft/"
```

## Aircraft models and configurations

Every aircraft needs two things from the official repository
[uavos/apx-sim-xpl](https://github.com/uavos/apx-sim-xpl): a model for X-Plane and a configuration
for the autopilot. They must be of the same aircraft.

| Aircraft | Model | Configuration |
| --- | --- | --- |
| Fixed wing, 1300 kg | [S1C](https://github.com/uavos/apx-sim-xpl/tree/main/models/S1C) | [SIM-S1C.unit](https://github.com/uavos/apx-sim-xpl/blob/main/conf/SIM-S1C.unit) |
| Fixed wing | [S1B](https://github.com/uavos/apx-sim-xpl/tree/main/models/S1B) | [SIM-S1B.vehicle](https://github.com/uavos/apx-sim-xpl/blob/main/conf/SIM-S1B.vehicle), the old format |
| Fixed wing, 10 kg, catapult | [FW10](https://github.com/uavos/apx-sim-xpl/tree/main/models/FW10) | [SIM-FW10.unit](https://github.com/uavos/apx-sim-xpl/blob/main/conf/SIM-FW10.unit) |
| Helicopter, 23 kg | [LR70](https://github.com/uavos/apx-sim-xpl/tree/main/models/LR70) | [SIM-LR70.unit](https://github.com/uavos/apx-sim-xpl/blob/main/conf/SIM-LR70.unit) |

Begin with S1C: it takes off from a runway and has a configuration in the current format.

## Start the simulation

1. In the ground control press **Tools**, the dot grid button at the top right, and choose
   **Simulator**.
2. In **Type** choose your X-Plane, turn on **Start XPlane** and press **Start**.
3. In X-Plane start a new flight: the aircraft S1C, the airport KSEA, the runway 16L.
4. In the ground control choose the vehicle **SIM**.
5. Open the menu of the vehicle, **Share**, **Import Unit configuration**, and choose
   `SIM-S1C.unit`. Then press the puzzle button and **Upload**. This is needed only the first time
   or for another aircraft.
6. Make a mission with this runway and upload it, see [Mission Planner](plugins/missionplanner.md).

When the vehicle is seen on the map at the runway and GPS is available, everything is ready.

The window of X-Plane is small and has no sound. To see it in full size, clear **Command** in the
settings of the simulator before the start.

## Fly

Press **TAKEOFF**, then **NEXT** to go to the next stage. The aircraft takes off, flies the
waypoints and lands by itself.

![A simulated flight](assets/sim/flight.webp)

Press **Stop** in the menu of the simulator when you have finished.

## Without X-Plane

The version after 11.2.33 has its own simulator, **apx-fdm**. Make a mission with a runway for the
*LOCAL* vehicle, choose apx-fdm in **Type** and the aircraft in **Model**, press **Start**. The
configurations are the same as in the table above, and the flight is seen on the map. More about it
is on the [Simulator](plugins/simulator.md#apx-fdm) page.

> [!NOTE]
> How the programs exchange data, and how to connect your own program or sensor, is on the
> [Simulation scenarios](sim-ex.md) page.

## Telemetry sample replay

There is default telemetry record exist in the database and it could be replayed in the freshly installed GCS. To do this, follow these steps:

- Launch the GCS application;
- Select `REPLAY` vehicle;
- Go to vehicle menu, then open `Telemetry` entry;
  - Load telemetry record in `Records` entry;
  - Open `Player` sub-menu and press `Play` button. The GCS should replay the recorded telemetry;
- Open window `Windows/Telemetry` (app menu) for telemetry data chart;

## Reset to defaults

To start everything from scratch, rename the `Documents/UAVOS` folder. Do not delete it: your settings,
missions and flight records are there.
