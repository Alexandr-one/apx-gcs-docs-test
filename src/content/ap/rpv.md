---
description: RPV is the assisted manual mode. The sticks set the bank and pitch angles, the autopilot holds them. The first mode to try the attitude regulators in.
---

# RPV: assisted manual

In RPV the pilot still flies, but the stick does not move a surface: it sets an angle. Half a
stick is half of the largest bank. Let the stick go and the vehicle levels itself.

![Half a stick gives half a bank, a free stick gives level flight](assets/diagrams/rpv-scene.svg)

## When to use it

- **Flying by hand with less work**: the vehicle does not drift into a bank by itself.
- **Trying the attitude regulators** `shiva.roll` and `shiva.pitch` on a new vehicle: only they
  work here, so a bad gain shows at once and the pilot can go back to [EMG](emg.md).
- **Taking the vehicle back** to a place where the automatic modes can start.

## How it works

On the switch to RPV only the attitude regulators are turned on. The stick sets their target:

![The stick sets the bank](assets/diagrams/rpv-gain.svg)

![The stick sets an angle, the regulator holds it](assets/diagrams/rpv.svg)

| Stick | Sets |
| --- | --- |
| `cmd.rc.roll` | Bank, up to `shiva.roll.cmd.max` (at least 20°) |
| `cmd.rc.pitch` | Pitch, up to `shiva.pitch.cmd.max` |
| `cmd.rc.thr` | Throttle, straight as in [EMG](emg.md) |
| `cmd.rc.yaw` | Rudder, straight as in EMG |

The altitude and the speed are not held: the pilot keeps them with the pitch and the throttle.

## In Ground Control

**RPV** is yellow on the flight display, the control panel shows the RC page. The quick buttons
are [UAV](uav.md) and [WPT](wpt.md): from RPV the vehicle is usually handed to the automatic.

## Settings

| Parameter | Meaning |
| --- | --- |
| `shiva.roll.cmd.max` | Largest bank, deg |
| `shiva.pitch.cmd.max` | Largest pitch, deg |
| `shiva.roll.*`, `shiva.pitch.*` | Gains of the attitude regulators |

Source code: `src/modules/shiva/proc/rpv` in the firmware.
