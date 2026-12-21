---
group: Tools
---

# Swarm

Swarm makes several vehicles fly after one of them, the master. You control only the master, and the
ground control passes its flight commands to all the others.

![How Swarm works](../assets/diagrams/swarm.svg)

## Turn it on

1. Connect all the vehicles and check that they are in the list of vehicles.
2. Press **Tools**, the dot grid button at the top right, and choose **Swarm**.
3. In **Unit Callsign** enter the name of the master.
4. Turn on **Enable**.

Twice a second the plugin takes the airspeed, the altitude and the direction the master is told to
fly, adds the place where the master is now, and sends all this to the other vehicles.

> [!WARNING]
> The commands go to every connected vehicle, not only to the ones you want in the swarm. The
> autopilots must be set up to fly in a swarm. Try it in the [simulator](simulator.md) first.
