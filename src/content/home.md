---
title: APX Autopilot
description: APX Autopilot by UAVOS is a flight control system for unmanned vehicles from under 15 kg to 4,000 kg take-off weight. See what it does and whether it fits your vehicle.
landing:
  eyebrow: UAVOS™ flight control
  headline: One autopilot for every vehicle you build
  lead: APX is a complete flight control system for unmanned vehicles from under 15 kg to 4,000 kg take-off weight. Onboard avionics, firmware and open-source ground control software, working as one.
  image: assets/hero-helicopter.webp
  alt: An unmanned helicopter in flight over a snowy hillside
  actions:
    - label: Does it fit my vehicle?
      href: '#fit'
    - label: Ground Control software
      href: gcs/index.md
  blocks:
    - type: figures
      items:
        - value: 100,000+
          label: Flight hours
          note: across all classes of vehicles
        - value: <15 – 4,000
          unit: kg
          label: Take-off weight
        - value: −40 to +60
          unit: °C
          label: Operating temperature
          note: IP67 housings
        - value: '>100'
          unit: km
          label: Telemetry range
          note: line of sight

    - type: fit
      id: fit
      eyebrow: In two minutes
      title: Is APX right for your vehicle?
      lead: An autopilot is chosen for years. Here is where APX is strong and where another system will serve you better.
      yes:
        title: APX fits when
        items:
          - '**You build or convert a vehicle** of almost any layout: airplane, helicopter, multirotor, stratospheric platform, blimp, boat or ground vehicle.'
          - '**The vehicle must not depend on one box.** Several nodes of the same type work in one system, over isolated CAN networks.'
          - '**Your payloads and sensors are your own.** A device with a serial or CAN interface is integrated by a script that runs on board, without waiting for a firmware release.'
          - '**GNSS cannot be trusted.** The autopilot flies and navigates by dead reckoning and accepts third-party navigation sources.'
          - '**You want to test before you fly.** The same firmware runs in software and hardware in the loop simulation.'
          - '**One operator software for the whole fleet,** open source and extended by plugins.'
      no:
        title: Look at other options when
        items:
          - '**You need open-source flight firmware.** The APX firmware is proprietary; it is extended by onboard scripts and the SDK.'
          - '**You want a single-board hobby flight controller.** APX is a set of CAN nodes that is configured and tuned for each airframe.'
          - '**The ground station must run on Windows.** Ground Control is released for Linux and macOS.'

    - type: tiles
      eyebrow: Vehicle types
      title: Supported configurations
      lead: The same hardware and firmware, configured for the vehicle.
      items:
        - icon: plane
          title: Airplanes
          text: Conventional and non-standard layouts, with automatic take-off and landing.
        - icon: helicopter
          title: Helicopters and multirotors
          text: Any rotary-wing VTOL. A helicopter lands by autorotation after an engine failure.
        - icon: sun
          title: Stratospheric platforms
          text: Solar HAPS and high-altitude gliders, formation flight included.
        - icon: cloud
          title: Blimps
          text: Lighter-than-air vehicles.
        - icon: ship
          title: Surface vessels
          text: Unmanned boats.
        - icon: car-front
          title: Ground vehicles
          text: Unmanned cars and other ground platforms.

    - type: features
      layout: grid
      eyebrow: Capabilities
      title: What the autopilot does
      items:
        - icon: navigation
          title: Autonomous from take-off to landing
          text: Take-off, the mission and the landing are flown without a pilot. The operator can override the controls through the telemetry channel.
          points:
            - Automatic take-off and landing
            - Total Energy Control System (TECS) holds speed and altitude
            - Landing after an engine failure, autorotation for helicopters, parachute deployment
            - Wind speed and direction estimated on board
        - icon: shield-check
          title: Redundant by design
          text: Every node has its own microcontroller and talks to the others over CAN. There is no limit on the number of nodes of the same type in one system.
          points:
            - Several nodes of one type in one system
            - Isolated CAN networks as redundancy layers
            - Redundant inertial units and power, onboard watchdogs
        - icon: compass
          title: Navigation without GNSS
          text: The vehicle keeps flying and navigating when the satellite signal is lost or jammed.
          points:
            - Dead-reckoning flight and navigation
            - Attitude solution that compensates linear accelerations without GNSS
            - Interfaces for an external high-precision inertial unit
            - Third-party navigation modules as an additional or the primary source
          link:
            label: Alternative navigation
            href: gcs/altnav.md
        - icon: cable
          title: Open to your equipment
          text: Payloads, sensors and standard avionics are connected through the interface nodes and described by your own scripts.
          points:
            - CAN, RS-232, RS-485, UART, 1-Wire and PWM interfaces
            - Scripts in C++ compiled to WebAssembly run on the nodes
            - A documented payload protocol and an SDK for extensions
          link:
            label: Onboard scripting
            href: gcs/scriptcompiler.md

    - type: cards
      tone: mist
      eyebrow: The system
      title: Three parts that are made for each other
      items:
        - icon: cpu
          meta: On the vehicle
          title: Autopilot
          text: The reference of the firmware. The flight modes, the regulators, the navigation, the nodes on the CAN bus and the parameters of every module.
          href: ap/index.md
        - icon: sliders
          meta: On your airframe
          title: Integration
          text: The manual of the integrator, step by step. Plan the nodes, set the sensors, the servos and the link, try the mission in the simulator and go to the first flights.
          href: fw/index.md
        - icon: monitor
          meta: On the ground
          title: Ground Control
          text: Open-source operator software. Mission planning, telemetry, configuration and simulation.
          href: gcs/index.md

    - type: text
      eyebrow: Architecture
      title: A distributed system
      image: assets/system.webp
      alt: 'The APX system: nodes of the autopilot on the vehicle and the ground control'

    - type: cards
      tone: mist
      fit: contain
      eyebrow: In service
      title: Flying on aircraft of every class
      lead: The same control system flies the UAVOS™ aircraft, from a 16 kg fixed-wing UAS to a 500 kg helicopter and a solar platform in the stratosphere.
      items:
        - image: assets/apusduo.webp
          alt: A solar tandem-wing aircraft in the stratosphere, seen from its own camera
          meta: Stratospheric platform
          title: ApusDuo
          text: Solar-powered high-altitude platform station.
        - image: assets/uvh-500.webp
          alt: The UVH-500 unmanned helicopter
          meta: Helicopter
          title: UVH-500
          text: Unmanned helicopter, 500 kg take-off weight.
        - image: assets/albatross.webp
          alt: The Albatross 2.2 aircraft
          meta: Long endurance
          title: Albatross 2.2
          text: About 20 hours in the air with a 40 kg payload.
        - image: assets/borey.webp
          alt: The Borey fixed-wing aircraft
          meta: Fixed wing
          title: Borey-10
          text: Fixed-wing UAS, 16 kg take-off weight.

    - type: band
      eyebrow: Ground Control
      title: The operator software is open source
      lead: APX Ground Control plans the mission, shows the flight, configures the vehicle and flies it in a simulator first. It is free to download and its source code is public.
      points:
        - Mission planning on the map with terrain elevation
        - Live telemetry, voice warnings and flight replay
        - Parameters and firmware of every node
        - Simulation with the X-Plane flight simulator
        - Plugins in C++, QML and JavaScript
      actions:
        - label: Explore Ground Control
          href: gcs/index.md
        - label: Try it in simulation
          href: gcs/sim.md

    - type: cta
      title: Tell us about your vehicle
      lead: The type, the take-off weight and the mission are enough to start a conversation about the configuration.
      action:
        label: Contacts
        href: contacts.md
---

# Technical Documentation

The [APX Automatic Control System](ap/index.md) provides hardware and flight controls abstraction layer for your *Unmanned Vehicle*, making it able to operate fully autonomous.

The system has distributed architecture, all nodes are linked together through Controller Area Network (CAN) interfaces. There may be several boards of the same type connected to the same system, making multiple levels of [redundancy](https://en.wikipedia.org/wiki/Redundancy_(engineering)) and provide overall scalability of the system.

The Ground Control Software is open source, but the Autopilot firmware is proprietary.
