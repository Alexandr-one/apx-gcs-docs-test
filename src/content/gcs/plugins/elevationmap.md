---
group: MapView
---

# Elevation

The terrain under the mission. The plugin reads elevation files, knows the height of the
ground at any point of the map and checks the route against it: it shows the profile of
the terrain along the mission, marks the legs that pass too close to the ground and can
raise the route by itself.

Use it to:

- see the terrain along the whole route before the take-off;
- set the altitude of a waypoint as a height above the ground;
- find the legs where the route is closer than 100 m to the terrain;
- correct such a route automatically;
- watch the height of the vehicle above the terrain in flight.

> **Screenshot:** `assets/overview.png`: the main window with a mission on the map and the elevation chart open.

## Elevation files

The plugin does not download anything: it works with the files that are on the computer.
It reads the tiles of the ASTER Global Digital Elevation Model, version 3, as they are
distributed: GeoTIFF files of one degree by one degree named `ASTGTMV003_N53E027_dem.tif`.

1. Get the tiles that cover the area of the flights.
2. Put them into `Documents/UAVOS/Data/Elevation`, or choose another folder with **Path**
   in the menu of the plugin.
3. Switch **Use elevation map** on.

When the plugin is switched on it reports how many files it has found, or warns that the
folder has none. A point outside the files simply has no data: the rest of the mission is
still checked.

## Settings

The menu of the plugin is *Elevation Map* among the tools; the same menu opens with the
settings button of the chart.

| Setting | Meaning |
| --- | --- |
| Use elevation map | Switches the plugin on. It is off when the application starts |
| Path | The folder with the elevation files |
| Corridor | Half-width of the strip along the route the terrain is taken from, 100 m by default, up to 5000 m |
| Unit AGL | Shows the height above the terrain next to the selected vehicle on the map |

The plugin works when it is enabled in the application preferences, switched on and has
found its files. Otherwise everything it adds to the map, to the mission and to the tool
bar is hidden.

## On the map

The line of the map with the coordinates of the cursor gets one more value: the elevation
of the terrain under the cursor above the sea level.

With **Unit AGL** on, the height of the selected vehicle above the terrain is printed
next to its icon.

A waypoint that is lower than 100 m above the ground, or whose leg passes too close to the
terrain, is highlighted, and such a leg is drawn in red.

> **Screenshot:** `assets/map.png`: the map with a mission: the elevation under the cursor in the info line, a highlighted waypoint and a red leg.

## In the waypoint editor

| Addition | Meaning |
| --- | --- |
| The **AGL** field | The height of the waypoint above the ground. The altitude and the AGL are two views of one value: changing either updates the other. The field turns red below 100 m |
| The elevation next to the altitude | The height of the terrain under the waypoint; `NO` in red when the files do not cover the point |

The AGL can be entered in AMSL mode only. A relative altitude is counted from the place of
the take-off, which is not known in advance, so a height above the ground cannot be kept
with it.

> **Screenshot:** `assets/waypoint.png`: the editor of a waypoint with the AGL field and the terrain elevation.

## The chart

The plugin adds its button to the widgets of the main window; it opens the chart of the
terrain along the mission. The button is there only while the plugin works.

The chart starts at the first waypoint, the take-off leg is not shown.

| On the chart | Meaning |
| --- | --- |
| Terrain, corridor max | The highest terrain across the corridor at every point of the route |
| Terrain, corridor min | The lowest terrain across the corridor |
| Flight altitude | The line of the route from waypoint to waypoint |
| Collision | The parts of the route that are too close to the terrain |
| Vertical lines with numbers | The waypoints |
| **Alarm** | Shown while any leg of the mission has a collision |

| Action | Result |
| --- | --- |
| Wheel | Zooms the distance axis at the cursor |
| Drag | Moves along the route |
| Double click | Shows the whole route again |
| Move the cursor | Shows the terrain elevation and the distance at this point |
| Drag a waypoint mark up or down | Changes the altitude of the waypoint |

> **Screenshot:** `assets/chart.png`: the chart of a mission with a collision: the terrain, the flight altitude line, the waypoint marks, the legend and the Alarm label.

## How the route is checked

For every waypoint the plugin takes the terrain along the path that leads to it, as wide as
the corridor, and compares the straight line between the two waypoints with it. The leg has
a collision when the line is less than 100 m above the highest terrain of the corridor at
any point. A waypoint the vehicle cannot reach by its turn is counted as a collision too.

On the leg from the start to the first waypoint the required clearance grows from zero at
the start to 100 m at the waypoint: the vehicle is on the ground there.

The check tells about the geometry of the planned route only. It does not know the real
trajectory, the wind and the accuracy of the elevation model.

## Mission tools

Two tools are added to the **Tools** of the mission while the plugin works.

| Tool | Action |
| --- | --- |
| AGL set | Sets one height above the ground for every waypoint |
| All paths correction | Raises the route where it has collisions |

**All paths correction** asks for the cruise airspeed and the climb rate of the vehicle and
uses them to plan climbs the vehicle can fly: a too steep combination is not accepted. It
then lifts the waypoints and, where a leg crosses high terrain between them, adds
waypoints on the leg. The two values are entered for the session and are not saved: they
belong to the vehicle, not to the ground station. The messages *Mission correction
started* and *Mission correction completed* show its progress; *Nothing to correct* means
that the route had no collisions.

Look at the corrected mission before uploading it: the tool changes altitudes and may add
waypoints.

> **Screenshot:** `assets/correction.png`: the same mission before and after the correction, or the tool with its two fields.

## For developers

The plugin is `apx.tools.elevationmap`: the facts `use`, `open` (the path), `corridor` and
`agl`, and the properties `active` and `available`.

| Part | What |
| --- | --- |
| `ElevationDB`, `ElevationWorker`, `ElevationTile` | Reading of the files in a worker thread; a tile is decoded in parts, not as a whole |
| `MissionTerrain`, `WaypointTerrain` | The terrain analysis of a mission and of one waypoint: the AGL, the profile, the collision check, the correction |
| `TerrainProfileItem`, `WaypointMarkersItem` | The chart items, drawn with the Qt Quick scene graph; the QML module is `Apx.Elevation` |
| `ElevationView.qml` | The chart, added to the main layout by `ElevationPlugin.qml` |
| `ElevationMapLayer.qml`, `ElevationMapInfo.qml` | The map layer and the value in the info line of the map |

The plugin attaches itself to the mission and to the map and removes everything when it is
switched off: neither the mission code nor the map knows about it. The highlight on the map
goes through the options of a waypoint, `alarm` and `pathColor`, which the map reads.
