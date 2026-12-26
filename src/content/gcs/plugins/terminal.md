---
group: System
---

# Terminal

The terminal is the black panel with messages at the top of the main window. It shows what was sent
to the vehicle and what it has answered. The last line is for your own commands: you can read any
value, change it, or ask a device on board about its state.

![The terminal](../assets/terminal/terminal.svg)

The name in the last line, `REPLAY` in the picture, is the vehicle that gets the commands. Check it
before you press Enter.

## How to enter a command

Click the last line, type the command and press Enter. The answer appears above, with *ok* or
*error* at the right.

| Key | What it does |
| --- | --- |
| Enter | Runs the command |
| Tab | Completes the word, or shows what can be typed next |
| Up, Down | The commands you have entered before, the last 50 are kept |
| Ctrl+C | Clears the line |

Start with these commands, they change nothing in the vehicle:

| Command | What it does |
| --- | --- |
| `help` | Lists the commands with short descriptions |
| `cls` | Clears the terminal |
| `next`, `prev` | Selects the next or the previous vehicle |
| `print(est.pos.hmsl)` | Shows the altitude above the sea level |
| `print(est.att.pitch)` | Shows the pitch angle |
| `req("est.pos.hmsl")` | Asks the vehicle to send this value |

## Values of the vehicle

Every value has a name of three parts, for example `cmd.pos.altitude`. Type the beginning, press
Tab, and the terminal shows the names. All of them are on the [Mandala](../../fw/mandala.md) page.

To read a value, put its name into `print( )`. To change it, use the `=` sign:

| Command | What it does |
| --- | --- |
| `cmd.pos.altitude=500` | Sets the altitude to 500 m |
| `cmd.pos.airspeed=25` | Sets the airspeed to 25 m/s |
| `ctr.wing.flaps=0.5` | Puts the flaps out by half |
| `cmd.proc.mode=proc_mode_WPT` | Turns on the waypoints mode |
| `cmd.proc.action=proc_action_next` | Goes to the next stage of the mode |
| `flyTo(47.46, -122.31)` | Sends the vehicle to this point, latitude and longitude |
| `fixpos` | Moves the position of the vehicle to the GPS mark on the map, when GPS is blocked |

The commands of the [joystick](joystick.md) and the [shortcuts](shortcuts.md), such as
`btn_TAKEOFF()` or `inc_ALT(50)`, work here too.

> [!WARNING]
> The commands go to the vehicle at once, without a question. Try them in the
> [simulator](simulator.md) first.

## Devices on board

A command that starts with `sh` goes to the devices of the vehicle, and they answer with text.

| Command | What it does |
| --- | --- |
| `sh cpu` | The load of the processor of every device |
| `sh nav cpu` | The same for the device `nav` only |
| `sh imon` | The power usage |
| `sh nav hub ls` | The list of the modules inside `hub` |

All commands, and the gyro check `sh nav gyro calib`, are on the [Shell](../../ap/shell.md) page.

## If you get an error

* Write the brackets when the command has a minus sign, a name in quotes, or begins with `set` or
  `req`: `inc_ALT(-50)`, `set_BRAKE(1)`. Simple commands work without them: `inc_ALT 50`.
* Capital and small letters are different: `btn_next()` does not work, `btn_NEXT()` does.

The terminal understands [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript), so
you can also calculate in it. Your own functions go to the file
`Documents/UAVOS/Scripts/gcs.js` and work after a restart of the program.
