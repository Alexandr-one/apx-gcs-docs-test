---
title: APX Ground Control
description: APX Ground Control is the open-source operator software of the APX Autopilot. Mission planning, live telemetry, vehicle configuration and simulation for Linux and macOS.
landing:
  eyebrow: APX Ground Control
  headline: Plan the mission, fly it, look at it again
  lead: Mission planning, live telemetry, vehicle setup and simulation for the APX Autopilot. Open source and free, for Linux and macOS.
  image: assets/hero-clouds.webp
  focus: 60% 0%
  shot: assets/screens/main.webp
  alt: The main window of APX Ground Control in flight, with the flight instruments, the commands, the messages and a mission on the map
  actions:
    - label: Download
      icon: download
      href: https://github.com/uavos/apx-gcs/releases/latest
    - label: Try it in simulation
      href: sim.md
    - label: Install
      href: install.md
  blocks:
    - type: figures
      items:
        - value: Linux · macOS
          label: Platforms
          note: AppImage and DMG
        - value: LGPL v3
          label: License
          note: the source code is public
        - value: SIL · HIL
          label: Simulation
          note: with the X-Plane flight simulator
        - value: C++ · QML · JS
          label: Plugins
          note: almost every feature is one

    - type: fit
      id: fit
      eyebrow: In two minutes
      title: Is Ground Control what you need?
      yes:
        title: It fits when
        items:
          - '**You operate vehicles with the APX Autopilot.** Ground Control is the ground side of the system: everything the autopilot can do is controlled from it.'
          - '**The station is a Linux or macOS computer,** from a laptop in the field to several workstations on one network.'
          - '**You want your own operator screen.** A plugin can add an instrument, a window or replace the whole main layout.'
          - '**Other software must see the flight.** A built-in HTTP server gives the telemetry and takes commands.'
          - '**Crews train without an aircraft.** One menu item starts the simulator with the vehicle in it.'
      no:
        title: Look at other options when
        items:
          - '**Your autopilot speaks MAVLink.** Ground Control implements the APX protocol; another protocol needs a plugin written for it.'
          - '**The station must run on Windows.** There are no Windows releases.'
          - '**A phone or a tablet is the only station.** Ground Control needs a computer with Linux or macOS.'

    - type: features
      eyebrow: The flight
      title: What the operator works with
      items:
        - eyebrow: Situation
          icon: monitor
          title: The whole flight on one screen
          text: The map with the vehicle and its mission, the flight instruments, the numbers that matter and the list of vehicles on the air. Warnings of the autopilot are read out loud.
          points:
            - Several vehicles on one station
            - Aircraft nearby on the map, in a list and on a radar
            - Video from the onboard camera, with recording
            - Voice messages and alarm sounds
            - Keyboard shortcuts and joysticks for the commands
          image: assets/screens/flight.webp
          alt: The main window in flight with the instruments, the map and the list of the aircraft nearby
        - eyebrow: Planning
          icon: route
          title: Missions drawn on the map
          text: Waypoints, runways, taxiways and points of interest are placed on the map and sent to the vehicle.
          points:
            - Map tiles cached for work without a network
            - Airspaces and geofences from KML and KMZ files
            - Named sites kept between the missions
          image: assets/screens/mission.webp
          alt: A mission on the map with a runway, waypoints and a no-fly zone
          link:
            label: Mission planner
            href: plugins/missionplanner.md
        - eyebrow: Terrain
          icon: mountain
          title: The ground under the route
          text: The elevation map draws the profile of the terrain along the whole mission. A leg that passes too close to the ground is red on the map and on the chart.
          points:
            - Altitude of a waypoint set as a height above the ground
            - Unsafe legs corrected automatically
            - Works from files on the computer, without a network
          image: assets/screens/elevation.webp
          alt: A mission on the map and the terrain chart, a leg that meets a hill is red
          link:
            label: Elevation map
            href: plugins/elevationmap.md
        - eyebrow: 3D view
          icon: layers
          title: The mission above the real terrain
          text: One button turns the map into a 3D view. The satellite picture lies on the relief, the route hangs at its real altitude, and a line drops from every waypoint to the ground under it.
          points:
            - The hills and the valleys around the route as they are
            - The aircraft and its track in the same view
            - Back to the flat map with the same button
          image: assets/screens/terrain3d.webp
          alt: The map in the 3D view, a mission of three waypoints above the hills near an airfield, with lines from the waypoints down to the ground
        - eyebrow: Analysis
          icon: chart-line
          title: Telemetry you can come back to
          text: Every flight is recorded. Open it later, look at the charts and play it back on the same screen the operator saw.
          points:
            - Telemetry charts of any recorded value
            - Flight replay
            - Live signals with filters for tuning
          image: assets/screens/telemetry.webp
          alt: Telemetry charts of a recorded flight
          link:
            label: Telemetry chart
            href: plugins/telemetrychart.md
        - eyebrow: Maintenance
          icon: settings-2
          title: The vehicle is configured from the ground
          text: The parameters of every node are edited in one tree. Firmware, calibration and onboard scripts go the same way.
          points:
            - Parameters of every node of the vehicle
            - Firmware update of the nodes
            - Compass calibration and servo configuration
            - Onboard scripts written, compiled and uploaded
          image: assets/screens/parameters.webp
          alt: The parameters tree of a vehicle
          link:
            label: Parameters
            href: plugins/parameters.md
        - eyebrow: Training
          icon: play
          title: Fly it in the simulator first
          text: Ground Control finds the X-Plane flight simulator, connects to it and starts the simulated autopilot. The mission is flown at the desk before it is flown in the air.
          points:
            - Software in the loop, no hardware needed
            - Hardware in the loop scenarios with external sensors
            - Ready aircraft models for X-Plane on GitHub
          image: assets/screens/simulation.webp
          alt: A simulated flight in Ground Control and the same flight in X-Plane
          link:
            label: Simulation quickstart
            href: sim.md
        - eyebrow: Procedures
          icon: list-checks
          title: Checklists that check themselves
          text: A preflight procedure is a text file. Its steps read the vehicle data and pass by themselves when the condition is met, and every run is recorded.
          image: assets/screens/checklist.webp
          alt: The checklist window at the pitot tube step, with a picture and the buttons
          link:
            label: Checklist
            href: plugins/checklist.md

    - type: tiles
      eyebrow: Integration
      title: Made to be extended
      lead: Ground Control is a small core and a set of plugins. Yours are loaded the same way as ours.
      items:
        - icon: puzzle
          title: Plugins
          text: In C++, QML or JavaScript. A plugin can add a tool or replace the main layout.
        - icon: globe
          title: HTTP server
          text: Other programs read the telemetry and send commands.
        - icon: terminal
          title: Terminal and scripts
          text: Every value and command of the vehicle is available to JavaScript.
        - icon: gamepad-2
          title: Joysticks
          text: Axes, buttons and hats mapped to the controls of the vehicle.
        - icon: cable
          title: Your equipment
          text: Onboard scripts connect payloads, sensors and alternative navigation devices.
        - icon: download
          title: Plugins from GitHub
          text: A third-party plugin is installed by the address of its repository.

    - type: cards
      eyebrow: Documentation
      title: Start here
      items:
        - icon: download
          title: Install
          text: Packages for Linux and macOS and what the system needs.
          href: install.md
        - icon: play
          title: Simulation
          text: The first flight without hardware, step by step.
          href: sim.md
        - icon: puzzle
          title: Plugins
          text: What every plugin does and how to write your own.
          href: plugins.md
        - icon: code-xml
          title: Source code
          text: The repository, the releases and the issues on GitHub.
          href: https://github.com/uavos/apx-gcs

    - type: cta
      title: Need a ground station for your fleet?
      lead: Ground Control comes with the APX Autopilot. Tell us about the vehicle and the mission.
      action:
        label: Contacts
        href: ../contacts.md
---

# Ground Control Software

APX Ground Control Software (`GCS`) is an open-source project, led by [UAVOS](https://www.uavos.com).

The purpose of this application is to manage command and control, mission planning and safety requirements of an unmanned vehicle.
