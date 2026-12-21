# How it works inside

Ground Control is written in C++ and QML with the [Qt 6](https://www.qt.io) library. The core of the
program is small: it keeps the values and the connection. Almost everything you see is
[plugins](plugins.md).

## The way of the data

![The way of the data in the program](assets/diagrams/architecture.svg)

| Part | What it does | In the program |
| --- | --- | --- |
| Datalink | Receives and sends the bytes: a serial port, a network, Bluetooth | [Datalink](datalink.md) |
| Protocol | Turns the bytes into values and back. The protocol of APX vehicles is `papx`, and it is a plugin too | [Datalink Inspector](plugins/datalinkinspector.md) shows its packets |
| Mandala | The tree of all the values of a vehicle. Every vehicle has its own | [Mandala](plugins/mandalatree.md) |
| Windows and plugins | Show the values and send the commands | Everything on the screen |

For a vehicle that speaks another language you write a new protocol. The base classes are in
[ApxData/Protocols](https://github.com/uavos/apx-gcs/tree/main/src/lib/ApxData/Protocols), and the
example is [PApx](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/Protocols/PApx).

## Fact

The main brick of the program is `Fact`. It is one item of a tree: it has a name, a title, a value
and children. A setting, a menu, a button, a value of the vehicle are all facts. When a value
changes, everything that shows it is updated by itself.

You can see the whole tree in the [System tree](plugins/treefacts.md) window. From JavaScript a fact
is available by its path, for example in the [Terminal](plugins/terminal.md):

```js
apx.fleet.current.mandala.est.att.roll.value
```

## Source code

| Folder | What is there |
| --- | --- |
| `src/main` | The start of the program and the main window |
| `src/lib/ApxCore` | Facts, settings, the loading of plugins |
| `src/lib/ApxData` | Mandala, protocols, the database |
| `src/lib/ApxGcs` | Vehicles, missions, datalink, telemetry |
| `src/lib/ApxFw` | Firmware packages |
| `src/lib/ApxApp` | Plugins and updates from GitHub |
| `src/Plugins` | All the plugins |
| `shared` | The code shared with the autopilot, a separate repository [apx-lib](https://github.com/uavos/apx-lib) |

## Files of the user

Everything is in `Documents/UAVOS`:

| Folder | What is there |
| --- | --- |
| `Storage` | Flight records and two SQLite databases: `storage.db` and `nodes.db` with the settings of vehicles |
| `Missions`, `Configs` | Files of missions and settings |
| `Preferences` | Settings of the program's panels |
| `Plugins`, `Scripts` | Your plugins and onboard scripts |
| `Logs` | Logs, useful when you report an error |

If a folder with the version in its name exists, such as `Plugins.11.2.33`, the program of that version
uses it instead of the usual one. This way two versions can work on one computer.
