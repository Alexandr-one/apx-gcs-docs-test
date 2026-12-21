# What's new

The latest versions of APX Ground Control, the newest first.

## 11.2.33

Released on December 8, 2026.
[Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.33) it for Linux or
macOS.

### New

- **Checklist.** The operator enters a name before the start, and the name is kept in the
  record. Steps can have their own buttons, pictures next to each other are shown one at a
  time, and the text is larger.
- **Joystick.** The settings can be edited without the joystick connected. Changes that are
  not saved are highlighted, and the reason of a lost connection is shown.
- **Map.** A read only badge is shown on the map. **Set home** and **Fix position** moved to
  the *INS* menu.
- **Files.** Telemetry, configuration and mission files open from the file manager.
- **Serial console.** The raw data can be recorded.
- **Simulation.** A catapult launcher for X-Plane.

### Fixed

- The joystick works through the system itself on Linux and macOS, without the SDL2 library.
  Throttles, pedals and button panels are detected too.
- When a joystick is disconnected, its controls return to the rest position.
- The interface no longer freezes on Wayland when the second window is covered or minimized.
- Decimal values keep their precision.
- The checklist asks for the camera permission on macOS.

> [!NOTE]
> Joystick settings made for controllers that worked through SDL HIDAPI are not carried over.
> Set up such a controller again.

## 11.2.32

Released on November 12, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.32)

### New

- **Offline maps.** The map of the visible area can be downloaded in advance and used without the
  internet.
- **Checklist.** A new plugin that leads the operator through the checks before a flight, step
  by step.
- **Mission.** The parts of the route that cross a forbidden zone are highlighted. The map shows
  the smooth approach to the landing.
- **Antenna tracking (ATS).** A window with the signal strength, and a separate mode for every ground
  antenna.
- **Scripts.** The commands that control a script are in the toolbar of the script editor.
- **Layout.** The main window can be replaced with your own simplified layout, kept in a file.

### Fixed

- Several ground stations working with one vehicle exchange its configuration correctly, and an
  interrupted download continues.
- A new telemetry record starts when the time of the stream goes back, so records no longer
  overlap.
- The active waypoint on the map follows the vehicle.
- The speed of a serial port is applied when the port opens.
- States and switches are plotted as steps, not as slanted lines.
- KML files load faster, and the map moves more smoothly.

## 11.2.31

Released on October 10, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.31)

### New

- **Antenna tracking.** You can choose the vehicle the antenna follows. The map shows the beam of
  the antenna and its elevation.

### Fixed

- The ruler and the coordinates under the cursor work with the elevation map turned on.
- A UDP port no longer receives the data of another vehicle that uses the same port number.
- The configuration of the vehicle at the start of a telemetry record is loaded.

## 11.2.30

Released on October 6, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.30)

### New

- **Elevation map.** A new plugin that shows the terrain under the route and helps to correct the
  altitude of the waypoints. See [Elevation Map](plugins/elevationmap.md).
- **Telemetry.** Minimum, maximum, average and deviation for the selected part of a plot.
- **Numbers.** A moving average over a period of time, items that appear only when needed, and
  sorting by dragging. See [Numbers panel](numbers.md).
- **Warnings.** Messages with the words you choose pop up in a bubble. See
  [Warnings panel](warnings.md).
- **Geofences.** Zones are saved to their own `.geofence` file and can be added to the current
  mission.
- **Console.** The `fixpos` command.

### Fixed

- The map no longer flickers.
- Long telemetry records respond faster when the cursor moves.

## 11.2.29

Released on September 20, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.29)

### New

- **Numbers.** Besides a warning and an alarm, a value can have an advisory state: it turns blue
  and does not raise an alert.

### Fixed

- The button in the altitude menu becomes active after the altitude is changed.
- Telemetry records keep the names of states.

## 11.2.28

Released on August 25, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.28)

### New

- **Datalink.** A connection to the vehicle over TCP.

### Fixed

- Serial ports connect automatically on Linux, and the unused `ttyS` ports are hidden.
- Reversing a mission works correctly.
- Saving a joystick configuration no longer makes a copy of it.
- The program no longer crashes when a configuration value is out of range.

## 11.2.27

Released on August 15, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.27)

### New

- **Signals.** The plugin is much larger: your own sets and pages of charts, pinned charts,
  filters, colors and warnings. See [Signals](plugins/signals.md).
- **EKF Status.** A new plugin that shows the state of the navigation filter.
- **Mission.** The camera takes one shot at a waypoint, or shots at equal distances or times. The
  order of the waypoints can be reversed, and a new waypoint takes the cross-track setting of the
  previous one.
- **Datalink.** A connection over Bluetooth, and more settings for serial ports.

### Fixed

- The program no longer crashes when there are too many warnings in the console.
- Text fields in the configuration of the vehicle are saved correctly and can be left empty.
- The settings of UDP connections work correctly.

## 11.2.26

Released on May 31, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.26)

### Fixed

- The filter of the telemetry plot works again.
- A value of zero is loaded correctly from a file.

## Earlier versions

Older versions and full lists of changes are on the
[releases page](https://github.com/uavos/apx-gcs/releases).
