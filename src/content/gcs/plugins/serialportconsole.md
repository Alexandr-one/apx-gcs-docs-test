---
group: Windows
---

# Serial Port Console

The console shows what a device on board sends to its serial port, and lets you send something back.
Use it to check whether a device is alive and what it answers.

![Serial Port Console](../assets/plugins/console.webp)

## Read the data

1. Press **Windows**, the monitor button at the top right, and choose **Serial Port Console**.
2. In **Port** choose the number of the port of the autopilot, the VCP. The numbers are in the
   [Unit Parameters](parameters.md) window.
3. Press **Read**.

Choose how to show the data: **ASCII** for text, **HEX** for numbers. **Reset** clears the screen.

**Record dump** writes everything to a file in `Documents/UAVOS/Logs/serial`.

## Send a command

Type it in the field at the bottom and press **Send**. Many devices wait for the end of the line, so
turn on **CR** and **LF**, the end of the line, if there is no answer.

To connect the device with its own program on the computer, use [VCP forwarding](vcpforwarding.md).
