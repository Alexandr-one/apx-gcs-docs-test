---
group: MapView
---

# Mission Planner

The map of the Ground Control and the mission editor on it. The plugin is the main view of
the application: it shows the vehicles, their flight paths and the mission of the selected
vehicle, and lets the operator build the mission by placing objects on the map and send it
to the autopilot.

Use it to:

- see where every vehicle is, where it is going and where it has been;
- plan a mission: the route, the runways, the taxiways, the points to observe and the airspace limits;
- upload the mission to the vehicle and read back the one it flies;
- command the vehicle from the map: fly to a point, look at a point.

## The screen

The plugin takes the whole main window; the other instruments are laid over it.

| Where | What |
| --- | --- |
| Top left | The mission button with the mission title and its size, the download, upload and import buttons, then the **Add object** and **Unit** buttons of the map |
| Left | The list of the mission objects in the order they are flown |
| Bottom left | The wind arrow (when the wind is estimated), the coordinates under the cursor, the mission site, the state of the map tiles download, the distance travelled |
| Bottom | The row of numbers of the map (`ALT` by default), edited in place |
| On the map | The vehicles, the mission, the home point, the commanded position and the loiter circle of the selected vehicle |

## Moving around the map

| Action | Result |
| --- | --- |
| Drag | Moves the map |
| Wheel | Zooms at the cursor |
| Double click with the left / right button | Zooms in / out one level |
| Zoom in / zoom out keys of the system | Zoom one level |
| Click on the mission button | Shows the whole mission on the map |
| Right click or a long press on the map | Opens the menu of the plugin at this point |

Following a vehicle keeps it in the center of the map; moving the map by hand stops the
following.

## Mission objects

A mission belongs to a vehicle: every vehicle in the fleet has its own, and the map shows
the mission of the selected one. A mission consists of five groups of objects.

| Object | Purpose |
| --- | --- |
| **Runway** | Take-off and landing: the touchdown point, the direction, the approach |
| **Waypoint** | A point of the route, with the altitude and the actions to perform there |
| **Point of interest** | A point to loiter around or to keep the camera on |
| **Taxiway** | A point of the path on the ground |
| **Geofence** | An airspace limit: a circle, a polygon or a line |

### Adding an object

1. Press **Add object** and choose the kind of the object. The cursor gets its icon.
2. Click on the map where the object must be.

The same list opens by a right click on the map: the object is then placed at the point of
the click. A chosen tool is cancelled by a right click or by pressing its button again.

### Editing an object

- Click an object to select it; a selected object is moved by dragging.
- Click a selected object to open its editor: the fields listed below, **Remove** and,
  for the objects the autopilot goes through one by one, **Set as current**: the autopilot
  switches to this object.
- The same editor opens from the list on the left: the first click selects the object, the
  second opens the editor and centers the map on the object.

Every object has the **Order** field, its sequence number, and the **Position**.

### Waypoint

| Field | Meaning |
| --- | --- |
| Altitude | Altitude of the waypoint, m: above the ground, or above the sea level in AMSL mode |
| AMSL mode | The altitude is given above the mean sea level |
| Altitude tracking | The altitude changes linearly along the leg |
| Line tracking | The vehicle keeps the line of the leg instead of flying straight to the point |
| Actions | What happens at the waypoint, see below |

Actions of a waypoint:

| Action | Meaning |
| --- | --- |
| Speed | Speed to fly to the waypoint with, m/s; `off` keeps the current one |
| POI | The point of interest linked to the waypoint; `off` for none |
| Script | The function of the onboard script (`@function`) to call at the waypoint |
| Cam | Camera shots: `off`, `single`, `dist` (every *Dist* meters), `time` (every *Time* milliseconds) |

The path to every waypoint is drawn as the vehicle will fly it, with its turn radius, and
its color tells what the planner thinks of it:

| Color | Meaning |
| --- | --- |
| Green | The path from the start to the first waypoint |
| Cyan | A normal leg; blue when line tracking is on |
| Yellow | The leg is short compared to the turn of the vehicle |
| Red | The waypoint cannot be reached with this turn radius, or the leg crosses a deny zone |

Hovering a waypoint shows the length of the leg and of the route up to it, the flight time
and the altitude.

### Runway

| Field | Meaning |
| --- | --- |
| Type | Landing pattern: `left` or `right` |
| Approach length | Length of the final approach, m |
| HMSL | Altitude of the runway above the mean sea level, m |
| Delta North, Delta East | The second point of the runway, which sets its direction, m from the first |

