---
group: Windows
---

# EKF Status

The autopilot finds the position, the speed and the attitude of the vehicle from many sensors at
once. The part that puts them together is the *extended Kalman filter*, EKF. This window shows
which sensors the filter uses now and what is wrong with them.

Press **Windows**, the monitor button at the top right, and choose **EKF Status**.

![EKF Status](../assets/plugins/ekf.webp)

| Part | What it shows |
| --- | --- |
| Filter control status | What the filter uses and knows now: the compass, GPS, the barometer, the wind, whether the vehicle is in the air |
| Fault status | Problems with the data. In normal flight nothing is lit here |
| Event status | What has happened: GPS has passed the checks, the position or the height was reset |

Green is normal, yellow needs attention, red is a fault. A grey line is off now.

## Catch a short problem

A problem can appear for a second and go away. Press **HOLD** before you start to watch. When
anything changes, the window marks the line, the button turns into **ALARM** and the sound repeats
every 3 seconds. Press the button to stop it.

Some autopilots have three filters working together. Switch **STD** to **EXT** to see all of them:
L is the left one, C is the center, R is the right.
