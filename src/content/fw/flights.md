---
description: Step 8 of the integration. The order of the first flights, from the manual modes to the mission and the automatic landing, and the order of tuning the regulators.
---

# First flights

The first flights go from the modes where the pilot does everything to the modes where the
autopilot does everything. Each flight opens the next regulator in the chain.

## Before every flight

- The checks of [step 3](sensors.md): the attitude, the position and the heading are right,
  the [EKF Status](../gcs/plugins/ekfstatus.md) window shows no problems.
- The check by hand of [step 4](outputs.md) in EMG: every surface moves the right way.
- The link works over the radio, the mission with the runway is uploaded.
- A pilot with a joystick is ready to take over in [EMG](../ap/emg.md).

## The order of the flights

| Flight | Mode | The autopilot does | You look at |
| --- | --- | --- | --- |
| 1 | [EMG](../ap/emg.md) | Nothing: the sticks go straight to the controls | The vehicle flies and is trimmed; the sensors and the link in the air |
| 2 | [RPV](../ap/rpv.md) | Holds the bank and the pitch from the sticks | The roll and pitch regulators |
| 3 | [UAV](../ap/uav.md) | Holds the heading, the altitude and the speed | Yaw, heading, altitude and speed, the engine |
| 4 | [STBY](../ap/stby.md), [WPT](../ap/wpt.md) | Circles a point, flies the mission | The turns, the lines between the points |
| 5 | [LANDING](../ap/landing.md), [TAKEOFF](../ap/takeoff.md) | The pattern, the flare, the run | The approach first with a go-around, then to the ground |

The takeoff and the landing of the first flights are made by the pilot. EMG is always there: it
switches all regulators off at once.

## The order of tuning

The regulators form a chain, so they are tuned from the inner loops to the outer ones. The
details and the meaning of every gain are on the [Regulators](../ap/reg.md) page.

1. **[shiva.perf](../ap/perf.md)**: already set in [step 6](airframe.md). Most gains and limits
   are counted from it.
2. **[Roll and pitch](../ap/reg-tilt.md)** in RPV: the vehicle holds the angle from the stick
   without swinging.
3. **[Yaw](../ap/reg-yaw.md)**: the ball in the middle in the turns.
4. **[Heading](../ap/reg-hdg.md)** in UAV and WPT: the turns and the lines without snaking.
5. **[Altitude and speed](../ap/reg-tecs.md)** and the **[engine](../ap/reg-eng.md)**: climbs,
   descents and speed changes without swings.
6. **[Flaps and airbrakes](../ap/reg-wing.md)**, then the takeoff and the landing.

A VTOL or a helicopter also has the [hover](../ap/reg-hover.md) regulator.

Change one value at a time and fly the same manoeuvre again. The
[Telemetry chart](../gcs/plugins/telemetrychart.md) shows the command and the result on one
chart.

## After the flight

Ground Control records the telemetry of every flight. Look at it before the next change, and
keep the configuration that flew: the [Parameters](../gcs/plugins/parameters.md) window stores
every configuration it has uploaded.
