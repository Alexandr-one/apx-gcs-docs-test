# What's new in 11.2.28

Released on August 25, 2026. [Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.28) it for Linux or macOS.

## New

- **Datalink.** A connection to the vehicle over TCP.

## Fixed

- Serial ports connect automatically on Linux, and the unused `ttyS` ports are hidden.
- Reversing a mission works correctly.
- Saving a joystick configuration no longer makes a copy of it.
- The program no longer crashes when a configuration value is out of range.
