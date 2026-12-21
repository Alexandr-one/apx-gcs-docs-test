# Onboard scripts

A script is a small program of yours that works inside the autopilot. With it you teach the autopilot
to talk to a new device, or add your own rule: *if the battery is low, turn off the camera*. The
firmware is not changed, and a script is easy to replace.

Scripts are written in C++. Ground Control turns the text into a program for the autopilot and sends
it on board, where it runs in the [script module](../fw/script.md).

![From the text to the autopilot](assets/diagrams/script.svg)

## Prepare the computer

The scripts need a compiler that is not a part of Ground Control. Open **Tools**, **Script compiler**
and choose one:

| Compiler | What to do |
| --- | --- |
| System LLVM | The default. Install it with `sudo apt install clang lld`, then restart the program. On macOS: `brew install llvm lld` |
| WASI SDK | Choose it and restart the program. It downloads the compiler from [GitHub](https://github.com/WebAssembly/wasi-sdk) by itself |

If the compiler is in an unusual place, write the path to `clang` in **LLVM path** and restart too. While there is no
compiler, the console says that it is missing. It matters only for scripts, everything else works.

## Write and upload a script

1. Open [Unit Parameters](plugins/parameters.md) and find the script in the settings of the device.
   A click on its value opens the editor.
2. Write the text or load a ready file. The editor shows the errors.
3. Save it and press **Upload**. Without it the script stays on the computer.

Every script begins with this line, it gives access to the values and the ports of the autopilot:

```cpp
#include <apx.h>
```

> [!WARNING]
> A script can control the vehicle. Test it in the [simulation](sim.md) before a real flight.

## Files

Everything is in the folder `Documents/UAVOS/Scripts`. It is filled when Ground Control downloads the
firmware package, so connect to the internet once.

| Folder | What is there |
| --- | --- |
| `examples` | Ready examples. `HelloWorld.cpp` is the simplest, `SerialTest.cpp` works with a port, `MdbTest.cpp` with the values of the vehicle |
| `sysroot` | What a script can use. Begin with the file `include/apx.h` |
| `compiler` | The downloaded WASI SDK |

## Visual Studio Code

A long script is easier to write in [Visual Studio Code](https://code.visualstudio.com/). Turn on
**Use VS Code** in **Script compiler** and save the script to the `Scripts` folder. When you save the
file in VS Code, Ground Control notices it and updates the setting by itself. You only press **Upload**.
