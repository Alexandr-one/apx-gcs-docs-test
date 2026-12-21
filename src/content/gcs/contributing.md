# Building from the source

You need this to change the program itself, to make a plugin in C++, or to run Ground Control on a
system without a ready package. To just use the program, [download it](install.md).

## What to install

| Tool | Version |
| --- | --- |
| [Qt](https://www.qt.io) | The release is built with 6.12 |
| [CMake](https://cmake.org) | 3.19 or newer |
| [Ninja](https://ninja-build.org), a C++ compiler, git | Any recent |
| Python 3 with `jinja2`, `simplejson`, `pyyaml`, `networkx` | Any recent |
| [GStreamer](https://gstreamer.freedesktop.org) | For the video |

The full list for Linux with the exact names of the packages is in the
[Dockerfile](https://github.com/uavos/apx-gcs/blob/main/Dockerfile). The releases are built with it.

## Build and start

```bash
git clone --recurse-submodules https://github.com/uavos/apx-gcs.git
cd apx-gcs
cmake -B build -G Ninja
cmake --build build
./build/out/bin/gcs
```

The word `--recurse-submodules` is important, without it a part of the code is missing.

To build a version you have, not the newest code, choose its tag before `cmake`:

```bash
git checkout release-11.2.33
git submodule update --init --recursive
```

An AppImage or a DMG, the same as on the download page, is made with
`cmake --build build --target deploy_package`.

### In Docker

On Linux you can take a ready image with all the tools and install nothing:

```bash
docker pull uavos/apx-gcs-linux:latest
make docker-run
```

You get into a terminal inside the image, run the two `cmake` commands there.

## Send your change

1. Make a copy of the repository on GitHub, **Fork**.
2. Make a branch from `main` and change the code. One branch is for one thing.
3. Start the program and check your change, best of all in the [simulation](sim.md).
4. Open a pull request. Write what was wrong and how it works now.

## Report an error

Open [Issues](https://github.com/uavos/apx-gcs/issues) and check whether the error is already there.
In a new one write the version of the program, the system, and what to do to see the error. Attach the
log from `Documents/UAVOS/Logs`.
