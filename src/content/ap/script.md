---
description: The script module runs your C++ program, compiled to WASM, inside a node. How a script starts, what calls it, what it can do, its parameters.
---

# Script: onboard programs

A script is a small C++ program that runs inside a node: a protocol of a new device, a safety rule,
a custom control. How to write and compile it: [Onboard scripts](../gcs/scriptcompiler.md).

![How a script works on the node](assets/diagrams/script.svg)

`main()` runs once when the script starts and registers the handlers. After that the script only
runs when an event calls one of them.

```cpp
#include <apx.h>

using alt = Mandala<mandala::cmd::nav::pos::altitude>;

int main()
{
    alt("on_alt");                            // on change
    schedule_periodic(task("on_tick"), 1000); // every 1 s
    task("drop");                             // by vmexec
    return 0;
}

EXPORT void on_alt()  { printf("alt: %.1f", alt::value()); }
EXPORT void on_tick() { /* ... */ }
EXPORT void drop()    { /* ... */ }
```

## Start and stop

| When | What happens |
| --- | --- |
| Power-up, `script.mode` = `auto` | Starts after 1 s |
| `script.mode` = `manual` | Starts only by the **Start** command |
| New script uploaded | The old one stops; with `auto` the new one starts |
| **Stop**, **Restart** | Commands of the node in Ground Control |

## Parameters

Group `script` of the node.

| Parameter | Meaning |
| --- | --- |
| `mode` | `auto`: start at power-up; `manual`: by command |
| `code` | The compiled script and its source; opens the editor |
| `start`, `stop`, `restart` | Commands |

## Call a handler by name

`cmd.script.vmexec` with the name of a handler registered by `task("name")`:

- terminal of Ground Control: `vmexec("drop")`;
- waypoint action **Script** with the name `drop`.

## Nodes

NAV R4, IFC R4, IFC R41, IFC AP10, IFC SWMF1, COM AP10, COM DLF1, COM DLH1, Ghanta RS1.
Each node runs its own script. The status of the node shows the script title, its size and
`running` or `stopped`.

Source code: `src/modules/script` in the firmware; examples in
`src/modules/script/wasm/sdk/apx-nodes-sdk/examples`.
