---
group: System
---

# Firmware Loader

The autopilot and the other [APX devices](../../hw/index.md) on board run their own program, the
firmware. The Firmware Loader writes a new version of it to a device, over the usual
connection with the vehicle. No other programs are needed.

You do not have to look for the files. After the start the ground control checks the
[firmware releases](https://github.com/uavos/apx-ap/releases) on GitHub and downloads the latest
package into `Documents/UAVOS/Firmware`.

> [!WARNING]
> Update the firmware on the ground only, with the engine off and a charged battery. Do not turn
> off the power or break the connection until the update is finished.

## Update a device

First export the configuration of the vehicle to a file, so that you can return to it. Then press
the puzzle button next to the name of the vehicle, the list of its devices opens.

![The way to the firmware update of a device](../assets/firmwareloader/path.webp)

The update starts at once and the *Firmware loader* page opens with its progress. **Updates** is
active only when the vehicle is connected.

| Item | What it updates |
| --- | --- |
| Firmware | The program of the device. This is the one you usually need |
| Loader | The small program that starts the device and receives the firmware. Update it only when the release notes ask for it |

If you choose several devices, they wait in the queue and are updated one after another. If one of
them fails, the queue is cleared: check the connection and start again.

## The Firmware loader page

Press **Tools**, the dot grid button at the top right, and choose **Firmware loader**.

| Item | What it does |
| --- | --- |
| Queue | The devices that are being updated or wait for it |
| Available | The devices the program has found |
| Stop | Stops the update and clears the queue |
| Tools, **Initialize** | Writes the firmware to a new or empty device through a serial port |
| Tools, **Format** | Writes the firmware of another type to a connected device |

**Initialize** is for a device that does not answer in the usual way. It uses the
[loader built into the STM32 chip](https://www.st.com/resource/en/application_note/cd00264342-usart-protocol-used-in-the-stm32-bootloader-stmicroelectronics.pdf).
Choose the type of the device, its hardware, **LOADER** or **FIRMWARE** and the port, then press
**Start**. With **Continuous** on it goes on until you press **Stop**, which is handy for several
devices in a row.

With **Format** check the type and the hardware twice: a device with the wrong firmware stops
working.
