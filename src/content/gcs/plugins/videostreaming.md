---
group: Tools
---

# Video Streaming

This plugin shows the video from the camera of the vehicle, records it and turns the camera. The
video can come over the network or from a camera connected to the computer.

Press **Tools**, the dot grid button at the top right, and choose **Video**. In the window with the video press the button with the sliders at the
bottom right. The **Tune** menu opens:

![Settings of the video](../assets/plugins/video.webp)

## Show the video

1. In **Source** choose how the video comes: URI, RTSP, TCP, UDP or Webcam.
2. Enter the address or the port. They are in the manual of your camera. For UDP choose the codec
   too, H264 or H265.
3. Turn on **Active**.

| Setting | What it does |
| --- | --- |
| Low latency | Shows every frame as soon as it comes. Turn it off if the picture is not smooth |
| Fit to view | How the picture fills the window |
| Overlay | Draws an aim and the position of the camera over the video |
| Controls | Lets you turn the camera with the mouse and zoom with the wheel |
| Tools | Commands of the camera: zoom, focus, shot, mode and others |

What **Controls** and **Tools** can do depends on the camera on board.

## Record and take pictures

The record and the picture buttons appear at the right of the video when it is running.
The files are saved in `Documents/UAVOS/Video` and `Documents/UAVOS/Images`.

Turn on **Record overlay** if the aim and the numbers must be in the file too. It needs more work
from the computer.
