---
group: System
---

# Keyboard Shortcuts

Shortcuts are commands on the keys of the keyboard. One press changes the altitude, turns the
vehicle or switches the flight mode.

> [!WARNING]
> We recommend not to use shortcuts in flight. The command goes to the vehicle at once, without
> a question, and it is easy to press a key by accident. The buttons on the screen are safer.

The built-in shortcuts are on after the installation. To turn them off, open **Preferences**,
**Shortcuts** and press **Disable all** in the **System** section.

![The Shortcuts page](../assets/preferences/shortcuts.webp)

| Item | What it does |
| --- | --- |
| Add new shortcut | Puts your own command on a key |
| Block all | Stops all the keys until you turn it off or restart the program |
| User | The shortcuts you have added |
| System | The built-in shortcuts. They can be turned off, but not changed |

## Built-in keys

| Key | What it does |
| --- | --- |
| `Q`, `A` | Altitude 20 m up, 20 m down. With Shift by 1 m |
| `Z`, `X` | Heading 90° left, 90° right |
| `S`, `D` | Heading 10° left, 10° right |
| `,` (comma), `.` (period) | Airspeed 1 m/s less, 1 m/s more |
| `C`, `V` | Moves the line of flight 1 m to the left, to the right |
| `W`, `L`, `F3` | Flight modes WPT, LANDING, STBY |
| `=`, `Backspace` | The next step of the mode, reset of the maneuver |
| `F`, `B` | Flaps, brakes |
| `[`, `]` | Flaps 10% less, 10% more. With Shift the airbrakes |
| `P` | Power of the payload |
| `F9`, `Shift+F9` | Throttle cut, throttle override |
| `Shift+/` | Launch of the rescue system |
| `Shift+Alt+/` | Release of the rescue system |

## Your own shortcut

1. Press **Add new shortcut**.
2. Click **Key sequence** and press the key you want.
3. Enter the command in **Java script**, for example `inc_ALT(+50)`.
4. Press **Save**.

If you must use the keys, turn off the ones you do not need, and add Ctrl or Shift to the rest,
so that one accidental press does nothing.

## Your own commands

A shortcut runs a JavaScript command. For example, `B` calls the function `btn_BRAKE()`, which is
built into the program. You can add your own functions in the file
`Documents/UAVOS/Scripts/gcs.js` and put them on the keys in the same way.
