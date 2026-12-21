# Installation

Ground Control is free and works on Linux and macOS. There is one file to download, and nothing else
is needed for the first start. The program itself works without the internet, only the maps and the
updates need it.

| System | What you need | File |
| --- | --- | --- |
| Linux | A 64-bit PC (x86_64) with a recent system. The package is built on Ubuntu 26.04 | [AppImage, 83 MB](https://github.com/uavos/apx-gcs/releases/latest) |
| macOS | macOS 12 or newer, Apple or Intel processor | [DMG, 104 MB](https://github.com/uavos/apx-gcs/releases/latest) |

There is no version for Windows.

## Linux

![Four steps on Linux](assets/diagrams/install.svg)

1. Download the file that ends with `.AppImage`.
2. Allow it to run: right click on the file, **Properties**, turn on **Executable as Program**. The
   same in a terminal, in the folder with the file:

   ```bash
   chmod +x APX_Ground_Control-*.AppImage
   ```

3. Start it with a double click.
4. Press the menu button at the right end of the row of buttons above the map, then **Application**,
   **Install application**. The program copies itself into the `Applications` folder in your home folder, appears among the other
   programs of the system and starts again from there.

If nothing happens after a double click, the system may have no FUSE, which every AppImage needs.
How to install it is written [here](https://github.com/AppImage/AppImageKit/wiki/FUSE).

### Access to the radio modem

Linux does not let every user work with serial ports. If the vehicle is connected through a USB
modem, run these commands once and restart the computer:

```bash
sudo usermod -aG dialout $USER
sudo apt remove modemmanager
```

The first one gives you the access. The second one removes a service for mobile internet, which can
take the modem for itself. Do not remove it if you use a SIM card in this computer.

### Video

If the [video](plugins/videostreaming.md) from the camera does not appear, install the video
libraries:

```bash
sudo apt install gstreamer1.0-plugins-bad gstreamer1.0-libav
```

## macOS

1. Download the file that ends with `.dmg` and open it.
2. Drag the program to the **Applications** folder.
3. Start it from there.

## After the first start

1. Choose the [language](preferences-language.md) in **Preferences**.
2. Connect the vehicle: [Datalink connection](datalink.md).
3. No vehicle yet? Try the program with the [Simulation](sim.md).

Everything you make in the program is kept in `Documents/UAVOS`: missions, flight records,
settings. Copy this folder to move to another computer.

## Updates

The program tells you when there is a new version. How to install it is on the
[Application updates](plugins/appupdate.md) page, and what has changed is in
[What's new](whatsnew-11-2-33.md).

The old version 10, for vehicles with firmware 10 and below, is kept
[here](https://drive.google.com/drive/folders/1GEVWtF4XueCrVSYZj6rxiJNdCmD3dZPv). It is not updated.
