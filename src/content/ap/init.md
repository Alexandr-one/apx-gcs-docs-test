---
description: shiva.init sets local variables of the node at power-on, for example the brakes or the ignition, before the node starts to send data.
---

# Init: values at power-on

`shiva.init` gives values to up to 16 variables when the node starts: the parking brake on, the
ignition off. The values are set only in this node and not sent over the network.

![Init](assets/diagrams/init.svg)

## How it works

At power-on Shiva switches the autopilot power `ctr.pwr.ap` on and writes each `bind` with its
`value`. It does this again after the parameters are read, prints *initialized* and then lets the
node send its data. After a reconfiguration (parameters saved without a restart) it does not
write them again.

## Settings

| Setting | Does |
| --- | --- |
| `shiva.init.bind[0…15]` | The variable to set; empty is skipped |
| `shiva.init.value[0…15]` | Its value |

## Shiva on and off

`shiva.mode` switches the whole Shiva module (`off`, `local`, `primary`, `secondary`, `failsafe`,
`auxillary`). With `off` there are no procedures, no geofence, no Guide and no camera. Restart
the node after switching Shiva on.

Source code: `src/modules/shiva/init` in the firmware.
