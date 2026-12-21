# What's new in 11.2.30

Released on October 6, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.30) it for Linux or macOS.

## New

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

## Fixed

- The map no longer flickers.
- Long telemetry records respond faster when the cursor moves.
