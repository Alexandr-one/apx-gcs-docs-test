---
description: "Shell: text commands to the modules of the nodes from the terminal of Ground Control. Status, module tree, errors, sensor and GPS commands, the gyro check calib."
---

# Shell: commands to the nodes

Every node has a small shell. You type a command in the [terminal](../gcs/plugins/terminal.md) of
Ground Control, it goes over the link to the nodes, and the module that gets it answers with text
lines in the terminal. The shell is for checks on the bench and before a flight: what a module is
doing, how loaded the processor is, how many errors a sensor had, how the GPS hears the
satellites, whether the gyro is still.

![From the terminal to a module and back](assets/diagrams/shell.svg)

## How a command is built

```
sh [node] [module] [module…] [command]
```

- **`sh`** sends the rest of the line to the shell. Without it the terminal runs JavaScript.
- **Node.** The first word picks the node: its name (`nav`, `gps`, `com`), its label from the
  node list, or both as `nav/LH` when two nodes have the same name. When the first word is not a
  node, or it is the only word, the line goes to all nodes of the vehicle and each of them
  answers.
- **Module.** Each next word is the name of a module. The node looks for it in its whole tree, at
  any depth: you do not need the full path. Every module with this name gets the command, for
  example all `gyro` modules of all IMU chips.
- **`*`** stands for every module of the node. Careful: `sh nav * rst` gives `rst` to every
  module, the sensor chips are reset too.
- **Command.** The last word goes to the module that was found. A module that does not know the
  word ignores it.

To see the names, ask for the tree: `sh nav ls`. A module name in the answer is shown with its
path, for example `imu:icm42688:gyro:`.

## Commands of every module

| Command | What it does |
| --- | --- |
| `sh` | The top modules of every node |
| `sh nav ls` | The whole tree of the modules of NAV |
| `sh nav cpu` | The status line of the module, here the processor load |
| `sh nav imu ls` | The tree of the modules under `imu` |
| `sh nav err` | The error counters of the node and of all modules inside, with the last error text |
| `sh nav imu cle` | Clears the error counter of the module |

A module without errors does not answer to `err`. An empty answer means everything is fine.

## Commands of some modules

| Module | Command | What it does |
| --- | --- | --- |
| A sensor chip, for example `icm42688`, `mmc5983`, `imon` | *(none)* | The state of the chip: `RST` reset, `WAIT` waits after reset, `CFG` setting up, `RDY` works |
| | `rst` | Resets the chip and sets it up again |
| | `on`, `off` | Turns the chip on or off |
| `gyro` | `calib` | Checks the bias of the gyro, see below |
| `ubx` (GPS receiver) | *(none)* | The interference monitor: `itfm cw` jamming indicator and the noise level |
| | `cno` | The satellites in use and their signal levels, for example `G:42` |
| | `off`, `on`, `reboot` | Powers the receiver off, on, or reboots it |
| `cpu` | *(none)* | The load now, the peak load, the processor speed |
| | `busy` | Test: loads the processor for 3 s at the lowest priority |
| | `shock` | Test: stops the processor for 0.5 s with the interrupts off |
| `probe` | *(none)* | The counter of the probe |
| | `rst` | Resets the counter. `sh nav probe rst` resets all probes of NAV |

> [!WARNING]
> `busy`, `shock`, `off` and `rst` of a sensor change how the node works. Use them on the ground
> only. A sensor turned off with `off` stays off until `on` or a restart of the node.

## Gyro check: calib

`sh nav gyro calib` checks that the gyro is still and that its bias is small. Put the vehicle on
the ground and do not touch it for the time of the check.

1. Only the gyro chip that INS uses answers. The other chips are silent. A chip in the `off` mode
   does not answer.
2. The terminal shows `calib: keep still...`.
3. The node collects the samples of 3 seconds.
4. It prints the mean rate on each axis, the bias, and the noise, both in deg/s:
   `calib: bias {0.12,-0.04,0.02} noise 0.05`.
5. When the noise is above 1 deg/s the line is an error, red in the terminal: the vehicle moved,
   or the engine or a fan shakes it. Repeat the check.

The check only measures. It does not save the bias into the parameters. INS estimates the bias of
the gyro itself in flight; to start that estimate again use the `ins.rebias` command, see
[INS](ins.md).

`sh gyro calib`, without a node name, checks the gyros of all nodes at once: NAV, a COM with its
own IMU, GPS nodes with an IMU.

## Common examples

| Command | What you see |
| --- | --- |
| `sh cpu` | The processor load of every node |
| `sh imon` | The power monitors of all nodes |
| `sh nav imu ls` | Which IMU chips the NAV board has |
| `sh gps ubx cno` | How well the GPS node hears the satellites |
| `sh nav err` | All errors of NAV since the power-on |

Source code: `src/core/sh` in the firmware; the commands of the modules are in their drivers.
