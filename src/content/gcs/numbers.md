# Numbers panel

Numbers are the small fields with live values in the main window: altitude, speed, engine
RPM, anything the vehicle sends. You choose what to show, and a number can change color and
sound an alert when its value is wrong. Such an alert also gets into the
[warnings panel](warnings.md).

The flight display shows what every flight needs. The numbers are for the rest: the temperature
of the engine, the fuel, the voltage of the payload, whatever matters for your vehicle and your
task.

![The numbers of the instruments and the list of sets](assets/numbers/sets.webp)

## Where they are

| Panel | Place | How to edit |
| --- | --- | --- |
| Instruments | At the top, to the right of the artificial horizon | The **+** button under the numbers |
| Map | At the bottom of the map | The note button to the left of the numbers |
| Video | Over the video picture | **Tune**, **Overlay** in the video menu |

## Adding a number

1. Press the edit button of the panel. The list of sets opens.
2. Click a set, or press **Add set** to make a new one.
3. Press **Add new item**.
4. Choose the value in **Binding**. The **Expression** field is filled in by itself.
5. Enter a short **Title**, such as ALT.
6. Press **Add**, then **Save** or **Select and save**.

![A set of numbers](assets/numbers/set.webp)

Nothing is kept until you save. To change a number, click it in the list. To change the order,
drag the numbers. To delete one, open it and press **Remove**.

## Sets

A set is a list of numbers with a name, for example one for the take-off and one for the
engine check. A panel shows one set at a time. To switch, open another set and press
**Select and save**.

The sets are common for all panels: the same set can be shown at the top and on the map.

Each set is a file `numbers-<name>.json` in the `Preferences` folder of the application. Copy
the file to move the set to another computer.

## Settings of a number

![The settings of a number](assets/numbers/number.webp)

| Setting | What it does |
| --- | --- |
| Binding | The value to show, chosen from the list |
| Expression | The same value as text, or a formula |
| Title | The label next to the value |
| Precision | Digits after the decimal point |
| Advisory | When the condition is true, the number is blue. No alert |
| Warning | When the condition is true, the number is orange, with a sound and a message |
| Alarm | When the condition is true, the number is red, with a sound and a message |
| Visible | On: always shown. Off: shown only while the advisory, the warning or the alarm is active |
| Action | A command to run when the number is clicked |
| Average | Shows the average instead of the current value, for values that jump |
| Average window | How many seconds are averaged, 5 by default |

The three colors on the numbers of the map:

![Warning, alarm and advisory on the map](assets/numbers/colors.webp)

If several conditions are true, the alarm goes first, then the warning, then the advisory.
Warnings and alarms sound only while the vehicle is connected or a flight is replayed. With
**Average** on, the conditions check the average.

## Conditions and formulas

In a condition, `value` is the value of this number. The names of all values are in the
[Mandala](../fw/mandala.md).

| Field | Example | Result |
| --- | --- | --- |
| Alarm | `value<50` | Red when the value is below 50 |
| Warning | `value>30` | Orange when the value is above 30 |
| Expression | `(Math.abs(cmd.rc.roll) + Math.abs(cmd.rc.pitch)) / 2` | One number made of two values |
| Action | `cmd.proc.action=proc_action_reset` | A click resets the current maneuver |

### Example: low altitude alarm

This number appears only when the vehicle is low: orange below 100 m, red below 50 m.

| Setting | Enter |
| --- | --- |
| Binding | `est.pos.agl` |
| Title | AGL |
| Precision | 0 |
| Warning | `value<100` |
| Alarm | `value<50` |
| Visible | Off |

> [!WARNING]
> **Action** sends a real command to the vehicle at the first click, without a question.

## Number tiles

Number tiles are larger numbers at the bottom left of the map, with a chart of the last
minute. They show not only the value but also where it goes, which is useful in test flights.

They are not in version 11.2.33 and will come in one of the next versions.

The chart button opens and hides the tiles. At first they show the altitude, the airspeed and
the vertical speed. A tile has the value with its unit, an arrow with the rate of change, and
the chart. The colors, alerts and actions are the same as for the other numbers.

A tile has four more settings:

| Setting | What it does |
| --- | --- |
| Trend window | The length of the chart in seconds, 60 by default |
| Rate | What the arrow shows instead of the measured change, such as `est.pos.vspeed` for the altitude |
| Rate window | The time the change is measured over, the same as the chart by default |
| Nautical units | Adds a line in knots, feet or nautical miles |
