---
group: Tools
---

# Signals

Signals draws live charts of the selected vehicle: how it rolls, climbs, accelerates and answers
the commands. It is most useful when you tune the autopilot, because you see at once how a change of
a setting changes the flight.

![Signals](../assets/plugins/signals.webp)

Press **Tools**, the dot grid button at the top right, and choose **Signals**. The buttons under the chart switch the pages:

| Page | What it shows |
| --- | --- |
| R, P, Y | Roll, pitch and yaw, the commanded and the real ones |
| Axy, Az | Acceleration: forward and sideways, up and down |
| G | Rotation speed from the gyroscopes |
| Pt | Altitude, climb rate and airspeed |
| Ctr | Control surfaces and the engine |
| RC | Commands of the pilot |
| Usr | Your own values |

Press the button at the top right of the chart to make it run faster or slower, from 0.2x to 4x.

## Your own charts

Press **+** to change what is drawn. The charts are kept in sets, a set has pages, and a page has
one or several charts. Press the button of an open page once more to go to its settings directly.

| Setting | What it does |
| --- | --- |
| Binding | The value to draw |
| Expression | A formula, when you need to calculate something from several values |
| Color | The color of the line |
| Filters | Make a noisy line smoother |
| Warning | A condition. When it is true, the button of the page turns orange |
| Pinned | The page always stays on the screen, above the others |

Press **Save** when you have finished. **Reset to defaults** returns the standard pages.

To look at a flight that is over, use the [Telemetry](telemetrychart.md) window.
