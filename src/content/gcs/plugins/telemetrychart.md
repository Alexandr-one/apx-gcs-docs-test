---
group: Windows
---

# Telemetry Chart

The recorded flights. The window opens a telemetry record, draws any of its values as
curves over time and plays the record back, so the flight can be watched again in the main
window. In the application the window is called **Telemetry**.

Use it to:

- look at what happened in a flight: compare the commanded and the estimated values, find the moment of an event;
- tune the vehicle: measure the noise, the error and the range of a value over a part of the flight;
- replay a flight on the map and the instruments;
- give a record to somebody else or take it into another program as a table.

## Where the records come from

The Ground Control records the telemetry of every vehicle by itself. A record starts when
the vehicle takes off and stops two seconds after it has landed; recording can also be
switched by hand with **Record telemetry** in the *Telemetry → Recorder* menu of the
vehicle. Every record is a file of `Documents/UAVOS/Storage/apxtlm` and a line in the
database.

A record keeps the values of the vehicle, the commands sent to it, the messages, the
mission and the configuration of the nodes at that moment.

## The window

The window is opened by its button in the launcher of the main window and remembers
whether it was open.

| Part | What |
| --- | --- |
| Tool bar | Choosing a record, the view switches, files, the replay, the notes and the presets of curves |
| Chart | The curves over the time of the record; the title and the size of the record are printed in its corner |
| Legend | The list of all recorded values with a filter field; a click on a name shows or hides its curve |

The set of visible curves is remembered between the sessions.

## Choosing a record

| Button | Action |
| --- | --- |
| Latest | Loads the most recent record |
| Prev, Next | Load the record before or after the current one |
| Records | Opens the list of all records with a search, to load one |
| Reload | Reads the current record again from its file |
| Remove | Moves the current record to the trash. **Show records from trash** in the records list makes the removed ones visible again |

The **Notes** field keeps a text with the record: type it and press Enter.

## Reading the chart

| Action | Result |
| --- | --- |
| Drag with the left button | Zooms into the selected rectangle |
| Right click | Shows the whole record again |
| Wheel | Zooms in and out |
| Shift + wheel | Zooms the time axis only |
| Ctrl + wheel | Zooms the value axis only |
| Drag with the middle button, or Shift + drag | Moves the chart |
| Ctrl + drag | Shows the time under the cursor and the values of all visible curves at it |
| Click | Puts the time cursor; the replay continues from this moment |
| Alt + drag | Selects a time range for the statistics; Alt + click clears it |

On macOS Alt is the Option key.

### Presets

The buttons at the end of the tool bar show a ready set of curves.

| Button | Curves |
| --- | --- |
| CLR | None: hides everything |
| STD | Roll and pitch with their commands, altitude, airspeed with its command, vertical speed |
| IMU | Accelerations and angular rates of the three axes |
| CTR | The control outputs the record has |

### View switches

| Button | Action |
| --- | --- |
| Split view | Adds a second chart of the same record under the first, with its own curves and zoom |
| Show events | Marks the events of the record on the time axis: commands, messages and the like |
| Show statistics | Prints the minimum, maximum, average and standard deviation of every visible curve, over the selected range or over the visible part of the chart |

### Calculated curves

The legend has four curves named `calculated_1` … `calculated_4`. Showing one asks for a
JavaScript expression over the names of the recorded values, for example
`est.att.yaw-est.calc.bearing`, and draws its result. This is the way to see an error, a
sum or any derived value without exporting the data.

## Replay

**Replay** opens the player bar.

| Control | Action |
| --- | --- |
| Play | Plays the record from the time cursor |
| Stop | Pauses |
| Rewind | Jumps back |
| Speed | Playback speed, from 0.1 to 100 times |
| Slider, time | The position in the record; a click on the chart moves it too |

The record is played as a vehicle of its own, `REPLAY`, in the fleet list. Select it and
the main window shows the flight as it was: the map, the instruments, the numbers and the
messages.

## Files

| Button | Action |
| --- | --- |
| Export | Saves the current record to a file, to the downloads folder by default |
| Import | Loads a record from a file into the database |

| File | Content |
| --- | --- |
| `*.apxtlm` | A telemetry record with everything it keeps; import and export |
| `*.csv` | The values as a table for other programs; export only |
| The XML telemetry files of the old versions of the Ground Control | Import only |

## For developers

The plugin is a Qt Widgets window: `TelemetryFrame` with the tool bars and `TelemetryPlot`,
the chart built on the [Qwt](https://qwt.sourceforge.io) library, a copy of which is in the
`qwt` folder of the plugin.

The data is in `apx.fleet.replay.telemetry`, the telemetry of the replay vehicle: `records`
(the list and the `latest`, `prev`, `next`, `remove` actions), `reader` (the loaded record,
its `notes` and `reload`), `player` (`play`, `stop`, `rewind`, `time`, `speed`) and `share`
(export and import). The recorder of a live vehicle is `apx.fleet.current.telemetry.recorder`.
The code is in [`src/lib/ApxGcs/Telemetry`](https://github.com/uavos/apx-gcs/tree/main/src/lib/ApxGcs/Telemetry), the file format
in [`src/lib/ApxData/Database`](https://github.com/uavos/apx-gcs/tree/main/src/lib/ApxData/Database).
