---
description: Step 4 of the integration. Map the controls of the autopilot to the pins and the servos, set the directions, the limits and the values at power-on, and check them by hand in EMG.
---

# Servos and outputs

The regulators give commands: aileron, elevator, throttle. The [Controls](../ap/controls.md)
mixer of a node turns them into the signals of its pins. In this step every servo is mapped and
checked by hand.

> [!WARNING]
> Take the propeller off or disable the engine before you move the throttle output.

## Map a control to a pin

The work is done in the `controls` group of the node the servo is on, usually an
[IFC](../ap/ifc.md).

1. Take a free line of the mixer. Set `bind` to the Mandala value, for example the aileron
   command.
2. Set `ch` to a free channel number.
3. In `controls.gpio` find the pin the servo is connected to. Set its `mode` to `OUT_PWM` and
   give it the same channel number, with an empty `bind`.
4. Upload the parameters. The node status shows the controls in use: `[used/total]`.

The pins of an IFC are not fixed: its multiplexer maps a signal to any physical pin, see
[GPIO](../ap/controls.md#gpio-modes) and [IFC multiplexer](../ap/ifc.md).

## Directions and limits

| You want | Set |
| --- | --- |
| The servo moves the wrong way | `mult` = −1 |
| Two commands on one surface, as elevons | Two mixer lines with the same `ch`: they are summed |
| Different travel up and down | `diff` |
| A slow surface, as flaps | `speed`, units per second |
| The middle of the servo | `ch_zero`, % |
| The ends of the travel | `ch_min`, `ch_max`, % |
| Throttle 0…1 to the full stroke of a servo | `mult` = 2, `ch_zero` = −100, `ch_min` = −100, `ch_max` = 100 |

A PWM output gives 1000 µs for −1, 1500 µs for 0 and 2000 µs for +1; the rate is
`controls.gpio.rate`, 50 to 400 Hz.

## Other outputs and inputs

The same pins switch a load (`OUT`), give a duty cycle (`OUT_DUTY`) or a pulse (`OUT_PULSE`, for
a starter or a strobe) and read a level, a frequency or a pulse width into a Mandala value. A pin
with its own `bind` outputs that value directly, without the mixer.

Serial devices on the ports of a node are connected through [VCP](../ap/vcp.md) and
[Protocols](../ap/protocols.md); what no protocol covers is done by a
[script](../ap/script.md).

- Digital servos on one wire need an address each: the
  [Generic Servo config](../gcs/plugins/servoconfig.md) window sets it.
- A [Servo](../ap/servo.md) drive node has its own travel and regulators in its `core` group.

## Values at power-on

`shiva.init` gives values to up to 16 variables when the node starts, before it sends any data:
the parking brake on, the ignition off. Set there what must be safe from the first second, see
[Init](../ap/init.md).

## Check by hand

1. Connect a joystick, see the [Joystick](../gcs/plugins/joystick.md) plugin.
2. Switch to [EMG](../ap/emg.md) on the [control panel](../gcs/control.md): the sticks go
   straight to the controls, no regulator works.
3. Move one stick at a time and look at the vehicle:

| Stick | Must move |
| --- | --- |
| Roll to the right | The right aileron up, the left one down |
| Pitch back | The elevator up |
| Yaw to the right | The rudder to the right |
| Throttle | The throttle servo over its whole stroke, nothing more |

4. Check the ends of the travel: no servo may stall against a stop.

Next: [Radio link](link.md).
