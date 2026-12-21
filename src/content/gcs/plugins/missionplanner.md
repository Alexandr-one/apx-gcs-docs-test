---
group: MapView
order: 1
---

# Mission Planner

The main map of the Ground Control. Here you see the vehicles, plan the mission and send it
to the autopilot.

![A mission on the map](../assets/missionplanner/overview.webp)

Every vehicle has its own mission. The map shows the mission of the selected vehicle.

## Planning a mission

Press the plus button, choose an object and click the map where it must be. A right click
on the map opens a menu with the same objects.

![Adding an object](../assets/missionplanner/add.webp)

| Object | What it is for |
| --- | --- |
| **Waypoint** | A point of the route |
| **Point of interest** | A point to circle around or to keep the camera on |
| **Runway** | Take-off and landing |
| **Taxiway** | The path on the ground |
| **Geofence** | A zone on the map, such as a no-fly zone |
| **Site** | A label with the name of the place, see [Sites](sites.md) |

To move an object, click it, then drag it.

## Editing a waypoint

Click the waypoint twice, or click it twice in the list on the left.

![The editor of a waypoint](../assets/missionplanner/waypoint.webp)

- **Altitude** is counted from the take-off place. With **AMSL mode** on it is counted from
  the sea level.
- **Line tracking** keeps the vehicle on the line between the waypoints.
- **Altitude tracking** changes the altitude evenly along the way to the waypoint.
- **Actions** set the speed, the camera shots, the point of interest or a script.
- **Set as current** makes the autopilot go to this waypoint.

Other objects are edited in the same way.

## Several runways

A mission can have two or more runways, for example a main one and a spare one. The autopilot
uses the current runway. The dashed line from the last waypoint shows the way to the landing:

- **blue** for the current runway;
- **orange** for another runway, when you click it. So you can compare the ways before the
  flight.

To change the runway, click it twice and press **Set as current**.

## Checking the route

The color of a line tells if the vehicle can fly it.

| Color | Meaning |
| --- | --- |
| Green | The way to the first waypoint |
| Cyan, blue | A normal leg. Blue means that line tracking is on |
| Yellow | The leg is too short for a comfortable turn |
| Red | The waypoint cannot be reached, or the leg crosses a no-fly zone |

## Zones

A geofence marks a zone on the map. It can be a circle, a polygon or a line, with a top and
a bottom altitude. The **Role** sets what the zone is and its color:

| Role | Color | Meaning |
| --- | --- | --- |
| `safe` | Green | A safe zone |
| `deny` | Red | A no-fly zone, the route is checked against it |
| `term` | Dark gray | A flight termination zone |
| `aux` | Blue | An auxiliary zone |

![A route through a no-fly zone](../assets/missionplanner/denyzone.webp)

> [!WARNING]
> A mission that crosses a no-fly zone can still be uploaded. The Ground Control only shows
> a warning, so check the route before the flight.

### Saving and loading zones

Zones can be kept in a file and used in other missions.

1. Press the mission button, then the button with three dots, then **Share**.
2. To save, press **Export Mission** and choose the **GEOFENCE format** in the file window.
   Only the zones are written, to a `.geofence` file.
3. To load, press **Import Mission** and choose a `.geofence` file.

The zones from the file are added to the mission on the screen, the route stays as it is. A
zone that is already at the same place is not added twice.

To only look at zones from Google Earth files, use the [KML overlay](kmloverlay.md). Such zones
are a picture on the map: they are not a part of the mission and the route is not checked
against them.

## Sending the mission to the vehicle

The mission button at the top left turns yellow when you change the mission. It is green again
after the mission is sent to the vehicle or saved to a file.

Press the up arrow next to it to send the mission to the vehicle, or the down arrow to load
the mission from the vehicle. Loading replaces the mission on the screen. The arrows are
hidden when the mission is the same in both places.

## Mission menu

Press the mission button to name the mission and to see its objects by type.

![The mission menu](../assets/missionplanner/menu.webp)

The button with three dots opens the tools: change the altitude of all waypoints, reverse
the route, copy the mission to another vehicle, save it to a file or open it from a file.

## Commands from the map

Press the unit button, choose a command and click the map.

![Commands to the vehicle](../assets/missionplanner/commands.webp)

- **Fly here** sends the vehicle to the point.
- **Look here** points the camera at it.
