---
group: System
---

# Simulator

The plugin starts a flight without a real vehicle. The autopilot program runs on your computer, the
same one that works on board, and a simulator plays the aircraft and the air around it. In the
ground control everything looks and works as in a real flight.

This page is about the menu of the plugin and its settings. The first flight step by step is on the
[Simulation](../sim.md) page, and how to connect your own program or sensor is in the
[Simulation scenarios](../sim-ex.md).

## Two simulators

| | X-Plane | apx-fdm |
| --- | --- | --- |
| What it is | A [flight simulator](https://www.x-plane.com) with 3D graphics, a separate paid program | A small program inside the ground control, no graphics: you watch the flight on the map |
| Use it to | See the aircraft, the runway and the landing | Quickly check a mission or the settings, fly several vehicles at once |
| Vehicles at once | 1 on a computer | Up to 10 |
| Aircraft | [Models for X-Plane 12](https://github.com/uavos/apx-sim-xpl/tree/main/models) | [S1B, S1C, FW10, LR70](https://github.com/uavos/apx-gcs/tree/main/resources/fdm) or your own |
| Ground | The real terrain | Flat |

**apx-fdm** is a new simulator made by UAVOS, FDM means *flight dynamics model*. It calculates how
the aircraft moves: the wing, the engine, the wheels, the wind. It was created in October 2026 and
added to the ground control on December 14, 2026.

> [!NOTE]
> apx-fdm is not in the version 11.2.33. It comes with the next one. X-Plane works in both.

## Settings

Press **Tools**, the dot grid button at the top right, and choose **Simulator**. When the *LOCAL* or
the *SIM* vehicle is selected, there is also a button with a fan next to it.

![Settings of the simulator](../assets/plugins/simulator.webp)

| Setting | What it does |
| --- | --- |
| Start, Stop | Starts and stops the simulation |
| SIL instances | How many vehicles to run. More than one works with apx-fdm only |
| Type | X-Plane found on the computer, or apx-fdm |
| Model | The aircraft for apx-fdm |
| Start XPlane | Opens X-Plane together with the simulation |
| Command | The options X-Plane starts with. By default a small window without sound and joystick |
| Jamming | Spoils the GPS data on purpose, to see how the autopilot copes with it |
| Swarm | Connects several simulated vehicles into a swarm |

**SIL instances**, **Model** and **Swarm** came together with apx-fdm.

## X-Plane

The program finds X-Plane 12 by the file its installer leaves in the system, so install it in the
usual way, do not just copy the folder.

| | Linux | macOS |
| --- | --- | --- |
| Where the path to X-Plane is kept | `~/.x-plane/x-plane_install_12.txt` | `~/Library/Preferences/x-plane_install_12.txt` |
| What is started | `X-Plane-x86_64` | `X-Plane.app` |
| APX plugin for X-Plane | `ApxSIL_Linux_x86_64.xpl` | `ApxSIL_Darwin_universal.xpl` |

If X-Plane is not in the **Type** list, open this file and check that it has the right folder, then
restart the ground control.

The APX plugin connects X-Plane with the autopilot. The ground control copies it into
`Resources/plugins` of X-Plane by itself, every time it starts X-Plane. There must be only one
`ApxSIL` file there: delete the old ones if the terminal warns about it. The source is
[here](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/System/Simulator/xplane).

The aircraft are not copied, install them yourself:
[Aircraft models and configurations](../sim.md#aircraft-models-and-configurations).

### Launch from a catapult

An aircraft without wheels can start from a catapult or a bungee. For this put the file
`apxsil.ini` next to the `.acf` file of the model:

```ini
[launcher]
pitch  = 11     # deg, attitude on the launcher
height = 1.9    # m above the ground
push   = 10000  # N, forward along the fuselage
lift   = 600    # N, up, applied together with the push
time   = 0.5    # s, catapult: how long the push lasts
```

For a bungee write `stretch` instead of `time`: the push then falls to zero over this distance in
meters. For an aircraft heavier than about 50 kg add `hold` with a value above 1, it holds the
aircraft on the launcher more firmly.

The aircraft waits on the launcher until the autopilot writes a value above zero to
`uavos/launch`. Start the flight in X-Plane again to put it back.

## apx-fdm

Choose **apx-fdm** in **Type**, the aircraft in **Model** and press **Start**. X-Plane is not needed
and does not open.

The aircraft appears at the first runway of the *LOCAL* mission, the one you make without a
connected vehicle. If there is no runway, it appears where it was the last time, and at the very
first start at the Seattle-Tacoma airport. Upload the same mission to the simulated vehicle: the
autopilot checks that it stands on its runway.

| Model | Aircraft | Take-off and landing |
| --- | --- | --- |
| S1C | Fixed wing, 1200 kg | Runway |
| S1B | Fixed wing, 120 kg | Runway |
| FW10 | Fixed wing, 12 kg | Catapult, parachute |
| LR70 | Helicopter, 25 kg | Helipad |

Your own model is a text file with the mass, the size and other numbers of the aircraft. Put it into
`Documents/UAVOS/FDM`, and it appears in the list at once. How to write it is described
[in the repository](https://github.com/uavos/apx-gcs/blob/main/src/Plugins/System/Simulator/apx-fdm/README.md).

## Several vehicles and a swarm

Set **SIL instances** to the number of vehicles. They get the names SIM, SIM1, SIM2 and so on, and
each keeps its own settings. The ports of every next vehicle are 100 higher:

| Vehicle | Commands | Sensors | Controls |
| --- | --- | --- | --- |
| First | 9225 | 9233 | 9231 |
| Second | 9325 | 9333 | 9331 |
| Third | 9425 | 9433 | 9431 |

To test a swarm, turn on **Swarm** and set the UDP port of the first vehicle to the `BUS` mode with
the address of **Master bus port**, 9236 by default. If the vehicles run on different computers,
each with its own X-Plane, list the other computers in **Peers** and turn on **Swarm** only on the
main one. The simulated autopilot must be built with the `swarm` module.

## If something is wrong

| What happens | What to do |
| --- | --- |
| *Simulation firmware unavailable* | Connect to the internet and restart the program: it downloads the autopilot with the [firmware package](https://github.com/uavos/apx-ap/releases/latest) |
| No SIM in the list of vehicles | Look into `Documents/UAVOS/Firmware/sim/units/0/sim.log`. In 11.2.33 look into `Documents/UAVOS/Logs/sim.txt` |
| The aircraft does not move in X-Plane | Load the configuration made for this aircraft |
| The vehicle disappears for some time | The computer has fallen asleep. On macOS the next version prevents it, on Linux turn the sleep off yourself |
