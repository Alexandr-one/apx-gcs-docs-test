---
group: MapView
---

# Traffic

The plugin shows the aircraft that fly around your vehicle and warns when one of them may come too
close. The data comes from the internet: aircraft report their position by radio (this is called
ADS-B), and the open service [adsb.fi](https://adsb.fi) collects it. The plugin asks for new data
every second, no key is needed.

![Aircraft on the map and in the list](../assets/traffic/map.webp)

> [!WARNING]
> Not every aircraft sends its position, and the data may be late or lost. Traffic helps to see
> more, it does not replace watching the sky. The plugin is not in the version 11.2.33, it comes
> with the next one.

## Turn it on

Press **Tools**, the dot grid button at the top right, choose **Traffic** and turn on **Enabled**.
Two new buttons appear next to the terminal button: an airplane opens the list, circles open the
radar.

| Setting | What it does |
| --- | --- |
| Enabled | Turns the plugin on. When it is off, nothing is requested |
| Radius | How far from the vehicle to look for aircraft, 10 to 400 km |
| Airspaces | The country to show airspaces of. They are downloaded once and then work without the internet |
| Alertness | How careful the warnings are, see [Colors](#colors) |
| 3D view | Opens the window with the traffic in 3D |

If the vehicle has no position, the center of the map is used and there are no warnings.

## Colors

The plugin looks 15 minutes ahead. It takes the speed and the direction of the aircraft and of your
vehicle and checks if they can meet.

| Color | What it means |
| --- | --- |
| Red | The aircraft and the vehicle may be in the same place at the same time |
| Yellow | Their ways cross, but at different times. Dangerous if one of them comes earlier or later |
| Light blue, white | No danger is seen |

**Alertness** says how much the aircraft may turn from its way. At 0% everybody flies only straight
and there are almost no warnings. The more it is, the more turns are considered and the more
warnings you get. By default it is 50%.

While your vehicle is on the ground, the plugin warns about aircraft that come to the place where it
stands.

## Map

Point at an aircraft to see its name, type, altitude, speed and distance. Click it to keep this data
on the map, click again to remove it.

## List

First the red aircraft, then the yellow ones, then the others from the nearest. Click a line and the
map moves to this aircraft.

| Column | What it shows |
| --- | --- |
| GNSS | Altitude by satellites |
| BARO | Altitude by air pressure, the one used by air traffic control |
| Dist | Distance from your vehicle |
| Brg | Direction to the aircraft, in degrees |
| Tau | Time left to the dangerous place |

The **km** button at the top changes the units to nautical miles, feet and knots.

## Radar

The radar opens at the top right of the main window, in the place of the terminal.

![Where the radar is](../assets/traffic/window.webp)

Your vehicle is at the bottom and the direction of the flight is up. The numbers show how much
higher or lower the aircraft is, the small arrow next to them shows if it climbs or descends. The
blue arrow is the direction of its flight.

![The radar closer](../assets/traffic/radar.webp)

A dangerous aircraft is a red square or a yellow circle, the others are white. Aircraft on the ground
are not shown.

## 3D view

The same traffic in a separate window. Drag with the mouse to turn it, use the wheel to zoom. Click
an aircraft to see the space it can reach in the next 15 minutes.

![Traffic in 3D](../assets/traffic/3d.webp)

If the heights are hard to see, press **×2** or **×5** at the top right: they are stretched.

## Without the internet

The panel says **OFFLINE** and the plugin tries again every 5 seconds. Airspaces of the countries
opened before are still shown.
