# What's new in 11.2.27

Released on August 15, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.27) it for Linux or macOS.

## New

- **Signals.** The plugin is much larger: your own sets and pages of charts, pinned charts,
  filters, colors and warnings. See [Signals](plugins/signals.md).
- **EKF Status.** A new plugin that shows the state of the navigation filter.
- **Mission.** The camera takes one shot at a waypoint, or shots at equal distances or times. The
  order of the waypoints can be reversed, and a new waypoint takes the cross-track setting of the
  previous one.
- **Datalink.** A connection over Bluetooth, and more settings for serial ports.

## Fixed

- The program no longer crashes when there are too many warnings in the console.
- Text fields in the configuration of the vehicle are saved correctly and can be left empty.
- The settings of UDP connections work correctly.
