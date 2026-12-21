# Making a plugin

A plugin adds something to Ground Control: a panel, a window, a tool, a new protocol. The map, the
video and the checklist are plugins too. You can make your own without building the whole program.

To install a ready plugin, see [Plugins](preferences-plugins.md) in Preferences.

## Two kinds

![The way of a plugin into the program](assets/diagrams/plugin.svg)

| | QML | C++ |
| --- | --- | --- |
| What it is | A text file | A library, `.so` on Linux, `.dylib` on macOS |
| Good for | A panel, buttons, showing values | Work with devices, files, a lot of data |
| To build | Nothing | Together with the source of Ground Control |
| Works with | Any version, until something it uses is changed | Only the version it was built for |

Your plugins are in the folder `Documents/UAVOS/Plugins`. The program loads them at the start. If a
plugin has the same name as a built-in one, yours is used.

## A simple plugin in QML

Make the file `Documents/UAVOS/Plugins/HelloPlugin.qml`. The word *Plugin* in the name is needed:

```qml
import QtQuick
import Apx.Common
import Apx.Application

AppPlugin {
    id: plugin
    title: "Hello"
    descr: "My first plugin"
    icon: "airplane"

    sourceComponent: Text {
        color: "white"
        text: "Roll: " + mandala.est.att.roll.text
    }

    uiComponent: "main"
    onConfigure: ui.main.add(plugin, GroundControl.Layout.Main)
}
```

Start the program again. The plugin is placed in the main window and shows the roll of the vehicle.
If it is not there, read the console: the errors with the line numbers are written to it.

The [Signals](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/Tools/Signals) plugin is made the
same way, look into it for a bigger example. Names of icons are on the
[Material Design Icons](https://pictogrammers.com/library/mdi/) site.

## A plugin in C++

1. [Build Ground Control](contributing.md) from the source of the same version you use.
2. Copy a folder of a small plugin in `src/Plugins`, for example
   [Swarm](https://github.com/uavos/apx-gcs/tree/main/src/Plugins/Tools/Swarm), and rename it. The name
   of the folder is the name of the plugin.
3. Add the folder to the `CMakeLists.txt` next to it. In the folder itself one line is enough:

   ```cmake
   apx_plugin()
   ```

4. Describe the plugin in a class:

   ```cpp
   #include <App/PluginInterface.h>

   class HelloPlugin : public PluginInterface
   {
       Q_OBJECT
       Q_PLUGIN_METADATA(IID "com.uavos.gcs.PluginInterface/1.0")
       Q_INTERFACES(PluginInterface)
   public:
       int flags() override { return Feature | Tool; }
       QObject *createControl() override { return new Hello(); }
   };
   ```

5. Build. The library appears in the `plugins` folder of the build, copy it into
   `Documents/UAVOS/Plugins`.

| Flag | What the plugin is |
| --- | --- |
| Feature | An item in the **Tools** menu, `createControl()` returns a [Fact](architecture.md#fact) |
| Widget | A window in the **Windows** menu, `createControl()` returns a Qt widget |
| Tool, System, Map | The group in the list of plugins |

Before loading, the program checks the library in a separate process, so a broken plugin does not stop
the start. A plugin that crashed the program is not loaded again until its file changes.

## Your own main window

The file `Documents/UAVOS/Plugins/main/GroundControl.qml` replaces the whole main window. Take the
[standard one](https://github.com/uavos/apx-gcs/blob/main/src/main/qml/Apx/Application/GroundControl.qml)
and change it.

## Share it through GitHub

A plugin can be published so that others install it from the menu with one button. It is kept as a
GitHub package, `ghcr.io/owner/plugin`:

- the version of the package is the version of Ground Control and the number of your build,
  `v11.2.32.1`;
- inside is a zip file for every system: `Name-linux-x86_64.zip`, `Name-macos-universal.zip`.

The [EMIP](https://github.com/Alexandr-one/emip) plugin is an example. Its repository has the script
that builds and publishes the plugin by itself, copy it and change the name.
