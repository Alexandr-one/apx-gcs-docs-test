---
group: System
---

# Joystick interface

A joystick or a gamepad can steer the vehicle and send commands to it. Connect it to the
computer, and it appears on this page by itself, in the **Controllers** list. No drivers are
needed.

![The Joystick page](../assets/preferences/joystick.webp)

**Enable** turns all joysticks on and off. The buttons at the bottom save all configurations to
a file and load them back, for example to move them to another computer.

## What a configuration is

A configuration says what each stick and button does. One configuration can be used again: make
it once and choose it for the same joystick on any computer. There are two ways to make it.

**With the joystick connected.** Click the joystick in **Controllers**. Move a stick or press a
button: its line lights up, so you see which number it has. Enter the commands, give the
configuration a title and press **Save**. In the **Configuration** list you can choose one that
is already saved.

**Without the joystick.** Open **Configurations** and press **Add new configuration**. Enter a
title and the name of the device. In **Copy from** you can choose a configuration to start with.

![Saved configurations](../assets/preferences/joystick-list.webp)

Click a saved configuration to look at it, change it or delete it with **Remove**.

## Axes, buttons and hats

![A configuration of a joystick](../assets/preferences/joystick-edit.webp)

| Part | What it is | When the command runs |
| --- | --- | --- |
| Axes | Sticks, pedals, the throttle lever | At every movement, with the position from -1 to 1 |
| Buttons | Usual buttons | Once, when the button is pressed |
| Hats | The small switch with four directions | Once, when it is pushed to that side |

In the command of an axis the `$` sign is the position of the stick:

| Command | What it does |
| --- | --- |
| `jsw_R($)` | Roll |
| `jsw_P($)` | Pitch |
| `jsw_Y($)` | Yaw |
| `jsw_T((-$+1)/2)` | Throttle from 0 to 1, for a lever that works the other way round |
| `jsw_R(-$)` | Roll in the opposite direction |

If the stick does not return exactly to the middle, open the axis and set **Hysterezis**, for
example 0.2. Small movements near the middle are then ignored.

For the buttons and the hats:

| Command | What it does |
| --- | --- |
| `btn_RPV()`, `btn_UAV()`, `btn_WPT()`, `btn_STBY()` | Flight mode |
| `btn_TAKEOFF()`, `btn_LANDING()` | Take-off and landing |
| `btn_NEXT()` | The next step of the current mode |
| `btn_BRAKE()`, `btn_FLAPS()` | Brakes and flaps, on and off |
| `btn_ERS()` | The rescue system |

> [!WARNING]
> The commands go to the vehicle at once. Check a new configuration in the simulator before you
> fly with it.

## Devices

| System | How the program finds the joystick |
| --- | --- |
| Linux | Through `evdev` (`/dev/input/event*`), the class of the device is taken from `udev` |
| macOS | Through the IOKit HID Manager |

Configurations saved by older versions, which used SDL, still work. The exception is the
controllers SDL read through its own drivers (PS4, PS5, Switch and alike): their controls had
other numbers, so set up such a controller again.
