---
group: Windows
---

# Parameters Window

The configuration of the vehicle. The window shows every node of the selected vehicle as a
tree of its parameters and is the place where they are changed, uploaded, saved and
restored. In the application the window is called **Unit Parameters**.

Use it to:

- read the configuration of the nodes from the vehicle and change it;
- keep configurations: every one read or written is stored and can be loaded again;
- move a configuration to another vehicle or to another computer as a file;
- run the service commands of a node: reboot, firmware update, the commands of its hardware.

## The window

The window is opened by its button in the launcher of the main window and remembers
whether it was open. It always shows the vehicle selected in the fleet; its name is
printed under the tool bar.

| Part | What |
| --- | --- |
| Tool bar | The actions for the whole vehicle, see below |
| Search field | Filters the tree: only the nodes and parameters that match stay visible |
| Tree | The nodes of the vehicle; under a node its parameters in groups, as the firmware of the node defines them |

A node line shows the name of the node and its label; `NO CONFIG` there means that the
node has no configuration and must be set up.

## Tool bar

| Button | Action |
| --- | --- |
| Upload | Sends the modified values to the vehicle. Nothing is changed on board before it |
| Search | Downloads the list of the nodes and their parameters from the vehicle |
| Reload | Clears the list and downloads everything again |
| Stop | Stops the data requests in progress |
| Clear | Removes all nodes from the list |
| Unit Parameters (database) | Opens the list of the configurations stored for vehicles, to load one |
| Share | Exports the configuration to a file or imports one |
| Revert | Undoes the changes: of the selected parameters, or of everything when nothing is selected |
| Restore defaults | Sets the default values: of the selected parameters, or of everything when nothing is selected |

## Changing a parameter

1. Find the parameter: open the node and the group, or type a part of its name in the
   search field.
2. Click the value and enter a new one. The editor depends on the parameter:

   | Parameter | Editor |
   | --- | --- |
   | A choice of named values, a switch | A list of the values |
   | A number | A field with the limits and the units of the parameter |
   | A Mandala variable | A button that opens the variable browser |
   | An array | A button that opens a table of all its elements |
   | A script | A button that opens the script editor |

3. A changed value is highlighted and the node is marked as modified. Check the changes,
   then press **Upload**.

Until the upload the changes exist in the window only: **Revert** returns the values the
vehicle has.

The right click menu of the tree has **Restore defaults** and, when the selection is
modified, **Revert**, both for the selected lines.

## Stored configurations

The Ground Control keeps the configurations in its database by itself: the configuration
of a node is stored every time it is downloaded from the vehicle and every time it is
uploaded. Nothing has to be saved by hand.

| Where | What it loads |
| --- | --- |
| **Unit Parameters** in the tool bar | A stored configuration of a whole vehicle, chosen from a list with a search |
| Right click on a node → **Node Backups** | One of the stored configurations of this node, the last 30 are listed |
| Right click on a node → **Restore recent** | The most recent stored configuration of this node |

A loaded configuration only fills the window, as if the values were typed in: look at what
has changed and press **Upload** to send it to the vehicle.

## Files

**Share** exports the configuration of the vehicle to `Documents/UAVOS/Configs` and imports
it from there.

| File | Content |
| --- | --- |
| `*.unit` | The configuration of all nodes of a vehicle, JSON |
| `*.nodes` | A configuration saved by the old versions of the Ground Control, import only |

An imported file is put into the database; the nodes of the selected vehicle it matches get
its values. The messages of the import tell how many nodes were configured and which were
missing or extra. The default name of an exported file is made of the name of the vehicle
and the title of its configuration.

## Node commands

The right click menu of a node holds its tools. With several nodes selected a command is
sent to all of them, and the menu shows the nodes a command applies to.

| Menu | Action |
| --- | --- |
| Node Backups, Restore recent | The stored configurations of the node, see above |
| Commands | The hardware commands the firmware of the node offers |
| Maintenance → Updates → Firmware | Updates the firmware of the node |
| Maintenance → Updates → Loader | Updates the loader of the node |
| Maintenance → Reboot node | Resets the node |

The firmware files themselves are managed by the *Firmware Loader* plugin.

> [!WARNING]
> A reboot and a firmware update stop the node. Do not use them on a vehicle in flight.

## For developers

The plugin is a Qt Widgets window (`NodesFrame`) around `FactTreeWidget`, the tree view of
facts from [`src/lib/ApxGcs/TreeModel`](https://github.com/uavos/apx-gcs/tree/main/src/lib/ApxGcs/TreeModel), with the nodes of
the vehicle as its root.

The data is in `apx.fleet.current.nodes`: the actions `upload`, `search`, `reload`, `stop`
and `clear`, then a fact for every node with its fields and `tools`. The code is in
[`src/lib/ApxGcs/Nodes`](https://github.com/uavos/apx-gcs/tree/main/src/lib/ApxGcs/Nodes); the stored configurations are handled
by `UnitStorage` and `NodeStorage`, the files by `UnitShare`.