On the map the direction and the approach are set by dragging the end point and the
approach point of a selected runway.

### Point of interest

| Field | Meaning |
| --- | --- |
| HMSL | Altitude of the object above the mean sea level, m; `ground` for the terrain level |
| Radius | Loiter radius, m; a negative radius means a counterclockwise turn |
| Orbits | Number of orbits to loiter; `default` leaves it to the autopilot |
| Time | Loiter time, min; `default` leaves it to the autopilot |

### Geofence

| Field | Meaning |
| --- | --- |
| Role | `safe`, `deny`, `term` or `aux`; the color of the zone on the map follows the role |
| Shape | `circle`, `polygon` or `line` |
| Label | Name of the zone |
| Top, Bottom | Vertical limits, m AMSL; `unlimited` and `ground` when not set |
| Radius | Radius of a circle, m, 100 m at least |
| Points | Vertices of a polygon, or the second point of a line |

What the autopilot does at the border of a zone of each role is defined by the firmware.

The planner checks the route against the `deny` zones while it is edited: a waypoint inside
such a zone and a leg that crosses one are marked on the map, and uploading such a mission
gives the warning *Mission path crosses deny zones*. The mission is uploaded anyway: the
check is a hint for the operator, not a lock.

## The mission and the vehicle

The mission on the screen and the mission in the autopilot are two copies. The mission
button is green when they are the same and yellow when the one on the screen was changed.

| Button | Action |
| --- | --- |
| Download | Requests the mission from the vehicle and replaces the one on the screen |
| Upload | Sends the mission on the screen to the vehicle |
| Import | Loads a mission from a file; shown while the mission is empty |

The download and upload buttons are shown only while the copies differ.

## Tools

The mission button opens the mission itself: its **Title**, the groups of objects with
**Clear** in each, **Clear mission** and the **Tools**.

| Tool | Action |
| --- | --- |
| Altitude adjust | Adds a value to the altitude of every waypoint |
| Altitude set | Sets one altitude for every waypoint |
| Reverse | Reverses the order of the waypoints: the last becomes the first |
| Copy | Copies the mission to another vehicle of the fleet |
| Share | Export to a file and import from a file |

## Files

Missions are exported to and imported from `Documents/UAVOS/Missions`.

| File | Content |
| --- | --- |
| `*.mission` | The whole mission, JSON |
| `*.geofence` | The geofences only |

A file with geofences only is added to the mission on the screen: the zones it already has
at the same place are skipped, the rest of the mission is kept. The default name of an
exported file is made of the site, the vehicle and the mission title.

## Commands from the map

The **Unit** button and the right click menu send commands for the point of the click.

| Command | Action |
| --- | --- |
| Fly here | The selected vehicle flies to the point |
| Look here | The camera of the selected vehicle is pointed at the point |
| Service → INS → Set home | Moves the home point of the vehicle |
| Service → INS → Fix position | Sends the point to the navigation system as the position of the vehicle |

## Preferences

**Preferences** in the menu of the plugin:

| Setting | Meaning |
| --- | --- |
| Tiles provider | The map plugin that supplies the tiles: `default` or any provider Qt Location has on this system |
| Map type | One of the map types the provider offers |

## Related plugins

The map is extended by other plugins, each described on its own page: *Location* downloads
and caches the map tiles, *Elevation Map* shows the terrain under the route, *KML overlay*
draws the airspaces of KML files, *Sites* names the areas the missions belong to.

## For developers

The plugin is `apx.tools.missionplanner`. Its facts: `add` (the objects to add), `unit`
and `service` (the commands), `prefs`, and the property `clickCoordinate`, the point of the
last click on the map.

The mission of a vehicle is `apx.fleet.current.mission` with the groups `rw`, `wp`, `pi`,
`tw` and `geo` and the actions `upload`, `request`, `clear` and `tools`. Its code is in
[`src/lib/ApxGcs/Mission`](https://github.com/uavos/apx-gcs/tree/main/src/lib/ApxGcs/Mission).

The QML items are registered as UI components and can be reached from another plugin:
`ui.map` is the map itself, `ui.missionPlanner` the control with the tool bars around it.
A plugin adds its own map item with `ui.map.addMapItem(item)`. The QML modules of the
plugin are `Apx.Map.MapControl`, `Apx.Map.Controls`, `Apx.Map.Mission`, `Apx.Map.Fleet`,
`Apx.Map.Navigation` and `Apx.Map.Common`.
