# EFIS flight display

EFIS stands for Electronic Flight Instrument System. It is the flight display at the top of the
main window, made like the main screen in the cockpit of an airplane: the horizon is in the
middle, the speed is on the left, the altitude is on the right and the heading is at the top.

One look is enough to see how the vehicle flies now and what it is told to do. All values come
from the vehicle itself, and in a replay from the recorded flight.

![The place of the EFIS in the main window](assets/efis/window.webp)

White is the current value, magenta is the set value, the one the autopilot must reach. When
the magenta mark is level with the white one, the vehicle does what it was told.

## What is where

The blue part is the sky, the orange part is the ground. The mark of the aircraft in the middle
never moves: the horizon turns and shifts behind it, as if you were looking out of the cockpit.

![The elements of the EFIS](assets/efis/efis.webp)

| Element | What it shows |
| --- | --- |
| Airspeed | The speed in the air, in m/s |
| Ground speed | The speed over the ground, in m/s. The number appears when it differs from the airspeed by more than 3 m/s, or is below 10 m/s |
| Altitude | The flight altitude in meters |
| Vertical speed | The needle goes up in a climb and down in a descent, in m/s |
| Heading | Where the nose points, in degrees |
| Turn rate | A white bar between the two marks. The longer it is, the faster the turn |
| Set airspeed, altitude, heading | What the autopilot must hold. A gray number means that this control is off |
| Roll and pitch | The angles of the vehicle, on the arc and on the ladder in the middle |
| Slip | The lower mark moves aside when the vehicle flies sideways to the air |
| Steering bars | The roll and pitch the autopilot asks for. Magenta when the control is on, gray when it is off |
| Flight mode | The current mode, such as EMG, UAV or LANDING |
| Link state | DISCONNECTED when no data comes. When there is data, the name of the vehicle is here |
| Throttle | The throttle in percent. Blue: set by hand. Red: cut. Yellow: the engine control is off |

Engine RPM and battery voltage appear next to the throttle when the vehicle sends them. An
arrow at the bottom right shows the wind and its speed.

## Messages

Short words appear on the display only when there is something to say. White is information,
yellow is a warning, blinking red is a failure. Here all of them are shown at once:

![All messages of the EFIS](assets/efis/messages.webp)

To see this on your screen, open [Preferences](preferences.md) and turn on **Highlight instruments** in the
**Graphics** section. It is only a preview: the colors do not mean real failures. The switch
goes off when the program is restarted.

| Message | What it is about |
| --- | --- |
| FLAPS, BRAKE, ABR | Flaps, brakes and airbrakes are in use, in percent |
| ERS, REL | The rescue system is launched, released |
| ENG, PYLD | The engine power is off, the payload power is on |
| HOVER, TECS | Hover control, the balance between speed and altitude control |
| MAG | Magnetometer |
| PH | Pitot heater |
| Vs, Vm, Vp, V | Voltage of the servos, the engine controller, the payload and the system |
| AT, RT | Temperature of the air outside and inside |
| EMI | Interference with the GPS signal |
| GPS, LPS | Satellites used / visible, global and local position |
| STALL | The vehicle is close to a stall |
| INS, ATT, POS, GYRO, ACC | Navigation: the system itself, attitude, position, gyroscopes, accelerometers |
| BAT | Battery |
| RC | Manual control is on |
| TAS, PITOT, BARO | Airspeed and pressure sensors |
| AIR | The autopilot does not consider the vehicle to be flying |
| AT REST | The vehicle does not move |
| MSL, LD | Altitude of the home point above the sea, glide ratio |

Hold the mouse over an element to see its full name.

## Control with the mouse

The scales are also controls.

| Where | What happens |
| --- | --- |
| Airspeed scale | A click in the upper half adds 1 m/s to the set airspeed, in the lower half takes 1 m/s away |
| Altitude scale | The same for the set altitude: by 1 m below 100 m, by 10 m below 800 m, by 100 m above |
| Heading scale | A click on the right or left half turns the set heading by 15°. While the vehicle follows a line, it moves the line by 1 m |
| Horizon | Drag to steer the roll and pitch by hand. Release the button to stop |
| Vertical speed scale | A click, a drag or the wheel changes the manual throttle |

> [!WARNING]
> These are real commands. They go to the vehicle at once, without a question.
