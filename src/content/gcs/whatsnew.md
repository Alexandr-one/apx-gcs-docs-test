# What's new in 11.2.33

Released on December 8, 2026.
[Download](https://github.com/uavos/apx-gcs/releases/tag/release-11.2.33) it for Linux or
macOS.

## New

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

## Fixed

- The joystick works through the system itself on Linux and macOS, without the SDL2 library.
  Throttles, pedals and button panels are detected too.
- When a joystick is disconnected, its controls return to the rest position.
- The interface no longer freezes on Wayland when the second window is covered or minimized.
- Decimal values keep their precision.
- The checklist asks for the camera permission on macOS.

> [!NOTE]
> Joystick settings made for controllers that worked through SDL HIDAPI are not carried over.
> Set up such a controller again.

## Earlier versions

All versions with full lists of changes are on the
[releases page](https://github.com/uavos/apx-gcs/releases).
