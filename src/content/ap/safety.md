---
description: The safety checks of Shiva and what they do. Link loss and the landing, the emergency recovery system with the parachute, the stall detector, the health flag, which procedures block them, and the settings of shiva.safety.
---

# Safety and emergencies

Shiva watches three things all the time: the link with the ground, the sink rate and the
stability of the flight. The result is the health flag `est.sys.health`: normal, warning (the
link is lost) or critical (an emergency).

## Lost link

![Lost link](assets/diagrams/safety-link.svg)

Every packet from Ground Control, even an empty heartbeat, resets the time without link
`est.sys.ltt`. When it reaches `shiva.safety.datalink.timeout` seconds:

1. The console shows *uplink timeout*, the health becomes warning.
2. With `datalink.action` set to `landing` the vehicle climbs to `datalink.alt` if it is lower,
   and switches to [LANDING](landing.md): *lost link: landing*.

The landing is not started when:

- the procedure blocks it: [TAXI](taxi.md), [TAKEOFF](takeoff.md), [Guide](guide.md);
- the RC is in manual mode;
- the vehicle is not in the air (`cmd.ins.inair`);
- it is already in LANDING.

When the link comes back: *uplink restored*, the health is normal again. The vehicle stays in
LANDING; switch the mode back if you want. A new loss can start the landing again.

The timer starts only after the first packet from the ground since power-on.

## ERS: parachute

![ERS](assets/diagrams/safety-ers.svg)

The emergency recovery system acts when the vehicle falls. When the vertical speed is below
`−ers.vs` for `ers.time` seconds, and the vehicle is not higher than `ers.alt` (if it is set),
the health becomes critical, and Shiva:

- switches the engine power off (`ctr.pwr.eng`) and cuts the engine (`cmd.eng.cut`);
- releases the parachute: `ctr.ers.launch`. The console shows *ERS: launch*.

It happens once. It does not happen when:

- the procedure blocks it: TAXI, TAKEOFF, Guide;
- the ERS block switch `sns.ers.block` is on;
- `ers.vs` is 0.

The altitude and the vertical speed come from the [INS](ins.md). The parachute
[landing](landing.md) releases the parachute by itself, as a stage of the landing.

## Stability

The stability estimator compares the turn rate of the vehicle with the turn rate a coordinated
turn would have at the commanded bank and the present speed. A big difference, more so while
losing energy, means a stall or a spin. The result:

- `est.air.stab`: 0 normal, up to 1;
- `est.air.stall`: ok below 0.5, warning below 0.8, critical above. Changes are printed in the
  console.

The flight mode does not change. The [roll and pitch regulators](reg-tilt.md#stall) use the value:
the ailerons by `shiva.roll.gain.stab`, the elevator down by `shiva.pitch.trim.stab`.

## What is not automatic

- There is no automatic switch to EMG.
- A TERM zone of the [geofence](geofence.md) is only reported.
- The fuel and the endurance estimates do not start any action.

A [script](script.md) can add own rules: it sees all these values.

## Settings

Group `shiva.safety`.

| Setting | Default | Does |
| --- | --- | --- |
| `datalink.timeout`, s | 180 | No link for this time: a warning; 0 is off |
| `datalink.action` | off | `off`, `report` (warning only), `landing` |
| `datalink.alt`, m | 0 | Climb at least to this altitude before the lost link landing; 0: no climb |
| `ers.vs`, m/s | 0 | Sink rate for the engine cut and the parachute; 0 is off |
| `ers.time`, s | 1 | How long the sink rate must last |
| `ers.alt`, m | 0 | No parachute above this altitude; 0: no limit |
| `stab` | 100 | Stability detector: lower is more sensitive; 0 is off |
| `geo` | off | [Geofence](geofence.md) mode |

Source code: `src/modules/shiva/safety` in the firmware.
