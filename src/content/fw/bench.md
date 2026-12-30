---
description: Step 7 of the integration. Fly the mission in the simulator before the real flight, train the crew and try the parameters without the hardware.
---

# Try it at the desk

Before the vehicle leaves the ground, fly the same mission at the desk. The autopilot is also
built as a program, [SIM](../ap/sim.md): it runs the same modules as the NAV node, takes the
sensors from the X-Plane flight simulator and gives the controls back to it. Ground Control sees
it as a vehicle.

## Start the simulation

Ground Control downloads SIM with the firmware release and starts it for you. What to install,
the aircraft models and the start are on the [Simulation](../gcs/sim.md) page.

## What to do in the simulator

1. **Fly the mission** you are going to fly: taxi, takeoff, the waypoints, the landing on the
   runway you set in [step 6](airframe.md).
2. **Train the crew** on the [control panel](../gcs/control.md): the mode buttons, **NEXT**,
   **CANCEL**, the go-around.
3. **Train the failures**: switch to [EMG](../ap/emg.md) and [RPV](../ap/rpv.md) with the
   joystick and back, cancel a landing, wait in [STBY](../ap/stby.md).
4. **Try the scripts** of the vehicle, see [Script](../ap/script.md).

The model in the simulator is not your vehicle: the gains of the regulators found here are not
the gains for the real flight. The simulator is for the procedures, the mission and the crew.

## Checklist

Write the checks of your vehicle into the [Checklist](../gcs/plugins/checklist.md) plugin: it
leads the operator through them step by step before every flight and writes every check to a
file.

Next: [First flights](flights.md).
