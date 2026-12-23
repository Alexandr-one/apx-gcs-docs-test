---
description: The controls mixer turns Mandala values into output channels and servo signals. Parameters, the order of processing, GPIO modes.
---

# Controls: output mixer

The mixer takes Mandala values (aileron, throttle, antenna drive and any other), scales them and adds
them up into output channels. A channel drives a GPIO pin (PWM for a servo) or a servo protocol.

![Controls mixer, example of elevons](assets/diagrams/controls.svg)

## How a value goes to a pin

| Step | Parameter | What it does |
| --- | --- | --- |
| 1 | `bind` | Mandala value taken as input; an empty `bind` or `ch` = 0 turns the control off |
| 2 | `mult` | Multiplier, negative reverses the servo; 0 means 1 |
| 3 | `diff` | `> 0`: multiplies positive values only, `< 0`: negative values only (by its absolute value) |
| 4 | `speed` | Slew rate limit, units per second; 0 is no limit |
| 5 | `ch` | Channel the control is added to; several controls on one channel are summed |
| 6 | `ch_zero` | Added to the channel, % |
| 7 | `ch_min`, `ch_max` | Channel limits, %; applied only when `ch_max` > `ch_min` |
| 8 | GPIO | The pin with the channel number and an empty `bind` outputs the channel |

`ch_min`, `ch_max`, `ch_zero` are percent of 1: `ch_max` = 100 is the value 1.

## GPIO modes

Group `controls.gpio`, one entry per pin.

| `mode` | Pin |
| --- | --- |
| `OUT_PWM` | Servo pulse: −1 → 1000 µs, 0 → 1500 µs, +1 → 2000 µs; rate in `controls.gpio.rate`, 50 to 400 Hz |
| `OUT` | On when the value × `mult` + `bias` is above 0 |
| `OUT_DUTY` | PWM with duty cycle 0…1 |
| `OUT_PULSE` | Pulse when the value is above 0: once, or repeated with period `mult` s when `mult` > `bias` (starter, strobe) |
| `IN`, `IN_SET` | Logic level into `bind`; `IN_SET` writes only the high level |
| `IN_FREQ`, `IN_WIDTH`, `IN_DUTY` | Frequency (Hz), pulse width (s) or duty cycle into `bind` |

A pin with its own `bind` outputs that Mandala value directly, bypassing the mixer.
`inv` inverts the signal, `label` is a note for the crew.

## Examples

| Surface | Settings |
| --- | --- |
| Reverse a servo | `mult` = −1 |
| Differential ailerons | left `diff` = −1.2, right `diff` = 1.2 |
| Slow flaps | `speed` = 0.8, `ch_min` = 0, `ch_max` = 100, `ch_zero` = 0 |
| Throttle 0…1 to a full servo stroke | `mult` = 2, `ch_zero` = −100, `ch_min` = −100, `ch_max` = 100 |

## Size

| Node | Controls | Channels | GPIO |
| --- | --- | --- | --- |
| IFC R4, IFC R41 | 34 | 28 | 32 |
| IFC AP10 | 24 | 12 | 12 |

Other nodes have their own sizes, Ground Control shows them in the arrays of the parameters.
The node status shows the controls in use: `[used/total]`.

Source code: `src/modules/controls` in the firmware.
