---
description: EMG is the manual mode. The sticks go straight to the controls, no regulators work. When to use it and what to keep in mind.
---

# EMG: manual control

EMG is the simplest mode: the autopilot does not fly. Every regulator is off, the sticks of the
pilot go straight to the controls. The vehicle does exactly what the pilot does, and nothing
more: let the stick go in a bank and the bank stays.

![The stick moves the ailerons, the vehicle rolls](assets/diagrams/emg-scene.svg)

## When to use it

- **On the ground**, before taxi and after the engine start: the surfaces can be checked by hand.
- **When something is wrong** with the automatic flight: a pilot with a joystick takes over at
  once, without any regulator in between.
- **On the first flights** of a new airframe, before the regulators are set.

## How it works

On the switch to EMG all regulators are reset and turned off. The stick values go to the
controls as they are, the [controls](controls.md) mixer only mixes them for the servos.

![Sticks straight to the controls](assets/diagrams/emg.svg)

| Mandala | Goes to |
| --- | --- |
| `cmd.rc.roll` | Ailerons |
| `cmd.rc.pitch` | Elevator |
| `cmd.rc.thr` | Throttle |
| `cmd.rc.yaw` | Rudder, with its trim |

The stick values come from a joystick on the Ground Control computer, from the RC page of the
[control panel](../gcs/control.md) or from an RC receiver on board.

## In Ground Control

The flight display shows **EMG** in yellow, the control panel opens the RC page with four
sliders. The quick buttons next to the mode are [RPV](rpv.md) and [TAXI](taxi.md).

## Good to know

- Nothing holds the vehicle in EMG: no levelling, no altitude, no speed. Keep the hands on the
  sticks.
- To give the vehicle some help without the full automatic, use [RPV](rpv.md).

Source code: `src/modules/shiva/proc/emg` in the firmware.
