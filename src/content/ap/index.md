---
title: Autopilot modules
description: How the APX Autopilot flies. The flight modes of Shiva, the takeoff and the landing, the navigation and the other modules of the firmware, with their settings.
landing:
  eyebrow: APX Autopilot
  headline: Autopilot modules
  lead: The modules of the firmware, the flight modes and the procedures, from the takeoff to the landing. Short reference with a diagram on every page.
  image: assets/photos/clouds.webp
  focus: 60% 0%
  actions:
    - label: Flight modes
      icon: plane
      href: shiva.md
    - label: Landing setup
      href: landing.md
    - label: Navigation
      href: ins.md
  blocks:
    - type: figures
      items:
        - value: '100'
          unit: Hz
          label: Control loop
          note: navigation and regulators
        - value: '8'
          label: Flight modes
          note: from manual to the full mission
        - value: CTOL · VTOL
          label: Vehicles
          note: airplanes, helicopters, hybrids
        - value: CAN
          label: Network
          note: the modules on any node

    - type: text
      eyebrow: In one picture
      title: The loop of the autopilot
      image: assets/photos/configuration.webp
      alt: An airplane with the units of the APX Autopilot, the sensors and the servos around it

    - type: features
      eyebrow: "Shiva: flight control"
      title: What the autopilot does in the air
      lead: Eight flight modes cover the whole flight. The operator picks one, the autopilot does the rest.
      items:
        - eyebrow: Mission
          icon: waypoints
          title: The route flies itself
          text: The mission is drawn in Ground Control and uploaded. WPT flies it point by point, does the actions of the points and lands at the end.
          points:
            - Straight or along the line between the points
            - Altitude, speed, camera and scripts at a point
            - Circles around points of interest
          image: assets/photos/flight-track.webp
          alt: The track of a real flight drawn by the autopilot in the sky
          link:
            label: WPT, mission flight
            href: wpt.md
        - eyebrow: Takeoff and landing
          icon: plane
          title: From the runway back to the runway
          text: Automatic takeoff from a runway, a catapult or a helipad, and an automatic landing with the pattern, the flare and the go-around.
          points:
            - The landing pattern adjusts itself to the height and the wind
            - Parachute landing and vertical landing on a pad
            - One button cancels and goes around
          image: assets/photos/helipad.webp
          alt: An unmanned helicopter over a helipad
          link:
            label: Landing setup
            href: landing.md
        - eyebrow: Vehicles
          icon: helicopter
          title: Airplanes, helicopters, boats
          text: The same firmware flies a fixed wing, a VTOL or a helicopter. Set the type and the performance in shiva.perf, the procedures follow it.
          points:
            - CTOL and VTOL procedures
            - Manual modes for the pilot, EMG and RPV
            - Safety on the link loss and the fall
          image: assets/photos/vtol.webp
          alt: An unmanned helicopter with the APX Autopilot in flight
          link:
            label: Flight modes
            href: shiva.md

    - type: cards
      eyebrow: Every mode
      title: Flight modes and procedures
      lead: Every mode has a page with a picture of the flight, a diagram, its stages and its settings.
      items:
        - icon: gamepad-2
          title: EMG
          text: Manual flight, the sticks straight to the controls.
          href: emg.md
        - icon: gamepad-2
          title: RPV
          text: Manual flight with the attitude held.
          href: rpv.md
        - icon: navigation
          title: UAV
          text: The operator sets the heading, the altitude and the speed.
          href: uav.md
        - icon: waypoints
          title: WPT
          text: The mission, waypoint by waypoint, with actions.
          href: wpt.md
        - icon: compass
          title: STBY
          text: Circling a point or hovering.
          href: stby.md
        - icon: route
          title: TAXI
          text: Moving on the ground along the taxiway.
          href: taxi.md
        - icon: plane
          title: TAKEOFF
          text: From a runway, a catapult or a helipad.
          href: takeoff.md
        - icon: mountain
          title: LANDING
          text: The runway, the pattern, the flare and the go-around.
          href: landing.md
        - icon: monitor
          title: Control panel
          text: Where the operator chooses the mode in Ground Control.
          href: ../gcs/control.md

    - type: tiles
      eyebrow: Inside Shiva
      title: Regulators, mission and safety
      lead: What happens under the flight modes. Each page tells how it works and how to set it.
      items:
        - icon: sliders
          title: Regulators
          text: Roll, pitch, yaw, heading, TECS, engine, taxi, flaps, hover. The order of tuning.
          href: reg.md
        - icon: map
          title: Mission
          text: Waypoints, runways, taxiways, points of interest and their actions.
          href: mission.md
        - icon: shield
          title: Geofence
          text: Flight area and no-fly zones; the vehicle turns away from them.
          href: geofence.md
        - icon: triangle-alert
          title: Safety
          text: Lost link landing, parachute, stall detector.
          href: safety.md
        - icon: gauge
          title: Performance
          text: Speeds, safe altitude, radius, climb and sink of the vehicle.
          href: perf.md
        - icon: activity
          title: Estimators
          text: Airspeed, bearing, slip, ETA and fuel.
          href: estimators.md
    - type: tiles
      eyebrow: Modules
      title: What else is on board
      lead: The other modules of the firmware. Each page says what the module does and how to set it.
      items:
        - icon: compass
          title: INS
          text: Attitude, position, velocity and wind from the sensors.
          href: ins.md
        - icon: activity
          title: Sensors
          text: "IMU, compass, barometer, pitot, GPS: chips, priority, orientation."
          href: sensors.md
        - icon: sliders
          title: Controls
          text: The mixer from the regulators to the servos.
          href: controls.md
        - icon: satellite-dish
          title: ATS
          text: The antenna that follows the vehicle.
          href: ats.md
        - icon: layers
          title: Swarm
          text: Flight in a formation behind a master.
          href: swarm.md
        - icon: terminal
          title: Script
          text: Your own program on board.
          href: script.md
        - icon: radio
          title: Telemetry
          text: What the vehicle sends to the ground.
          href: telemetry.md
        - icon: network
          title: Identity
          text: How the vehicle is known on the air.
          href: identity.md
        - icon: cable
          title: VCP
          text: Serial and CAN ports of the nodes.
          href: vcp.md
        - icon: plug
          title: Protocols
          text: Devices on the ports, turned into values.
          href: protocols.md
        - icon: terminal
          title: Shell
          text: Text commands to the nodes, the gyro check.
          href: shell.md

    - type: features
      layout: grid
      eyebrow: Nodes
      title: The units on the CAN bus
      lead: The autopilot is a set of small units, each with its own processor and firmware. Take the ones the vehicle needs.
      items:
        - icon: cpu
          title: NAV
          text: The navigation computer. IMU, INS and Shiva on one board.
          link:
            label: NAV
            href: nav.md
        - icon: satellite-dish
          title: GPS and CAS
          text: The position from the satellites, the airspeed and the altitude from the pitot tube.
          link:
            label: GPS
            href: gps.md
        - icon: radio
          title: COM
          text: The radio link, the same node on board and on the ground.
          link:
            label: COM
            href: com.md
        - icon: plug
          title: IFC and Servo
          text: The servos, the inputs, the serial devices, the power lines.
          link:
            label: IFC
            href: ifc.md
        - icon: cable
          title: Ghanta
          text: USB to CAN for the bench and the ground station.
          link:
            label: Ghanta
            href: ghanta.md
        - icon: cpu
          title: Boards
          text: AP10, R4, RS1, DLF1 and the others. Processor, sensors and ports of each board.
          link:
            label: Boards
            href: boards.md
        - icon: laptop
          title: SIM
          text: The autopilot as a program, with X-Plane.
          link:
            label: SIM
            href: sim.md

    - type: cta
      title: A question about your vehicle?
      lead: Tell us what it is and how it must fly.
      action:
        label: Contacts
        href: ../contacts.md
---

The autopilot is several units on one CAN network: the sensors, the computers, the radio and
the servos. The modules of the firmware run on them and work as one loop, 100 times a second:

1. **Sensors** on any node measure the rates, accelerations, pressure, GPS position.
2. **[INS](ins.md)** turns them into the attitude, the position, the velocity and the wind.
3. **[Shiva](shiva.md)** runs the procedure of the current flight mode and sets the targets of
   its regulators: the heading, the altitude, the speed.
4. **[Controls](controls.md)** mixes the commands of the regulators into the positions of the
   servos and the throttle.
5. **Ground Control** chooses the mode and sends the commands over the
   [telemetry](telemetry.md) link, and sees everything the vehicle does.
