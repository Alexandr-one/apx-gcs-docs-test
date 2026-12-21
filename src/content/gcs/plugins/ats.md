---
group: Tools
---

# ATS

ATS is the *antenna tracking system*. A directional antenna on the ground reaches far, but it must
always look at the vehicle. This plugin tells the antenna where the vehicle is, and the antenna
turns after it. You need a ground station with a rotating antenna for it.

![ATS menu](../assets/plugins/ats.webp)

![How ATS works](../assets/diagrams/ats.svg)

## Turn it on

1. Press **Tools**, the dot grid button at the top right, and choose **ATS**.
2. In **Unit** choose the vehicle to follow. *ACTIVE* means the one that is selected now.
3. Turn on **Enable**.

When you turn **Enable** off, all the antennas stop following.

## Several antennas

Open **ATS units** to see the ground stations. Each one has its own mode:

| Mode | What the antenna does |
| --- | --- |
| AUTO | Follows the vehicle. When you select this ground station, it switches to manual |
| TRACK | Always follows the vehicle |
| MANUAL | Does not follow, you turn it yourself |

The **RSSI** window of a station shows where the antenna looks and how strong the signal is. While
the antenna turns, a map of the signal is drawn. **Go to Max** turns the antenna to the place where
the signal was the strongest.

## The beam on the map

In **Overlay** turn on **Show beam** to see on the map where the antenna looks. **Beam distance**
is the length of the beam, 30 km by default.
