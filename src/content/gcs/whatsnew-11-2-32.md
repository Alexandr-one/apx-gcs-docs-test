# What's new in 11.2.32

Released on November 12, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.32) it for Linux or macOS.

## New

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

## Fixed

- Several ground stations working with one vehicle exchange its configuration correctly, and an
  interrupted download continues.
- A new telemetry record starts when the time of the stream goes back, so records no longer
  overlap.
- The active waypoint on the map follows the vehicle.
- The speed of a serial port is applied when the port opens.
- States and switches are plotted as steps, not as slanted lines.
- KML files load faster, and the map moves more smoothly.
