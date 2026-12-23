---
description: The control panel of the main window. The flight mode, the buttons of the procedures, the manual controls and the menus of the vehicle.
---

# Control panel

The control panel is at the top right of the main window, next to the numbers. It is where the
operator tells the autopilot what to do: chooses the flight mode, steps a takeoff or a landing,
moves the throttle and the flaps.

![The control panel in TAKEOFF mode, between the flight display and the messages](assets/control/panel.svg)

| Part | Place | What it is |
| --- | --- | --- |
| Vehicle | Top row | The vehicle, its nodes and its mission. A button turns yellow when something is missing |
| Mode | Second row | The current mode and two buttons for the usual next modes |
| Page | Middle | The controls of the page selected on the right: UV, RC or FL |
| Menus | Bottom row | Controls, engine, power, service and emergency |

> [!WARNING]
> Every button sends a command to the vehicle at once, without a question.

## Mode

The name of the current mode is on the left: yellow for the manual modes (EMG, RPV, TAXI), blue
for TAKEOFF and LANDING. Click it for the list of all modes. The two buttons next to it are the
usual next steps:

| Mode | Buttons |
| --- | --- |
| EMG | RPV, TAXI |
| RPV | UAV, WPT |
| UAV | WPT, LANDING |
| WPT | STBY, LANDING |
| STBY | WPT, LANDING |
| TAXI | TAKEOFF, EMG |
| TAKEOFF | WPT, STBY |
| LANDING | WPT, STBY |

What each mode does: [Shiva flight modes](../ap/shiva.md).

![Flight modes](../ap/assets/diagrams/shiva.svg)

## Pages

The page follows the mode: UV in UAV and the automatic modes, RC in EMG and RPV. The buttons on
the right switch it by hand. Plugins may add their own pages.

**UV** has the throttle (THR), flaps (FLP), the circle adjustment (ADJ) and, in LANDING, the air
brake (ABR). Its buttons depend on the mode:

| Mode | Buttons |
| --- | --- |
| TAXI | AUTO / STOP auto taxi, NEXT, PREV point, BRAKE |
| TAKEOFF | NEXT stage, CANCEL, BRAKE |
| LANDING | NEXT stage, CANCEL go-around, BRAKE, AIRBR |
| WPT | NEXT, PREV waypoint |
| STBY | RESET the circle |
| UAV | NEXT, CANCEL |

**RC** has sliders for the roll, pitch, throttle and yaw sticks: `cmd.rc.*`.

**FL** has sliders for the flaps, air brake and wheel brake.

## Menus

| Menu | Holds |
| --- | --- |
| Controls | Brake, flaps, air brake, lights |
| Engine | Choke, cut, override, engine power, starter |
| Power | Payload, transponder, rangefinder, servos, satcom and other power lines |
| Service | INS: reset the home altitude, the static pressure, the filter; the INS options |
| Emergency | Parachute launch and release |

Source code: [`src/main/qml/Apx/Controls/commands`](https://github.com/uavos/apx-gcs/tree/main/src/main/qml/Apx/Controls/commands)
