/**
 * VENT-STEAM BELLOWS — Multi-Level Engine (Level 1 & Level 2)
 * Organized with a data-driven LEVELS registry and modular entity classes
 * so Levels 3–10 can be added later without restructuring the codebase.
 */

(() => {
  "use strict";

  // =========================================================================
  // LEVEL REGISTRY (Levels 1 & 2 — Levels 3–10 Extension Point)
  // =========================================================================
  const LEVELS = {
    1: {
      id: 1,
      mode: "forge",
      name: "Twin Forge Vents",
      targetTemp: 550,
      maxTemp: 1000,
      initialTemp: 640,
      holdDurationRequired: 30, // seconds both hearths must maintain >= targetTemp
      holdGraceSeconds: 0.6,
      baseCoolingRate: 24, // °C per second
      initialPressure: 38,
      maxPressure: 100,
      pressureDecayRate: 8.5, // PSI per second
      playerSpawn: { x: 460, y: 425 },
      walkBounds: { minX: 90, maxX: 1030, minY: 270, maxY: 565 },
      hearths: [
        {
          id: "west",
          label: "WEST HEARTH",
          x: 255,
          y: 235,
          bellowsX: 355,
          bellowsY: 420,
          bellowsSide: "left",
          linkedBatteryIndex: 0
        },
        {
          id: "east",
          label: "EAST HEARTH",
          x: 865,
          y: 235,
          bellowsX: 765,
          bellowsY: 420,
          bellowsSide: "right",
          linkedBatteryIndex: 1
        }
      ],
      geysers: [
        {
          id: "geyser-west",
          x: 150,
          y: 445,
          cyclePeriod: 11,
          simmerDuration: 4,
          rumbleDuration: 2,
          eruptionDuration: 5,
          phaseOffset: 0,
          linkedBatteryIndex: 0
        },
        {
          id: "geyser-east",
          x: 970,
          y: 445,
          cyclePeriod: 11,
          simmerDuration: 4,
          rumbleDuration: 2,
          eruptionDuration: 5,
          phaseOffset: 5.5,
          linkedBatteryIndex: 1
        }
      ],
      batteries: [
        { id: "cell-a", label: "CELL A", x: 115, y: 295, initialCharge: 78 },
        { id: "cell-b", label: "CELL B", x: 1005, y: 295, initialCharge: 78 }
      ]
    },

    2: {
      id: 2,
      mode: "cryo",
      name: "Frozen Geyser Challenge",
      difficulty: "Medium",
      timeLimit: 60, // seconds
      initialHealth: 100,
      initialPressure: 62,
      maxPressure: 100,
      optimalMinPressure: 45,
      optimalMaxPressure: 85,
      criticalLowPressure: 5,
      pressureDecayRate: 3.6, // base PSI/s
      leakDrainRate: 3.0, // additional PSI/s per active leak
      stabilizeRequired: 6.0, // hold optimal pressure once all 3 chambers activate
      playerSpawn: { x: 560, y: 468 },
      walkBounds: { minX: 75, maxX: 1045, minY: 185, maxY: 575 },
      chambers: [
        { id: "ch-west", label: "WEST CHAMBER", x: 205, y: 245, bellowsX: 255, bellowsY: 332 },
        { id: "ch-apex", label: "APEX CHAMBER", x: 560, y: 175, bellowsX: 560, bellowsY: 262 },
        { id: "ch-east", label: "EAST CHAMBER", x: 915, y: 245, bellowsX: 865, bellowsY: 332 }
      ],
      valves: [
        { id: "valve-a", label: "VALVE A", x: 315, y: 505 },
        { id: "valve-b", label: "VALVE B", x: 560, y: 535 },
        { id: "valve-c", label: "VALVE C", x: 805, y: 505 }
      ],
      iceObstacles: [
        { id: "ice-1", x: 340, y: 310, vx: 130, vy: 0, minX: 250, maxX: 495, minY: 310, maxY: 310, radius: 22 },
        { id: "ice-2", x: 780, y: 310, vx: -130, vy: 0, minX: 625, maxX: 870, minY: 310, maxY: 310, radius: 22 },
        { id: "ice-3", x: 320, y: 412, vx: 155, vy: 0, minX: 170, maxX: 650, minY: 412, maxY: 412, radius: 23 },
        { id: "ice-4", x: 800, y: 412, vx: -155, vy: 0, minX: 470, maxX: 950, minY: 412, maxY: 412, radius: 23 }
      ],
      energySpawnPoints: [
        { x: 140, y: 375 },
        { x: 980, y: 375 },
        { x: 405, y: 245 },
        { x: 715, y: 245 },
        { x: 560, y: 365 }
      ],
      geysers: [
        {
          id: "cryo-geyser-west",
          x: 135,
          y: 495,
          cyclePeriod: 9,
          simmerDuration: 3,
          rumbleDuration: 2,
          eruptionDuration: 4,
          phaseOffset: 0,
          linkedBatteryIndex: -1
        },
        {
          id: "cryo-geyser-east",
          x: 985,
          y: 495,
          cyclePeriod: 9,
          simmerDuration: 3,
          rumbleDuration: 2,
          eruptionDuration: 4,
          phaseOffset: 4.5,
          linkedBatteryIndex: -1
        }
      ]
    },

    3: {
      id: 3,
      mode: "geyser",
      name: "Geyser Bellows",
      difficulty: "Medium",
      initialPressure: 36,
      maxPressure: 100,
      targetMinPressure: 50,
      targetMaxPressure: 78,
      pressureDecayRate: 3.4,
      geyserChargeRate: 9.5, // % per second when pressure is in target 50–78 PSI
      playerSpawn: { x: 250, y: 425 },
      walkBounds: { minX: 90, maxX: 1030, minY: 235, maxY: 565 },
      bellowsPos: { x: 315, y: 425 },
      geyserPos: { x: 855, y: 395 },
      reliefValvePos: { x: 580, y: 520 },
      shutter: { x: 580, y: 405, openDuration: 3.6, closedDuration: 1.9 },
      obstacles: [
        { id: "crust-1", x: 465, y: 300, vx: 0, vy: 115, minX: 465, maxX: 465, minY: 255, maxY: 485, radius: 21 },
        { id: "crust-2", x: 705, y: 485, vx: 0, vy: -115, minX: 705, maxX: 705, minY: 255, maxY: 485, radius: 21 }
      ],
      crystalSpawnPoints: [
        { x: 455, y: 515 },
        { x: 705, y: 295 },
        { x: 580, y: 275 },
        { x: 180, y: 305 }
      ]
    },

    4: {
      id: 4,
      mode: "split_steam",
      name: "Split Steam Path",
      difficulty: "Medium",
      holdStyleBellows: true,
      hasDash: false,
      timeLimit: 110,
      initialHealth: 100,
      initialPressure: 44,
      maxPressure: 100,
      targetMinPressure: 46,
      targetMaxPressure: 82,
      pressureDecayRate: 3.1,
      targetChargeRate: 8.5,
      playerSpawn: { x: 185, y: 495 },
      walkBounds: { minX: 75, maxX: 1045, minY: 195, maxY: 570 },
      bellowsPos: { x: 185, y: 405 },
      splitterPos: { x: 390, y: 405 },
      reliefValvePos: { x: 390, y: 525 },
      targets: [
        {
          id: "north-vent",
          label: "NORTH VENT",
          x: 905,
          y: 265,
          shutter: { x: 645, y: 315, openDuration: 2.7, closedDuration: 1.7, phaseOffset: 0 }
        },
        {
          id: "south-vent",
          label: "SOUTH VENT",
          x: 905,
          y: 500,
          shutter: { x: 645, y: 475, openDuration: 2.5, closedDuration: 1.8, phaseOffset: 2.0 }
        }
      ],
      obstacles: [
        { id: "l4-crust-1", x: 525, y: 260, vx: 0, vy: 135, minX: 525, maxX: 525, minY: 225, maxY: 525, radius: 21 },
        { id: "l4-crust-2", x: 775, y: 515, vx: 0, vy: -145, minX: 775, maxX: 775, minY: 225, maxY: 525, radius: 21 }
      ],
      crystalSpawnPoints: [
        { x: 295, y: 265 },
        { x: 645, y: 395 },
        { x: 775, y: 255 },
        { x: 525, y: 525 }
      ],
      briefingSubtitle: "Route pressurized steam through a Y-junction diverter to charge both North and South Vents through tighter timed shutters.",
      briefingTips: [
        { icon: "🔀", title: "Control the Steam Splitter", text: "Step on or press E / Click the Diverter to switch between SPLIT (50/50), UPPER, or LOWER path." },
        { icon: "🚧", title: "Tighter Shutter Timing", text: "Hold & release Space/Mouse at the Bellows when the routed path's shutter is OPEN." },
        { icon: "🎯", title: "Charge Both Targets to 100%", text: "Keep pressure in 46–82 PSI, use the Relief Valve if too high, and dodge moving crusts." }
      ],
      scienceTakeaway: "Dividing pneumatic flow across parallel branches splits pressure and energy rate—routing flow selectively lets engineers match changing valve states."
    },

    5: {
      id: 5,
      mode: "battery_forge",
      name: "Battery Challenge",
      difficulty: "Medium",
      holdStyleBellows: false,
      hasDash: true,
      initialHealth: 100,
      initialPressure: 52,
      maxPressure: 100,
      targetMinPressure: 44,
      targetMaxPressure: 84,
      pressureDecayRate: 4.0,
      targetTemp: 520,
      maxTemp: 1000,
      initialTemp: 625,
      baseCoolingRate: 21,
      holdDurationRequired: 26,
      holdGraceSeconds: 1.0,
      playerSpawn: { x: 560, y: 455 },
      walkBounds: { minX: 75, maxX: 1045, minY: 240, maxY: 570 },
      hearths: [
        { id: "west-f", label: "WEST FURNACE", x: 270, y: 235, bellowsX: 365, bellowsY: 410, linkedBatteryIndex: 0 },
        { id: "east-f", label: "EAST FURNACE", x: 850, y: 235, bellowsX: 755, bellowsY: 410, linkedBatteryIndex: 1 }
      ],
      batteries: [
        { id: "cell-a", label: "CELL A", x: 120, y: 295, initialCharge: 85 },
        { id: "cell-b", label: "CELL B", x: 1000, y: 295, initialCharge: 85 }
      ],
      geysers: [
        { id: "l5-geyser-w", x: 145, y: 485, cyclePeriod: 9, simmerDuration: 2.5, rumbleDuration: 2, eruptionDuration: 4.5, phaseOffset: 0, linkedBatteryIndex: 0 },
        { id: "l5-geyser-e", x: 975, y: 485, cyclePeriod: 9, simmerDuration: 2.5, rumbleDuration: 2, eruptionDuration: 4.5, phaseOffset: 4.5, linkedBatteryIndex: 1 }
      ],
      obstacles: [
        { id: "l5-slag-1", x: 470, y: 315, vx: 145, vy: 0, minX: 390, maxX: 730, minY: 315, maxY: 315, radius: 20 },
        { id: "l5-slag-2", x: 650, y: 500, vx: -155, vy: 0, minX: 350, maxX: 770, minY: 500, maxY: 500, radius: 20 }
      ],
      crystalSpawnPoints: [
        { x: 560, y: 275 },
        { x: 560, y: 410 },
        { x: 265, y: 525 },
        { x: 855, y: 525 }
      ],
      briefingSubtitle: "Manage dual steam batteries (Cell A & B) while using high-speed steam dashes to keep both furnaces pressurized and burning.",
      briefingTips: [
        { icon: "⚡", title: "High-Speed Dash (Hold Shift)", text: "Hold Shift while moving to dash fast across the forge—dashing drains Cell A & B energy!" },
        { icon: "🌋", title: "Recharge at Geysers & Cells", text: "Stand near erupting West & East Geysers or grab Energy Nodes to recharge your batteries." },
        { icon: "🔥", title: "Maintain Furnace Pressure", text: "Keep manifold pressure 44–84 PSI and both furnaces ≥ 520°C for 26 continuous seconds." }
      ],
      scienceTakeaway: "Stored chemical or pneumatic energy trades capacity for high-power bursts—balancing recharge cycles with consumption keeps systems running continuously."
    },

    6: {
      id: 6,
      mode: "geyser_timing",
      name: "Geyser Timing",
      difficulty: "Hard",
      holdStyleBellows: true,
      hasDash: false,
      timeLimit: 100,
      initialHealth: 100,
      initialPressure: 40,
      maxPressure: 100,
      targetMinPressure: 50,
      targetMaxPressure: 78,
      pressureDecayRate: 3.6,
      geyserChargeRate: 11.0,
      playerSpawn: { x: 185, y: 505 },
      walkBounds: { minX: 75, maxX: 1045, minY: 205, maxY: 570 },
      bellowsPos: { x: 185, y: 405 },
      geyserPos: { x: 905, y: 395 },
      reliefValvePos: { x: 560, y: 525 },
      shutter: { x: 560, y: 395, openDuration: 2.8, closedDuration: 2.0, phaseOffset: 0 },
      eruptionVents: [
        { id: "ev-1", x: 365, y: 340, radius: 52, cyclePeriod: 6.2, safeDuration: 2.6, warnDuration: 1.5, eruptDuration: 2.1, phaseOffset: 0 },
        { id: "ev-2", x: 365, y: 495, radius: 52, cyclePeriod: 6.2, safeDuration: 2.6, warnDuration: 1.5, eruptDuration: 2.1, phaseOffset: 3.1 },
        { id: "ev-3", x: 560, y: 280, radius: 54, cyclePeriod: 6.0, safeDuration: 2.5, warnDuration: 1.5, eruptDuration: 2.0, phaseOffset: 1.5 },
        { id: "ev-4", x: 735, y: 425, radius: 54, cyclePeriod: 6.0, safeDuration: 2.5, warnDuration: 1.5, eruptDuration: 2.0, phaseOffset: 4.5 }
      ],
      obstacles: [
        { id: "l6-steam-1", x: 470, y: 245, vx: 0, vy: 155, minX: 470, maxX: 470, minY: 225, maxY: 530, radius: 22 },
        { id: "l6-steam-2", x: 660, y: 530, vx: 0, vy: -155, minX: 660, maxX: 660, minY: 225, maxY: 530, radius: 22 }
      ],
      crystalSpawnPoints: [
        { x: 365, y: 415 },
        { x: 735, y: 270 },
        { x: 560, y: 215 },
        { x: 265, y: 255 }
      ],
      briefingSubtitle: "Navigate alternating safe and scalding eruption zones while timing bellows pulses through the conduit shutter.",
      briefingTips: [
        { icon: "⏱️", title: "Watch Eruption Cycles", text: "Teal vents are SAFE, Amber rings mean WARNING—step away before RED scalding eruptions!" },
        { icon: "💨", title: "Dodge Steam Obstacles", text: "Cross lanes during safe windows to reach the Relief Valve and collect Steam Crystals." },
        { icon: "🌋", title: "Charge the Grand Geyser", text: "Hold & release Bellows when Shutter is OPEN to maintain 50–78 PSI until 100% charge." }
      ],
      scienceTakeaway: "Natural geysers erupt periodically as subterranean water flashes to steam—reading pressure and seismic warning cues prevents thermal hazards."
    },

    7: {
      id: 7,
      mode: "triple_hearth",
      name: "Triple Hearth Challenge",
      difficulty: "Hard",
      holdStyleBellows: false,
      hasDash: false,
      initialHealth: 100,
      initialPressure: 56,
      maxPressure: 100,
      targetMinPressure: 48,
      targetMaxPressure: 84,
      pressureDecayRate: 3.8,
      leakDrainRate: 3.0,
      targetTemp: 560,
      maxTemp: 1000,
      initialTemp: 625,
      baseCoolingRate: 22.5,
      holdDurationRequired: 20,
      holdGraceSeconds: 1.2,
      playerSpawn: { x: 560, y: 455 },
      walkBounds: { minX: 75, maxX: 1045, minY: 225, maxY: 570 },
      hearths: [
        { id: "west-h", label: "WEST HEARTH", x: 200, y: 245, bellowsX: 235, bellowsY: 430, linkedBatteryIndex: 0 },
        { id: "apex-h", label: "APEX HEARTH", x: 560, y: 205, bellowsX: 560, bellowsY: 345, linkedBatteryIndex: 0 },
        { id: "east-h", label: "EAST HEARTH", x: 920, y: 245, bellowsX: 885, bellowsY: 430, linkedBatteryIndex: 1 }
      ],
      valves: [
        { id: "jct-west", label: "WEST JCT", x: 375, y: 485 },
        { id: "jct-core", label: "CORE JCT", x: 560, y: 525 },
        { id: "jct-east", label: "EAST JCT", x: 745, y: 485 }
      ],
      reliefValvePos: { x: 405, y: 290 },
      obstacles: [
        { id: "l7-crust-1", x: 375, y: 375, vx: 150, vy: 0, minX: 285, maxX: 500, minY: 375, maxY: 375, radius: 20 },
        { id: "l7-crust-2", x: 745, y: 375, vx: -150, vy: 0, minX: 620, maxX: 835, minY: 375, maxY: 375, radius: 20 }
      ],
      crystalSpawnPoints: [
        { x: 715, y: 290 },
        { x: 145, y: 365 },
        { x: 975, y: 365 },
        { x: 560, y: 435 }
      ],
      briefingSubtitle: "Keep all three connected forge hearths stoked above 560°C by distributing manifold steam and sealing junction leaks.",
      briefingTips: [
        { icon: "🔥", title: "Three Connected Hearths", text: "Pump West, Apex, and East Bellows—at 48–84 PSI the copper manifold shares heat across hearths!" },
        { icon: "🔧", title: "Seal Manifold Leaks", text: "Step on leaking junction valves (or press E) to restore steam distribution and gain +14 PSI." },
        { icon: "⏳", title: "Hold All 3 for 20 Seconds", text: "Maintain all three hearths ≥ 560°C simultaneously for 20s without letting any cool to 0°C." }
      ],
      scienceTakeaway: "Multi-branch thermal manifolds equalize heat across connected chambers, but a single pressure leak degrades delivery to the entire network."
    },

    8: {
      id: 8,
      mode: "pressure_control",
      name: "Pressure Control",
      difficulty: "Hard",
      holdStyleBellows: true,
      hasDash: false,
      initialHealth: 100,
      initialPressure: 58,
      maxPressure: 100,
      targetMinPressure: 45,
      targetMaxPressure: 75,
      overloadThreshold: 82,
      surgeRate: 5.2,
      chargeRate: 7.0,
      playerSpawn: { x: 200, y: 495 },
      walkBounds: { minX: 75, maxX: 1045, minY: 205, maxY: 570 },
      bellowsPos: { x: 200, y: 405 },
      geyserPos: { x: 905, y: 395 },
      shutter: { x: 560, y: 395, openDuration: 2.3, closedDuration: 1.8, phaseOffset: 0 },
      reliefValves: [
        { id: "rv-north", label: "NORTH RELIEF", x: 415, y: 275 },
        { id: "rv-south", label: "SOUTH RELIEF", x: 705, y: 515 }
      ],
      obstacles: [
        { id: "l8-obs-1", x: 350, y: 250, vx: 0, vy: 165, minX: 350, maxX: 350, minY: 225, maxY: 530, radius: 21 },
        { id: "l8-obs-2", x: 560, y: 525, vx: 0, vy: -155, minX: 560, maxX: 560, minY: 225, maxY: 530, radius: 21 },
        { id: "l8-obs-3", x: 770, y: 260, vx: 0, vy: 165, minX: 770, maxX: 770, minY: 225, maxY: 530, radius: 21 }
      ],
      crystalSpawnPoints: [
        { x: 450, y: 505 },
        { x: 670, y: 270 },
        { x: 255, y: 255 },
        { x: 855, y: 255 }
      ],
      briefingSubtitle: "Subterranean thermal surges drive pressure toward dangerous overload! Regulate PSI inside 45–75 PSI before pipes rupture.",
      briefingTips: [
        { icon: "⚠️", title: "Prevent Pressure Overload", text: "Pressure rises continuously! Stay under 82 PSI or Overload Stress climbs toward 100% rupture." },
        { icon: "🌀", title: "Use Dual Relief Valves", text: "Step on North or South Relief Valves to safely vent -18 PSI and cool Overload Stress." },
        { icon: "🚧", title: "Channel Open Shutters", text: "Pump through OPEN shutters to charge the Stabilizer Core—avoid pumping when CLOSED!" }
      ],
      scienceTakeaway: "Industrial steam plants rely on pressure-relief valves and surge buffers to prevent vessel rupture when thermal input spikes."
    },

    9: {
      id: 9,
      mode: "geothermal_basin",
      name: "Extreme Geothermal Basin",
      difficulty: "Very Hard",
      holdStyleBellows: true,
      hasDash: true,
      timeLimit: 125,
      initialHealth: 100,
      initialPressure: 54,
      maxPressure: 100,
      targetMinPressure: 50,
      targetMaxPressure: 78,
      overloadThreshold: 86,
      pressureDecayRate: 3.4,
      surgeInterval: 11,
      targetChargeRate: 8.5,
      playerSpawn: { x: 165, y: 490 },
      walkBounds: { minX: 70, maxX: 1050, minY: 195, maxY: 570 },
      bellowsPos: { x: 165, y: 400 },
      splitterPos: { x: 350, y: 400 },
      reliefValvePos: { x: 350, y: 525 },
      targets: [
        {
          id: "basin-north",
          label: "NORTH BASIN",
          x: 930,
          y: 255,
          shutter: { x: 645, y: 300, openDuration: 2.2, closedDuration: 1.8, phaseOffset: 0 }
        },
        {
          id: "basin-south",
          label: "SOUTH BASIN",
          x: 930,
          y: 505,
          shutter: { x: 645, y: 475, openDuration: 2.2, closedDuration: 1.8, phaseOffset: 1.9 }
        }
      ],
      batteries: [
        { id: "cell-a", label: "CELL A", x: 95, y: 245, initialCharge: 85 },
        { id: "cell-b", label: "CELL B", x: 95, y: 540, initialCharge: 85 }
      ],
      geysers: [
        { id: "l9-geyser-a", x: 245, y: 255, cyclePeriod: 8, simmerDuration: 2, rumbleDuration: 2, eruptionDuration: 4, phaseOffset: 0, linkedBatteryIndex: 0 },
        { id: "l9-geyser-b", x: 245, y: 535, cyclePeriod: 8, simmerDuration: 2, rumbleDuration: 2, eruptionDuration: 4, phaseOffset: 4, linkedBatteryIndex: 1 }
      ],
      eruptionVents: [
        { id: "l9-ev-1", x: 495, y: 355, radius: 48, cyclePeriod: 5.8, safeDuration: 2.2, warnDuration: 1.4, eruptDuration: 2.2, phaseOffset: 0 },
        { id: "l9-ev-2", x: 495, y: 485, radius: 48, cyclePeriod: 5.8, safeDuration: 2.2, warnDuration: 1.4, eruptDuration: 2.2, phaseOffset: 2.9 },
        { id: "l9-ev-3", x: 775, y: 390, radius: 52, cyclePeriod: 5.6, safeDuration: 2.1, warnDuration: 1.4, eruptDuration: 2.1, phaseOffset: 1.4 }
      ],
      obstacles: [
        { id: "l9-obs-1", x: 425, y: 240, vx: 0, vy: 170, minX: 425, maxX: 425, minY: 215, maxY: 535, radius: 20 },
        { id: "l9-obs-2", x: 580, y: 535, vx: 0, vy: -170, minX: 580, maxX: 580, minY: 215, maxY: 535, radius: 20 },
        { id: "l9-obs-3", x: 715, y: 240, vx: 0, vy: 175, minX: 715, maxX: 715, minY: 215, maxY: 535, radius: 20 },
        { id: "l9-obs-4", x: 845, y: 535, vx: 0, vy: -175, minX: 845, maxX: 845, minY: 215, maxY: 535, radius: 20 }
      ],
      crystalSpawnPoints: [
        { x: 425, y: 395 },
        { x: 645, y: 390 },
        { x: 845, y: 380 },
        { x: 255, y: 395 }
      ],
      briefingSubtitle: "Combine dual-battery dashes, pressure overload control, split steam routing, and timed eruption corridors in the Extreme Basin.",
      briefingTips: [
        { icon: "⚡", title: "Dash & Recharge", text: "Hold Shift to dash past hazards and eruption vents; recharge Cell A & B at the West Geysers." },
        { icon: "🔀", title: "Split Routing & Overload", text: "Toggle the Splitter (E/Step) for North & South Basins; vent at Relief Valve if PSI > 86!" },
        { icon: "🌋", title: "Watch Timed Eruptions", text: "Time crossings across pulsing basin vents and charge both targets to 100% before 125s." }
      ],
      scienceTakeaway: "Complex geothermal basins integrate energy storage, selective valving, and dynamic hazard timing under tight pressure margins."
    },

    10: {
      id: 10,
      mode: "ultimate_boss",
      name: "Ultimate Geyser Master",
      difficulty: "Extreme",
      holdStyleBellows: false,
      hasDash: true,
      initialHealth: 100,
      initialPressure: 58,
      maxPressure: 100,
      targetMinPressure: 48,
      targetMaxPressure: 82,
      overloadThreshold: 88,
      pressureDecayRate: 3.9,
      leakDrainRate: 3.2,
      targetTemp: 560,
      maxTemp: 1000,
      initialTemp: 640,
      baseCoolingRate: 22.5,
      bossChargeRate: 4.5,
      playerSpawn: { x: 560, y: 460 },
      walkBounds: { minX: 70, maxX: 1050, minY: 220, maxY: 575 },
      hearths: [
        { id: "f10-west", label: "WEST FURNACE", x: 195, y: 240, bellowsX: 235, bellowsY: 415, linkedBatteryIndex: 0 },
        { id: "f10-core", label: "CALDERA CORE", x: 560, y: 195, bellowsX: 560, bellowsY: 335, linkedBatteryIndex: 0 },
        { id: "f10-east", label: "EAST FURNACE", x: 925, y: 240, bellowsX: 885, bellowsY: 415, linkedBatteryIndex: 1 }
      ],
      batteries: [
        { id: "cell-a", label: "CELL A", x: 100, y: 315, initialCharge: 90 },
        { id: "cell-b", label: "CELL B", x: 1020, y: 315, initialCharge: 90 }
      ],
      geysers: [
        { id: "l10-geyser-w", x: 125, y: 515, cyclePeriod: 8.5, simmerDuration: 2, rumbleDuration: 2, eruptionDuration: 4.5, phaseOffset: 0, linkedBatteryIndex: 0 },
        { id: "l10-geyser-e", x: 995, y: 515, cyclePeriod: 8.5, simmerDuration: 2, rumbleDuration: 2, eruptionDuration: 4.5, phaseOffset: 4.25, linkedBatteryIndex: 1 }
      ],
      valves: [
        { id: "v10-west", label: "WEST VALVE", x: 370, y: 495 },
        { id: "v10-east", label: "EAST VALVE", x: 750, y: 495 }
      ],
      reliefValvePos: { x: 560, y: 525 },
      shutter: { x: 560, y: 268, openDuration: 2.6, closedDuration: 1.6, phaseOffset: 0 },
      eruptionVents: [
        { id: "l10-ev-1", x: 390, y: 365, radius: 52, cyclePeriod: 5.8, safeDuration: 2.3, warnDuration: 1.4, eruptDuration: 2.1, phaseOffset: 0, minPhase: 1 },
        { id: "l10-ev-2", x: 730, y: 365, radius: 52, cyclePeriod: 5.8, safeDuration: 2.3, warnDuration: 1.4, eruptDuration: 2.1, phaseOffset: 2.9, minPhase: 1 },
        { id: "l10-ev-3", x: 390, y: 268, radius: 48, cyclePeriod: 5.4, safeDuration: 2.1, warnDuration: 1.3, eruptDuration: 2.0, phaseOffset: 1.4, minPhase: 2 },
        { id: "l10-ev-4", x: 730, y: 268, radius: 48, cyclePeriod: 5.4, safeDuration: 2.1, warnDuration: 1.3, eruptDuration: 2.0, phaseOffset: 4.1, minPhase: 3 }
      ],
      obstacles: [
        { id: "l10-obs-1", x: 310, y: 440, vx: 165, vy: 0, minX: 280, maxX: 500, minY: 440, maxY: 440, radius: 20 },
        { id: "l10-obs-2", x: 810, y: 440, vx: -165, vy: 0, minX: 620, maxX: 840, minY: 440, maxY: 440, radius: 20 },
        { id: "l10-obs-3", x: 560, y: 405, vx: 185, vy: 0, minX: 350, maxX: 770, minY: 405, maxY: 405, radius: 21 }
      ],
      crystalSpawnPoints: [
        { x: 560, y: 445 },
        { x: 235, y: 525 },
        { x: 885, y: 525 },
        { x: 560, y: 295 }
      ],
      briefingSubtitle: "FINAL BOSS CHALLENGE: Tame the 3-phase Grand Caldera Reactor! Keep all 3 furnaces stoked, regulate overload pressure, dash past eruptions, and seal manifold leaks.",
      briefingTips: [
        { icon: "👑", title: "3-Phase Caldera Boss", text: "Keep all 3 Furnaces ≥ 560°C and pressure 48–82 PSI to charge the Caldera Reactor to 100%!" },
        { icon: "⚡", title: "Dash, Valves & Shutter", text: "Hold Shift to dash (recharge at Geysers), seal leaking valves, and pump Core Bellows on OPEN shutter." },
        { icon: "🔥", title: "Survive Caldera Eruptions", text: "Escalating boss phases awaken more eruption vents and pressure surges—use Relief Valve if PSI > 88!" }
      ],
      scienceTakeaway: "Full-scale geothermal mastery integrates energy storage, multi-hearth distribution, surge relief, and hazard timing into one resilient system."
    }
  };

  const GAME_STATES = {
    MENU: "MENU",
    LEVEL2_TITLE: "LEVEL2_TITLE",
    LEVEL3_TITLE: "LEVEL3_TITLE",
    LEVEL_BRIEFING: "LEVEL_BRIEFING",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    FINAL_VICTORY: "FINAL_VICTORY",
    GAME_OVER: "GAME_OVER"
  };

  // =========================================================================
  // PROCEDURAL WEB AUDIO (Zero External Assets)
  // =========================================================================
  class AudioFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        try {
          this.ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playBellowsWhoosh(pitchBoost = 1) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const duration = 0.16;

      // Filtered noise burst for air rush
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(340 * pitchBoost, now);
      filter.frequency.exponentialRampToValueAtTime(760 * pitchBoost, now + duration);
      filter.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    }

    playGeyserErupt() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.25);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }

    playVictory() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const now = ctx.currentTime + idx * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      });
    }

    playGameOver() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const notes = [311.13, 246.94, 174.61];
      notes.forEach((freq, idx) => {
        const now = ctx.currentTime + idx * 0.14;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.34);
      });
    }

    playChime(freqStart = 580, freqEnd = 880, dur = 0.16) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    playIceHit() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    }
  }

  // =========================================================================
  // PARTICLE & FLOATING FEEDBACK SYSTEM
  // =========================================================================
  class ParticleSystem {
    constructor() {
      this.particles = [];
      this.floatingTexts = [];
    }

    clear() {
      this.particles.length = 0;
      this.floatingTexts.length = 0;
    }

    spawn(opts) {
      if (this.particles.length > 420) return;
      this.particles.push({
        type: opts.type || "steam",
        x: opts.x,
        y: opts.y,
        vx: opts.vx || 0,
        vy: opts.vy || 0,
        radius: opts.radius || 8,
        grow: opts.grow || 0,
        life: 0,
        maxLife: opts.maxLife || 1,
        color: opts.color || "rgba(230,245,255,0.6)",
        targetX: opts.targetX ?? null,
        targetY: opts.targetY ?? null
      });
    }

    spawnFloatingText(x, y, text, color = "#ffd98e") {
      this.floatingTexts.push({
        x,
        y,
        text,
        color,
        life: 0,
        maxLife: 1.05
      });
    }

    update(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        if (p.type === "energy" && p.targetX !== null) {
          p.x += (p.targetX - p.x) * Math.min(1, dt * 4.5);
          p.y += (p.targetY - p.y) * Math.min(1, dt * 4.5);
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.type === "water") {
            p.vy += 260 * dt;
          }
        }
        p.radius = Math.max(1, p.radius + p.grow * dt);
      }

      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.life += dt;
        ft.y -= 32 * dt;
        if (ft.life >= ft.maxLife) {
          this.floatingTexts.splice(i, 1);
        }
      }
    }

    draw(ctx) {
      for (const p of this.particles) {
        const t = p.life / p.maxLife;
        const alpha = Math.max(0, 1 - t);
        ctx.save();
        ctx.globalAlpha = alpha;

        if (p.type === "steam") {
          const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
          grad.addColorStop(0, "rgba(235, 248, 255, 0.55)");
          grad.addColorStop(1, "rgba(190, 225, 240, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "fire") {
          const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
          grad.addColorStop(0, "rgba(255, 245, 175, 0.92)");
          grad.addColorStop(0.5, "rgba(255, 136, 36, 0.72)");
          grad.addColorStop(1, "rgba(255, 50, 15, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (const ft of this.floatingTexts) {
        const alpha = Math.max(0, 1 - ft.life / ft.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "bold 14px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(8, 12, 20, 0.85)";
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }
  }

  // =========================================================================
  // GAME ENTITIES
  // =========================================================================
  class ForgeHearth {
    constructor(cfg, levelCfg) {
      this.id = cfg.id;
      this.label = cfg.label;
      this.x = cfg.x;
      this.y = cfg.y;
      this.bellowsX = cfg.bellowsX;
      this.bellowsY = cfg.bellowsY;
      this.bellowsSide = cfg.bellowsSide;
      this.linkedBatteryIndex = cfg.linkedBatteryIndex;

      this.temp = levelCfg.initialTemp;
      this.maxTemp = levelCfg.maxTemp;
      this.targetTemp = levelCfg.targetTemp;

      this.bellowsCompression = 0; // 0 = expanded, 1 = compressed
      this.pipePulse = 0; // animated airflow wave along copper pipe
      this.flameTimer = Math.random() * 10;
    }

    compressBellows() {
      this.bellowsCompression = 1;
      this.pipePulse = 1;
    }

    update(dt, particles) {
      this.flameTimer += dt * 7;
      this.bellowsCompression = Math.max(0, this.bellowsCompression - dt * 4.5);
      this.pipePulse = Math.max(0, this.pipePulse - dt * 1.9);

      // Emit animated fire & ember particles scaled by hearth temperature
      const ratio = this.temp / this.maxTemp;
      if (ratio > 0.04 && Math.random() < 0.25 + ratio * 0.7) {
        particles.spawn({
          type: "fire",
          x: this.x + (Math.random() - 0.5) * 34,
          y: this.y - 4 - Math.random() * 10,
          vx: (Math.random() - 0.5) * 18,
          vy: -35 - ratio * 65,
          radius: 7 + ratio * 13,
          grow: -8,
          maxLife: 0.42 + ratio * 0.35
        });
      }
      if (ratio > 0.35 && Math.random() < ratio * 0.35) {
        particles.spawn({
          type: "ember",
          x: this.x + (Math.random() - 0.5) * 28,
          y: this.y - 16,
          vx: (Math.random() - 0.5) * 32,
          vy: -55 - Math.random() * 55,
          radius: 2 + Math.random() * 2,
          grow: -1.5,
          maxLife: 0.8 + Math.random() * 0.5,
          color: "#ffd166"
        });
      }
    }
  }

  class GeothermalGeyser {
    constructor(cfg) {
      this.id = cfg.id;
      this.x = cfg.x;
      this.y = cfg.y;
      this.cyclePeriod = cfg.cyclePeriod;
      this.simmerDuration = cfg.simmerDuration;
      this.rumbleDuration = cfg.rumbleDuration;
      this.eruptionDuration = cfg.eruptionDuration;
      this.clock = cfg.phaseOffset % cfg.cyclePeriod;
      this.linkedBatteryIndex = cfg.linkedBatteryIndex;
      this.state = "simmer"; // simmer | rumble | erupt
      this.intensity = 0;
    }

    update(dt, particles, audio) {
      const prevState = this.state;
      this.clock = (this.clock + dt) % this.cyclePeriod;

      if (this.clock < this.simmerDuration) {
        this.state = "simmer";
        this.intensity = 0.15;
      } else if (this.clock < this.simmerDuration + this.rumbleDuration) {
        this.state = "rumble";
        this.intensity = 0.48;
      } else {
        this.state = "erupt";
        this.intensity = 1.0;
      }

      if (prevState !== "erupt" && this.state === "erupt") {
        audio.playGeyserErupt();
      }

      // Animated steam & mineral spray
      if (this.state === "simmer" && Math.random() < 0.25) {
        particles.spawn({
          type: "steam",
          x: this.x + (Math.random() - 0.5) * 22,
          y: this.y - 16,
          vx: (Math.random() - 0.5) * 14,
          vy: -32 - Math.random() * 18,
          radius: 9 + Math.random() * 6,
          grow: 10,
          maxLife: 1.15
        });
      } else if (this.state === "rumble" && Math.random() < 0.55) {
        particles.spawn({
          type: "steam",
          x: this.x + (Math.random() - 0.5) * 28,
          y: this.y - 18,
          vx: (Math.random() - 0.5) * 24,
          vy: -58 - Math.random() * 35,
          radius: 11 + Math.random() * 8,
          grow: 16,
          maxLife: 1.1
        });
      } else if (this.state === "erupt") {
        for (let i = 0; i < 2; i++) {
          particles.spawn({
            type: "steam",
            x: this.x + (Math.random() - 0.5) * 24,
            y: this.y - 22,
            vx: (Math.random() - 0.5) * 44,
            vy: -135 - Math.random() * 80,
            radius: 13 + Math.random() * 11,
            grow: 24,
            maxLife: 1.2
          });
        }
        if (Math.random() < 0.6) {
          particles.spawn({
            type: "water",
            x: this.x + (Math.random() - 0.5) * 18,
            y: this.y - 24,
            vx: (Math.random() - 0.5) * 95,
            vy: -140 - Math.random() * 65,
            radius: 3.2,
            grow: 0,
            maxLife: 0.78,
            color: "#7bf4ea"
          });
        }
      }
    }
  }

  class SteamBattery {
    constructor(cfg) {
      this.id = cfg.id;
      this.label = cfg.label;
      this.x = cfg.x;
      this.y = cfg.y;
      this.charge = cfg.initialCharge;
      this.isCharging = false;
    }
  }

  // Level 2 Entities: Frozen Chamber, Steam Valve, Moving Ice Obstacle, Energy Cell
  class FrozenChamber {
    constructor(cfg) {
      this.id = cfg.id;
      this.label = cfg.label;
      this.x = cfg.x;
      this.y = cfg.y;
      this.bellowsX = cfg.bellowsX;
      this.bellowsY = cfg.bellowsY;
      this.activation = 0; // 0..100
      this.activated = false;
      this.bellowsCompression = 0;
      this.pipePulse = 0;
    }

    compressBellows() {
      this.bellowsCompression = 1;
      this.pipePulse = 1;
    }

    update(dt, particles) {
      this.bellowsCompression = Math.max(0, this.bellowsCompression - dt * 4.5);
      this.pipePulse = Math.max(0, this.pipePulse - dt * 2.0);
      if (this.activated && Math.random() < 0.25) {
        particles.spawn({
          type: "steam",
          x: this.x + (Math.random() - 0.5) * 24,
          y: this.y - 26,
          vx: (Math.random() - 0.5) * 18,
          vy: -40 - Math.random() * 25,
          radius: 7 + Math.random() * 5,
          grow: 9,
          maxLife: 0.75
        });
      }
    }
  }

  class SteamValve {
    constructor(cfg) {
      this.id = cfg.id;
      this.label = cfg.label;
      this.x = cfg.x;
      this.y = cfg.y;
      this.active = false;
      this.hasLeak = false;
      this.wheelAngle = 0;
      this.cooldown = 0;
    }

    update(dt, particles) {
      this.cooldown = Math.max(0, this.cooldown - dt);
      if (this.active && !this.hasLeak) {
        this.wheelAngle += dt * 1.4;
      }
      if (this.hasLeak && Math.random() < 0.6) {
        particles.spawn({
          type: "steam",
          x: this.x + (Math.random() - 0.5) * 14,
          y: this.y - 12,
          vx: (Math.random() - 0.5) * 55,
          vy: -70 - Math.random() * 45,
          radius: 8 + Math.random() * 6,
          grow: 15,
          maxLife: 0.68
        });
      }
    }
  }

  class IceObstacle {
    constructor(cfg) {
      this.id = cfg.id;
      this.x = cfg.x;
      this.y = cfg.y;
      this.vx = cfg.vx;
      this.vy = cfg.vy;
      this.minX = cfg.minX;
      this.maxX = cfg.maxX;
      this.minY = cfg.minY;
      this.maxY = cfg.maxY;
      this.radius = cfg.radius;
      this.spin = Math.random() * Math.PI * 2;
    }

    update(dt, speedMult = 1) {
      this.x += this.vx * speedMult * dt;
      this.y += this.vy * speedMult * dt;
      this.spin += dt * 1.8 * speedMult;

      if (this.x < this.minX) {
        this.x = this.minX;
        this.vx = Math.abs(this.vx);
      } else if (this.x > this.maxX) {
        this.x = this.maxX;
        this.vx = -Math.abs(this.vx);
      }
      if (this.y < this.minY) {
        this.y = this.minY;
        this.vy = Math.abs(this.vy);
      } else if (this.y > this.maxY) {
        this.y = this.maxY;
        this.vy = -Math.abs(this.vy);
      }
    }
  }

  const SAVE_KEY = "geyser_bellows_save_v1";

  class Player {
    constructor(spawn) {
      this.x = spawn.x;
      this.y = spawn.y;
      this.vx = 0;
      this.vy = 0;
      this.speed = 325;
      this.dashSpeed = 560;
      this.facing = 1; // 1 = right, -1 = left
      this.walkPhase = 0;
      this.pumpAnim = 0;
      this.reachRadius = 175;
      this.isDashing = false;
    }

    update(dt, keys, bounds, allowDash = false) {
      let moveX = 0;
      let moveY = 0;
      if (keys.has("ArrowLeft") || keys.has("KeyA")) moveX -= 1;
      if (keys.has("ArrowRight") || keys.has("KeyD")) moveX += 1;
      if (keys.has("ArrowUp") || keys.has("KeyW")) moveY -= 1;
      if (keys.has("ArrowDown") || keys.has("KeyS")) moveY += 1;

      if (moveX !== 0 && moveY !== 0) {
        const inv = 1 / Math.SQRT2;
        moveX *= inv;
        moveY *= inv;
      }

      const moving = moveX !== 0 || moveY !== 0;
      this.isDashing = Boolean(allowDash && moving);
      const activeSpeed = this.isDashing ? this.dashSpeed : this.speed;

      this.vx = moveX * activeSpeed;
      this.vy = moveY * activeSpeed;

      this.x = Math.max(bounds.minX, Math.min(bounds.maxX, this.x + this.vx * dt));
      this.y = Math.max(bounds.minY, Math.min(bounds.maxY, this.y + this.vy * dt));

      if (moveX !== 0) {
        this.facing = moveX > 0 ? 1 : -1;
      }
      if (moving) {
        this.walkPhase += dt * (this.isDashing ? 20 : 13);
      } else {
        this.walkPhase = 0;
      }

      this.pumpAnim = Math.max(0, this.pumpAnim - dt * 5.2);
      return this.isDashing;
    }
  }

  // =========================================================================
  // MAIN GAME CONTROLLER
  // =========================================================================
  class VentSteamBellowsGame {
    constructor() {
      this.canvas = document.getElementById("game-canvas");
      this.ctx = this.canvas.getContext("2d");

      this.audio = new AudioFX();
      this.particles = new ParticleSystem();
      this.keys = new Set();

      this.state = GAME_STATES.MENU;
      this.currentLevelNum = 1;
      this.levelCfg = LEVELS[1];

      this.hearths = [];
      this.geysers = [];
      this.batteries = [];
      this.chambers = [];
      this.valves = [];
      this.iceObstacles = [];
      this.energyCells = [];
      this.l3 = null;
      this.adv = null;
      this.pendingBriefingLevel = 4;
      this.player = null;

      this.saveData = this.loadSaveData();

      this.airPressure = 0;
      this.health = 100;
      this.energyCollected = 0;
      this.timeRemaining = 60;
      this.leakTimer = 0;
      this.cellRespawnTimer = 0;
      this.playerInvuln = 0;
      this.portableBellowsAnim = 0;
      this.elapsedTime = 0;
      this.holdTimer = 0;
      this.holdGraceTimer = 0;
      this.bestHoldTimer = 0;
      this.score = 0;
      this.pumpCount = 0;
      this.pumpCooldown = 0;
      this.gameOverReason = "";
      this.bgTime = 0;
      this.lastTimestamp = 0;

      this.cacheDOM();
      this.bindEvents();
      this.applySavedAudioState();
      this.refreshMenuProgression();
      this.loadLevel(1);
      this.updateHUD();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    loadSaveData() {
      const fallback = { highestCompleted: 0, completed: {}, lastPlayedLevel: 1, muted: false };
      try {
        const raw = window.localStorage.getItem(SAVE_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return {
          highestCompleted: Number(parsed.highestCompleted) || 0,
          completed: parsed.completed && typeof parsed.completed === "object" ? parsed.completed : {},
          lastPlayedLevel: Number(parsed.lastPlayedLevel) || 1,
          muted: Boolean(parsed.muted)
        };
      } catch {
        return fallback;
      }
    }

    saveProgress() {
      try {
        window.localStorage.setItem(SAVE_KEY, JSON.stringify(this.saveData));
      } catch {
        // Ignore storage errors in restricted environments
      }
    }

    applySavedAudioState() {
      this.audio.muted = Boolean(this.saveData.muted);
      if (this.dom.btnMute) {
        this.dom.btnMute.textContent = this.audio.muted ? "🔇" : "🔊";
      }
    }

    recordLevelCompletion(levelNum, score, elapsed) {
      const key = String(levelNum);
      const prev = this.saveData.completed[key];
      const roundedScore = Math.round(score);
      const bestScore = prev ? Math.max(prev.bestScore || 0, roundedScore) : roundedScore;
      const bestTime = prev && prev.bestTime > 0 ? Math.min(prev.bestTime, elapsed) : elapsed;
      this.saveData.completed[key] = { bestScore, bestTime };
      this.saveData.highestCompleted = Math.max(this.saveData.highestCompleted || 0, levelNum);
      this.saveData.lastPlayedLevel = Math.min(10, levelNum + 1);
      this.saveProgress();
      this.refreshMenuProgression();
    }

    getTotalCampaignScore() {
      return Object.values(this.saveData.completed).reduce((sum, entry) => sum + (entry.bestScore || 0), 0);
    }

    refreshMenuProgression() {
      const completedKeys = Object.keys(this.saveData.completed);
      const completedCount = completedKeys.filter((k) => Number(k) >= 1 && Number(k) <= 10).length;
      const totalScore = this.getTotalCampaignScore();
      const nextLevel = Math.min(10, (this.saveData.highestCompleted || 0) + 1);

      if (this.dom.menuProgressText) {
        this.dom.menuProgressText.textContent = `Campaign Progress: ${completedCount} / 10 Levels Completed`;
      }
      if (this.dom.menuTotalScore) {
        this.dom.menuTotalScore.textContent = `Total Best Score: ${totalScore.toLocaleString()}`;
      }
      if (this.dom.btnMenuContinue) {
        this.dom.btnMenuContinue.textContent =
          completedCount >= 10 ? "Replay Level 10 (Master)" : `Play Next Level (Level ${nextLevel})`;
        this.dom.btnMenuContinue.dataset.nextLevel = String(completedCount >= 10 ? 10 : nextLevel);
      }

      for (let i = 1; i <= 10; i++) {
        const tile = this.dom.levelTiles[i];
        const statusEl = this.dom.levelStatuses[i];
        if (!tile || !statusEl) continue;
        const entry = this.saveData.completed[String(i)];
        tile.classList.toggle("completed", Boolean(entry));
        tile.classList.toggle("next-up", !entry && i === nextLevel);
        if (entry) {
          statusEl.textContent = `✓ ${entry.bestScore.toLocaleString()}`;
        } else if (i === nextLevel) {
          statusEl.textContent = "▶ NEXT";
        } else {
          statusEl.textContent = i === 10 ? "FINAL" : "PLAY";
        }
      }
    }

    cacheDOM() {
      this.dom = {
        gameShell: document.getElementById("game-shell"),

        temp1Val: document.getElementById("temp1-value"),
        temp1Fill: document.getElementById("temp1-fill"),
        temp1Track: document.getElementById("temp1-track"),
        temp1Status: document.getElementById("temp1-status"),

        temp2Val: document.getElementById("temp2-value"),
        temp2Fill: document.getElementById("temp2-fill"),
        temp2Track: document.getElementById("temp2-track"),
        temp2Status: document.getElementById("temp2-status"),

        bat1Val: document.getElementById("bat1-value"),
        bat1Segs: document.querySelectorAll("#bat1-segments .bat-seg"),
        bat1Status: document.getElementById("bat1-status"),

        bat2Val: document.getElementById("bat2-value"),
        bat2Segs: document.querySelectorAll("#bat2-segments .bat-seg"),
        bat2Status: document.getElementById("bat2-status"),

        l2HealthVal: document.getElementById("l2-health-value"),
        l2HealthFill: document.getElementById("l2-health-fill"),
        l2HealthTrack: document.getElementById("l2-health-track"),
        l2ChambersCount: document.getElementById("l2-chambers-count"),
        l2Pips: [
          document.getElementById("l2-pip-0"),
          document.getElementById("l2-pip-1"),
          document.getElementById("l2-pip-2")
        ],
        l2EnergyVal: document.getElementById("l2-energy-value"),
        l2ValvesVal: document.getElementById("l2-valves-value"),
        l2PressureStatus: document.getElementById("l2-pressure-status"),
        l2LeakStatus: document.getElementById("l2-leak-status"),

        l3GeyserVal: document.getElementById("l3-geyser-value"),
        l3GeyserFill: document.getElementById("l3-geyser-fill"),
        l3GeyserTrack: document.getElementById("l3-geyser-track"),
        l3StrokeStatus: document.getElementById("l3-stroke-status"),
        l3StrokePct: document.getElementById("l3-stroke-pct"),
        l3ShutterStatus: document.getElementById("l3-shutter-status"),
        l3StrokesVal: document.getElementById("l3-strokes-value"),
        l3PressureStatus: document.getElementById("l3-pressure-status"),
        l3CrystalsStatus: document.getElementById("l3-crystals-status"),

        advHealthLabel: document.getElementById("adv-health-label"),
        advHealthVal: document.getElementById("adv-health-value"),
        advHealthFill: document.getElementById("adv-health-fill"),
        advHealthTrack: document.getElementById("adv-health-track"),
        advTargetRows: [
          document.getElementById("adv-target-row-0"),
          document.getElementById("adv-target-row-1"),
          document.getElementById("adv-target-row-2")
        ],
        advTargetLabels: [
          document.getElementById("adv-t-label-0"),
          document.getElementById("adv-t-label-1"),
          document.getElementById("adv-t-label-2")
        ],
        advTargetFills: [
          document.getElementById("adv-t-fill-0"),
          document.getElementById("adv-t-fill-1"),
          document.getElementById("adv-t-fill-2")
        ],
        advTargetVals: [
          document.getElementById("adv-t-val-0"),
          document.getElementById("adv-t-val-1"),
          document.getElementById("adv-t-val-2")
        ],
        advBat1Val: document.getElementById("adv-bat1-val"),
        advBat1Fill: document.getElementById("adv-bat1-fill"),
        advBat2Val: document.getElementById("adv-bat2-val"),
        advBat2Fill: document.getElementById("adv-bat2-fill"),
        advStat1Label: document.getElementById("adv-stat1-label"),
        advStat1Val: document.getElementById("adv-stat1-val"),
        advStat2Label: document.getElementById("adv-stat2-label"),
        advStat2Val: document.getElementById("adv-stat2-val"),
        advStatusPill: document.getElementById("adv-status-pill"),
        advSubHint: document.getElementById("adv-sub-hint"),
        advControlsHint1: document.getElementById("adv-controls-hint-1"),
        advControlsHint2: document.getElementById("adv-controls-hint-2"),
        advControlsHint3: document.getElementById("adv-controls-hint-3"),

        pressureArc: document.getElementById("pressure-arc"),
        pressureNeedle: document.getElementById("pressure-needle"),
        pressureVal: document.getElementById("pressure-value"),

        hudTimer: document.getElementById("hud-timer"),
        hudScore: document.getElementById("hud-score"),
        holdLabelName: document.getElementById("hold-label-name"),
        holdText: document.getElementById("hold-timer-text"),
        holdFill: document.getElementById("hold-fill"),
        levelBadge: document.getElementById("hud-level-badge"),

        menuProgressText: document.getElementById("menu-progress-text"),
        menuTotalScore: document.getElementById("menu-total-score"),
        levelTiles: {},
        levelStatuses: {},

        screenMenu: document.getElementById("screen-menu"),
        screenLevel2Title: document.getElementById("screen-level2-title"),
        screenLevel3Title: document.getElementById("screen-level3-title"),
        screenLevelBriefing: document.getElementById("screen-level-briefing"),
        screenPause: document.getElementById("screen-pause"),
        screenComplete: document.getElementById("screen-complete"),
        screenCompleteL2: document.getElementById("screen-complete-l2"),
        screenCompleteL3: document.getElementById("screen-complete-l3"),
        screenCompleteAdv: document.getElementById("screen-complete-adv"),
        screenVictoryFinal: document.getElementById("screen-victory-final"),
        screenGameover: document.getElementById("screen-gameover"),

        briefingEyebrow: document.getElementById("briefing-eyebrow"),
        briefingTitle: document.getElementById("briefing-title"),
        briefingSubtitle: document.getElementById("briefing-subtitle"),
        briefingTips: document.getElementById("briefing-tips"),

        completeScore: document.getElementById("complete-score"),
        completeTime: document.getElementById("complete-time"),
        completePumps: document.getElementById("complete-pumps"),

        completeL2Score: document.getElementById("complete-l2-score"),
        completeL2Time: document.getElementById("complete-l2-time"),
        completeL2Energy: document.getElementById("complete-l2-energy"),

        completeL3Score: document.getElementById("complete-l3-score"),
        completeL3Time: document.getElementById("complete-l3-time"),
        completeL3Strokes: document.getElementById("complete-l3-strokes"),

        completeAdvEyebrow: document.getElementById("complete-adv-eyebrow"),
        completeAdvTitle: document.getElementById("complete-adv-title"),
        completeAdvSubtitle: document.getElementById("complete-adv-subtitle"),
        completeAdvScore: document.getElementById("complete-adv-score"),
        completeAdvTime: document.getElementById("complete-adv-time"),
        completeAdvStat3Label: document.getElementById("complete-adv-stat3-label"),
        completeAdvStat3Val: document.getElementById("complete-adv-stat3-val"),
        completeAdvNote: document.getElementById("complete-adv-note"),

        victoryL10Score: document.getElementById("victory-l10-score"),
        victoryL10Time: document.getElementById("victory-l10-time"),
        victoryTotalScore: document.getElementById("victory-total-score"),

        gameoverEyebrow: document.getElementById("gameover-eyebrow"),
        gameoverTitle: document.getElementById("gameover-title"),
        gameoverReason: document.getElementById("gameover-reason"),
        gameoverScore: document.getElementById("gameover-score"),
        gameoverStat2Label: document.getElementById("gameover-stat2-label"),
        gameoverTime: document.getElementById("gameover-time"),
        gameoverStat3Label: document.getElementById("gameover-stat3-label"),
        gameoverHold: document.getElementById("gameover-hold"),

        btnMute: document.getElementById("btn-mute"),
        btnPause: document.getElementById("btn-pause"),
        btnRibbonPause: document.getElementById("btn-ribbon-pause"),
        btnHudMenu: document.getElementById("btn-hud-menu"),
        btnHudRestart: document.getElementById("btn-hud-restart"),
        btnStartLevel1: document.getElementById("btn-start-level1"),
        btnSelectLevel2: document.getElementById("btn-select-level2"),
        btnSelectLevel3: document.getElementById("btn-select-level3"),
        btnMenuContinue: document.getElementById("btn-menu-continue"),
        btnResetSave: document.getElementById("btn-reset-save"),
        btnStartLevel2: document.getElementById("btn-start-level2"),
        btnL2TitleMenu: document.getElementById("btn-l2title-menu"),
        btnStartLevel3: document.getElementById("btn-start-level3"),
        btnL3TitleMenu: document.getElementById("btn-l3title-menu"),
        btnBriefingStart: document.getElementById("btn-briefing-start"),
        btnBriefingMenu: document.getElementById("btn-briefing-menu"),
        btnPauseResume: document.getElementById("btn-pause-resume"),
        btnPauseRestart: document.getElementById("btn-pause-restart"),
        btnPauseMenu: document.getElementById("btn-pause-menu"),
        btnCompleteNext: document.getElementById("btn-complete-next"),
        btnCompleteRestart: document.getElementById("btn-complete-restart"),
        btnCompleteMenu: document.getElementById("btn-complete-menu"),
        btnCompleteL2Next: document.getElementById("btn-complete-l2-next"),
        btnCompleteL2Restart: document.getElementById("btn-complete-l2-restart"),
        btnCompleteL2Menu: document.getElementById("btn-complete-l2-menu"),
        btnCompleteL3Next: document.getElementById("btn-complete-l3-next"),
        btnCompleteL3Restart: document.getElementById("btn-complete-l3-restart"),
        btnCompleteL3Menu: document.getElementById("btn-complete-l3-menu"),
        btnCompleteAdvNext: document.getElementById("btn-complete-adv-next"),
        btnCompleteAdvRestart: document.getElementById("btn-complete-adv-restart"),
        btnCompleteAdvMenu: document.getElementById("btn-complete-adv-menu"),
        btnVictoryReplay10: document.getElementById("btn-victory-replay10"),
        btnVictoryMenu: document.getElementById("btn-victory-menu"),
        btnGameoverRestart: document.getElementById("btn-gameover-restart"),
        btnGameoverMenu: document.getElementById("btn-gameover-menu")
      };

      for (let i = 1; i <= 10; i++) {
        this.dom.levelTiles[i] = document.querySelector(`.level-tile[data-level="${i}"]`);
        this.dom.levelStatuses[i] = document.getElementById(`lt-status-${i}`);
      }
    }

    bindEvents() {
      window.addEventListener("keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
          if (this.state === GAME_STATES.PLAYING) {
            e.preventDefault();
          }
        }
        this.keys.add(e.code);

        if (e.code === "Space" && !e.repeat && this.state === GAME_STATES.PLAYING) {
          if (this.currentLevelNum === 3) {
            this.startBellowsCompressLevel3();
          } else if (this.currentLevelNum >= 4) {
            this.handleAdvancedSpaceDown();
          } else {
            this.tryCompressBellows();
          }
        }
        if (e.code === "KeyE" && !e.repeat && this.state === GAME_STATES.PLAYING && this.currentLevelNum >= 4) {
          this.handleAdvancedInteract();
        }
        if ((e.code === "KeyP" || e.code === "Escape") && !e.repeat && this.currentLevelNum >= 2) {
          if (this.state === GAME_STATES.PLAYING || this.state === GAME_STATES.PAUSED) {
            this.togglePause();
          }
        }
      });

      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.code);
        if (e.code === "Space" && this.state === GAME_STATES.PLAYING) {
          if (this.currentLevelNum === 3) {
            this.releaseBellowsLevel3();
          } else if (this.currentLevelNum >= 4 && this.levelCfg.holdStyleBellows) {
            this.releaseAdvancedBellows();
          }
        }
      });

      window.addEventListener("blur", () => {
        this.keys.clear();
        if (this.l3) {
          this.l3.isCompressing = false;
        }
        if (this.adv) {
          this.adv.isCompressing = false;
        }
      });

      this.canvas.addEventListener("mousedown", (e) => {
        if (this.state !== GAME_STATES.PLAYING) return;
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;
        if (this.currentLevelNum === 3) {
          this.startBellowsCompressLevel3(cx, cy);
        } else if (this.currentLevelNum >= 4) {
          this.handleAdvancedMouseDown(cx, cy);
        } else {
          this.tryCompressBellows(cx, cy);
        }
      });

      window.addEventListener("mouseup", () => {
        if (this.currentLevelNum === 3 && this.state === GAME_STATES.PLAYING && this.l3?.isCompressing) {
          this.releaseBellowsLevel3();
        } else if (
          this.currentLevelNum >= 4 &&
          this.levelCfg.holdStyleBellows &&
          this.state === GAME_STATES.PLAYING &&
          this.adv?.isCompressing
        ) {
          this.releaseAdvancedBellows();
        }
      });

      this.dom.btnStartLevel1.addEventListener("click", () => this.startGame(1));
      this.dom.btnSelectLevel2.addEventListener("click", () => this.showLevel2Title());
      this.dom.btnSelectLevel3.addEventListener("click", () => this.showLevel3Title());
      for (let i = 4; i <= 10; i++) {
        const tile = this.dom.levelTiles[i];
        if (tile) {
          tile.addEventListener("click", () => this.showLevelBriefing(i));
        }
      }
      if (this.dom.btnMenuContinue) {
        this.dom.btnMenuContinue.addEventListener("click", () => {
          const nextLvl = Number(this.dom.btnMenuContinue.dataset.nextLevel) || 1;
          this.openLevelEntry(nextLvl);
        });
      }
      if (this.dom.btnResetSave) {
        this.dom.btnResetSave.addEventListener("click", () => {
          this.saveData = { highestCompleted: 0, completed: {}, lastPlayedLevel: 1, muted: this.audio.muted };
          this.saveProgress();
          this.refreshMenuProgression();
        });
      }

      this.dom.btnStartLevel2.addEventListener("click", () => this.startGame(2));
      this.dom.btnStartLevel3.addEventListener("click", () => this.startGame(3));
      this.dom.btnBriefingStart.addEventListener("click", () => this.startGame(this.pendingBriefingLevel));

      const restartCurrent = () => this.startGame(this.currentLevelNum);
      this.dom.btnHudRestart.addEventListener("click", restartCurrent);
      this.dom.btnPauseRestart.addEventListener("click", restartCurrent);
      this.dom.btnCompleteRestart.addEventListener("click", () => this.startGame(1));
      this.dom.btnCompleteL2Restart.addEventListener("click", () => this.startGame(2));
      this.dom.btnCompleteL3Restart.addEventListener("click", () => this.startGame(3));
      this.dom.btnCompleteAdvRestart.addEventListener("click", restartCurrent);
      this.dom.btnVictoryReplay10.addEventListener("click", () => this.startGame(10));
      this.dom.btnGameoverRestart.addEventListener("click", restartCurrent);

      this.dom.btnCompleteNext.addEventListener("click", () => this.showLevel2Title());
      this.dom.btnCompleteL2Next.addEventListener("click", () => this.showLevel3Title());
      this.dom.btnCompleteL3Next.addEventListener("click", () => this.showLevelBriefing(4));
      this.dom.btnCompleteAdvNext.addEventListener("click", () => {
        const next = Math.min(10, this.currentLevelNum + 1);
        this.showLevelBriefing(next);
      });

      const togglePause = () => this.togglePause();
      this.dom.btnPause.addEventListener("click", togglePause);
      this.dom.btnRibbonPause.addEventListener("click", togglePause);
      this.dom.btnPauseResume.addEventListener("click", togglePause);

      const toMenu = () => this.showMainMenu();
      this.dom.btnHudMenu.addEventListener("click", toMenu);
      this.dom.btnL2TitleMenu.addEventListener("click", toMenu);
      this.dom.btnL3TitleMenu.addEventListener("click", toMenu);
      this.dom.btnBriefingMenu.addEventListener("click", toMenu);
      this.dom.btnPauseMenu.addEventListener("click", toMenu);
      this.dom.btnCompleteMenu.addEventListener("click", toMenu);
      this.dom.btnCompleteL2Menu.addEventListener("click", toMenu);
      this.dom.btnCompleteL3Menu.addEventListener("click", toMenu);
      this.dom.btnCompleteAdvMenu.addEventListener("click", toMenu);
      this.dom.btnVictoryMenu.addEventListener("click", toMenu);
      this.dom.btnGameoverMenu.addEventListener("click", toMenu);

      this.dom.btnMute.addEventListener("click", () => {
        this.audio.muted = !this.audio.muted;
        this.dom.btnMute.textContent = this.audio.muted ? "🔇" : "🔊";
        this.saveData.muted = this.audio.muted;
        this.saveProgress();
      });
    }

    openLevelEntry(levelNum) {
      if (levelNum === 1) this.startGame(1);
      else if (levelNum === 2) this.showLevel2Title();
      else if (levelNum === 3) this.showLevel3Title();
      else this.showLevelBriefing(levelNum);
    }

    loadLevel(levelNum) {
      const cfg = LEVELS[levelNum];
      if (!cfg) {
        throw new Error(`Level ${levelNum} is not implemented.`);
      }
      this.currentLevelNum = levelNum;
      this.levelCfg = cfg;

      if (this.dom.gameShell) {
        this.dom.gameShell.classList.toggle("mode-level1", levelNum === 1);
        this.dom.gameShell.classList.toggle("mode-level2", levelNum === 2);
        this.dom.gameShell.classList.toggle("mode-level3", levelNum === 3);
        this.dom.gameShell.classList.toggle("mode-advanced", levelNum >= 4);
      }

      this.geysers = (cfg.geysers || []).map((g) => new GeothermalGeyser(g));
      this.player = new Player(cfg.playerSpawn);
      this.adv = null;

      if (levelNum === 1) {
        this.hearths = cfg.hearths.map((h) => new ForgeHearth(h, cfg));
        this.batteries = cfg.batteries.map((b) => new SteamBattery(b));
        this.chambers = [];
        this.valves = [];
        this.iceObstacles = [];
        this.energyCells = [];
        this.l3 = null;
        this.dom.holdLabelName.textContent = "STABILITY HOLD";
      } else if (levelNum === 2) {
        this.hearths = [];
        this.batteries = [];
        this.chambers = cfg.chambers.map((c) => new FrozenChamber(c));
        this.valves = cfg.valves.map((v) => new SteamValve(v));
        this.iceObstacles = cfg.iceObstacles.map((o) => new IceObstacle(o));
        this.energyCells = cfg.energySpawnPoints.slice(0, 3).map((pt, idx) => ({
          id: `ec-${idx}`,
          x: pt.x,
          y: pt.y,
          bobOffset: idx * 1.4
        }));
        this.l3 = null;
        this.health = cfg.initialHealth;
        this.energyCollected = 0;
        this.timeRemaining = cfg.timeLimit;
        this.leakTimer = 6.0;
        this.cellRespawnTimer = 0;
        this.playerInvuln = 0;
        this.portableBellowsAnim = 0;
        this.dom.holdLabelName.textContent = "OPTIMAL STABILIZE";
      } else if (levelNum === 3) {
        this.hearths = [];
        this.batteries = [];
        this.chambers = [];
        this.valves = [];
        this.iceObstacles = [];
        this.energyCells = [];
        this.playerInvuln = 0;
        this.l3 = {
          bellowsCompression: 0,
          isCompressing: false,
          strokeCharge: 0,
          pipePulse: 0,
          geyserCharge: 0, // 0..100%
          shutterClock: 0,
          shutterOpen: true,
          reliefCooldown: 0,
          crystalsCollected: 0,
          crystalRespawnTimer: 0,
          obstacles: cfg.obstacles.map((o) => new IceObstacle(o)),
          crystals: cfg.crystalSpawnPoints.slice(0, 2).map((pt, idx) => ({
            id: `cry-${idx}`,
            x: pt.x,
            y: pt.y,
            bobOffset: idx * 1.5
          }))
        };
        this.dom.holdLabelName.textContent = "GEYSER ACTIVATION";
      } else {
        this.initAdvancedLevel(cfg);
      }

      this.airPressure = cfg.initialPressure;
      this.elapsedTime = 0;
      this.holdTimer = 0;
      this.holdGraceTimer = 0;
      this.bestHoldTimer = 0;
      this.score = 0;
      this.pumpCount = 0;
      this.pumpCooldown = 0;
      this.gameOverReason = "";
      this.particles.clear();

      this.dom.levelBadge.textContent = `LEVEL ${cfg.id}`;
    }

    initAdvancedLevel(cfg) {
      this.chambers = [];
      this.iceObstacles = [];
      this.energyCells = [];
      this.l3 = null;
      this.playerInvuln = 0;
      this.health = cfg.initialHealth ?? 100;
      this.timeRemaining = cfg.timeLimit ?? 0;
      this.hearths = (cfg.hearths || []).map((h) => new ForgeHearth(h, cfg));
      this.batteries = (cfg.batteries || []).map((b) => new SteamBattery(b));
      this.valves = (cfg.valves || []).map((v) => new SteamValve(v));

      this.adv = {
        bellowsCompression: 0,
        isCompressing: false,
        strokeCharge: 0,
        pipePulse: 0,
        splitterMode: "both", // both | upper | lower
        splitterCooldown: 0,
        targets: (cfg.targets || []).map((t) => ({
          ...t,
          charge: 0,
          shutterClock: t.shutter ? t.shutter.phaseOffset || 0 : 0,
          shutterOpen: true,
          pipePulse: 0
        })),
        shutterClock: cfg.shutter ? cfg.shutter.phaseOffset || 0 : 0,
        shutterOpen: true,
        geyserCharge: 0,
        overloadStress: 0,
        surgeTimer: 8.0,
        surgeActive: 0,
        reliefCooldown: 0,
        leakTimer: 7.5,
        bossPhase: 1,
        crystalsCollected: 0,
        crystalRespawnTimer: 0,
        eruptionVents: (cfg.eruptionVents || []).map((ev) => ({
          ...ev,
          clock: ev.phaseOffset % ev.cyclePeriod,
          state: "safe"
        })),
        obstacles: (cfg.obstacles || []).map((o) => new IceObstacle(o)),
        crystals: (cfg.crystalSpawnPoints || []).slice(0, 2).map((pt, idx) => ({
          id: `adv-cry-${idx}`,
          x: pt.x,
          y: pt.y,
          bobOffset: idx * 1.4
        }))
      };

      const holdLabels = {
        split_steam: "TARGETS CHARGE",
        battery_forge: "FURNACE HOLD",
        geyser_timing: "GEYSER CHARGE",
        triple_hearth: "TRIPLE HEARTH HOLD",
        pressure_control: "CORE STABILIZED",
        geothermal_basin: "BASIN VENTS",
        ultimate_boss: "CALDERA MASTERY"
      };
      this.dom.holdLabelName.textContent = holdLabels[cfg.mode] || "PROGRESS";

      if (this.dom.advControlsHint2 && this.dom.advControlsHint3) {
        this.dom.advControlsHint2.innerHTML = cfg.holdStyleBellows
          ? "Hold &amp; Release <kbd>Space</kbd> / <kbd>Mouse</kbd> to Pump"
          : "<kbd>Space</kbd> / <kbd>Click</kbd> Pump Bellows";
        const extra = [];
        if (cfg.hasDash) extra.push("<kbd>Shift</kbd> Dash");
        if (cfg.splitterPos) extra.push("<kbd>E</kbd> / Step Splitter");
        if (cfg.valves?.length) extra.push("Step on Valves to Seal");
        if (cfg.reliefValvePos || cfg.reliefValves?.length) extra.push("Step on Relief to Vent");
        this.dom.advControlsHint3.innerHTML = extra.join(" · ") || "Dodge Hazards";
      }
    }

    showOverlay(name) {
      this.dom.screenMenu.classList.toggle("active", name === "menu");
      this.dom.screenLevel2Title.classList.toggle("active", name === "level2-title");
      this.dom.screenLevel3Title.classList.toggle("active", name === "level3-title");
      this.dom.screenLevelBriefing.classList.toggle("active", name === "level-briefing");
      this.dom.screenPause.classList.toggle("active", name === "pause");
      this.dom.screenComplete.classList.toggle("active", name === "complete");
      this.dom.screenCompleteL2.classList.toggle("active", name === "complete-l2");
      this.dom.screenCompleteL3.classList.toggle("active", name === "complete-l3");
      this.dom.screenCompleteAdv.classList.toggle("active", name === "complete-adv");
      this.dom.screenVictoryFinal.classList.toggle("active", name === "victory-final");
      this.dom.screenGameover.classList.toggle("active", name === "gameover");
    }

    showMainMenu() {
      this.state = GAME_STATES.MENU;
      this.keys.clear();
      this.refreshMenuProgression();
      this.loadLevel(1);
      this.updateHUD();
      this.showOverlay("menu");
    }

    showLevel2Title() {
      this.state = GAME_STATES.LEVEL2_TITLE;
      this.keys.clear();
      this.loadLevel(2);
      this.updateHUD();
      this.showOverlay("level2-title");
    }

    showLevel3Title() {
      this.state = GAME_STATES.LEVEL3_TITLE;
      this.keys.clear();
      this.loadLevel(3);
      this.updateHUD();
      this.showOverlay("level3-title");
    }

    showLevelBriefing(levelNum) {
      const cfg = LEVELS[levelNum];
      if (!cfg) return;
      this.pendingBriefingLevel = levelNum;
      this.state = GAME_STATES.LEVEL_BRIEFING;
      this.keys.clear();
      this.loadLevel(levelNum);
      this.updateHUD();

      this.dom.briefingEyebrow.textContent = `LEVEL ${cfg.id} · DIFFICULTY: ${(cfg.difficulty || "HARD").toUpperCase()}`;
      this.dom.briefingTitle.textContent = cfg.name.toUpperCase();
      this.dom.briefingSubtitle.textContent = cfg.briefingSubtitle || "";
      this.dom.briefingTips.innerHTML = (cfg.briefingTips || [])
        .map(
          (tip) => `
          <div class="mission-item">
            <div class="mission-icon">${tip.icon}</div>
            <div>
              <strong>${tip.title}</strong>
              <p>${tip.text}</p>
            </div>
          </div>`
        )
        .join("");
      this.dom.btnBriefingStart.textContent = `Start Level ${cfg.id}`;
      this.showOverlay("level-briefing");
    }

    startGame(levelNum = 1) {
      this.keys.clear();
      this.loadLevel(levelNum);
      this.state = GAME_STATES.PLAYING;
      this.showOverlay(null);
      this.updateHUD();
    }

    togglePause() {
      if (this.state === GAME_STATES.PLAYING) {
        this.state = GAME_STATES.PAUSED;
        this.keys.clear();
        this.showOverlay("pause");
      } else if (this.state === GAME_STATES.PAUSED) {
        this.state = GAME_STATES.PLAYING;
        this.showOverlay(null);
      }
    }

    getNearestBellows(clickX = null, clickY = null) {
      let best = null;
      let bestDist = Infinity;

      for (const hearth of this.hearths) {
        const playerDist = Math.hypot(this.player.x - hearth.bellowsX, this.player.y - hearth.bellowsY);
        let scoreDist = playerDist;
        if (clickX !== null && clickY !== null) {
          const clickDist = Math.hypot(clickX - hearth.bellowsX, clickY - hearth.bellowsY);
          // Prefer whichever bellows is both reachable and closest to the click
          if (playerDist <= this.player.reachRadius) {
            scoreDist = clickDist * 0.45 + playerDist * 0.55;
          }
        }
        if (scoreDist < bestDist) {
          bestDist = scoreDist;
          best = { hearth, playerDist };
        }
      }
      return best;
    }

    tryCompressBellows(clickX = null, clickY = null) {
      if (this.pumpCooldown > 0) return false;
      if (this.currentLevelNum === 2) {
        return this.tryCompressBellowsLevel2(clickX, clickY);
      }
      const target = this.getNearestBellows(clickX, clickY);
      if (!target) return false;

      if (target.playerDist > this.player.reachRadius) {
        this.particles.spawnFloatingText(
          this.player.x,
          this.player.y - 42,
          "Move closer to a bellows!",
          "#ffb86c"
        );
        return false;
      }

      const hearth = target.hearth;
      const battery = this.batteries[hearth.linkedBatteryIndex];

      this.pumpCooldown = 0.14;
      this.pumpCount += 1;
      this.player.pumpAnim = 1;
      this.player.facing = hearth.bellowsX >= this.player.x ? 1 : -1;

      hearth.compressBellows();

      // Pressure & Battery Pneumatic Assist calculation
      const batteryAssist = battery && battery.charge > 8 ? 1 : 0;
      const pressureGain = 11 + (batteryAssist ? 4 : 0);
      this.airPressure = Math.min(this.levelCfg.maxPressure, this.airPressure + pressureGain);

      const pressureFactor = this.airPressure / this.levelCfg.maxPressure;
      const heatBoost = 76 + pressureFactor * 44 + (batteryAssist ? 18 : 0);
      hearth.temp = Math.min(this.levelCfg.maxTemp, hearth.temp + heatBoost);

      // High manifold pressure also shares a warm draft with the other hearth
      if (this.airPressure >= 50) {
        for (const other of this.hearths) {
          if (other !== hearth) {
            other.temp = Math.min(this.levelCfg.maxTemp, other.temp + 12);
          }
        }
      }

      if (batteryAssist) {
        battery.charge = Math.max(0, battery.charge - 3.2);
      }

      // Scoring
      const optimalBonus = this.airPressure >= 35 && this.airPressure <= 88 ? 15 : 0;
      const points = 25 + optimalBonus;
      this.score += points;

      // Air-jet particles from bellows nozzle into hearth
      for (let i = 0; i < 8; i++) {
        const dx = hearth.x - hearth.bellowsX;
        const dy = hearth.y - hearth.bellowsY;
        const len = Math.hypot(dx, dy) || 1;
        this.particles.spawn({
          type: "air",
          x: hearth.bellowsX + (Math.random() - 0.5) * 14,
          y: hearth.bellowsY - 14 + (Math.random() - 0.5) * 10,
          vx: (dx / len) * (190 + Math.random() * 80),
          vy: (dy / len) * (190 + Math.random() * 80),
          radius: 3.5 + Math.random() * 2,
          grow: -2,
          maxLife: 0.42,
          color: "rgba(170, 240, 255, 0.85)"
        });
      }

      this.particles.spawnFloatingText(
        hearth.bellowsX,
        hearth.bellowsY - 46,
        `+${Math.round(heatBoost)}°C  +${points}pts`,
        "#9ff7bd"
      );

      this.audio.playBellowsWhoosh(0.85 + pressureFactor * 0.45);
      return true;
    }

    activateSteamValve(valve) {
      if (!valve || valve.cooldown > 0) return false;
      const wasLeaking = valve.hasLeak;
      if (valve.active && !wasLeaking) return false;

      valve.active = true;
      valve.hasLeak = false;
      valve.cooldown = 0.6;
      const pressureBoost = wasLeaking ? 16 : 14;
      const pts = wasLeaking ? 125 : 100;
      this.airPressure = Math.min(this.levelCfg.maxPressure, this.airPressure + pressureBoost);
      this.score += pts;

      for (let i = 0; i < 8; i++) {
        this.particles.spawn({
          type: "steam",
          x: valve.x + (Math.random() - 0.5) * 16,
          y: valve.y - 8,
          vx: (Math.random() - 0.5) * 60,
          vy: -50 - Math.random() * 40,
          radius: 8,
          grow: 12,
          maxLife: 0.65
        });
      }
      this.particles.spawnFloatingText(
        valve.x,
        valve.y - 34,
        wasLeaking ? `LEAK SEALED! +${pressureBoost} PSI` : `VALVE OPEN! +${pressureBoost} PSI`,
        "#6ef7ea"
      );
      this.audio.playChime(520, 820, 0.15);
      return true;
    }

    tryCompressBellowsLevel2(clickX = null, clickY = null) {
      this.pumpCooldown = 0.16;
      this.pumpCount += 1;
      this.player.pumpAnim = 1;
      this.portableBellowsAnim = 1;

      // Also allow Spacebar/click near an inactive or leaking Steam Valve to trigger it
      for (const valve of this.valves) {
        const dValve = Math.hypot(this.player.x - valve.x, this.player.y - valve.y);
        if (dValve <= 95 && (!valve.active || valve.hasLeak)) {
          this.activateSteamValve(valve);
        }
      }

      // Find nearest chamber bellows within reach
      let bestChamber = null;
      let bestDist = Infinity;
      for (const ch of this.chambers) {
        const pDist = Math.hypot(this.player.x - ch.bellowsX, this.player.y - ch.bellowsY);
        const cDist = clickX !== null ? Math.hypot(clickX - ch.bellowsX, clickY - ch.bellowsY) : pDist;
        const scoreDist = pDist <= 165 ? pDist * 0.6 + cDist * 0.4 : pDist;
        if (scoreDist < bestDist) {
          bestDist = scoreDist;
          bestChamber = { ch, pDist };
        }
      }

      const inOptRange =
        this.airPressure >= this.levelCfg.optimalMinPressure &&
        this.airPressure <= this.levelCfg.optimalMaxPressure;

      if (bestChamber && bestChamber.pDist <= 165) {
        const ch = bestChamber.ch;
        ch.compressBellows();
        this.player.facing = ch.bellowsX >= this.player.x ? 1 : -1;

        this.airPressure = Math.min(this.levelCfg.maxPressure, this.airPressure + 11);
        const thawGain = inOptRange ? 42 : 34;

        if (!ch.activated) {
          ch.activation = Math.min(100, ch.activation + thawGain);
          this.score += 45;
          if (ch.activation >= 100) {
            ch.activated = true;
            this.score += 250;
            this.audio.playChime(660, 1080, 0.25);
            this.particles.spawnFloatingText(ch.x, ch.y - 52, `${ch.label} ACTIVATED! +250`, "#7effab");
          } else {
            this.particles.spawnFloatingText(ch.x, ch.y - 46, `THAWING ${Math.round(ch.activation)}%`, "#8cf6ff");
          }
        } else {
          this.score += 20;
          this.particles.spawnFloatingText(ch.bellowsX, ch.bellowsY - 40, "+11 PSI", "#9ff7bd");
        }

        for (let i = 0; i < 8; i++) {
          this.particles.spawn({
            type: "air",
            x: ch.bellowsX + (Math.random() - 0.5) * 14,
            y: ch.bellowsY - 12,
            vx: (ch.x - ch.bellowsX) * 1.6 + (Math.random() - 0.5) * 40,
            vy: (ch.y - ch.bellowsY) * 1.6 + (Math.random() - 0.5) * 40,
            radius: 3.5,
            grow: -1,
            maxLife: 0.42,
            color: "#9ef8ff"
          });
        }
      } else {
        // Portable bellows compression anywhere in arena
        this.airPressure = Math.min(this.levelCfg.maxPressure, this.airPressure + 9);
        this.score += 12;
        this.particles.spawnFloatingText(this.player.x, this.player.y - 42, "+9 PSI", "#b5f8ff");
      }

      this.audio.playBellowsWhoosh(0.95);
      return true;
    }

    startBellowsCompressLevel3(clickX = null, clickY = null) {
      if (!this.l3) return false;
      const b = this.levelCfg.bellowsPos;
      const pDist = Math.hypot(this.player.x - b.x, this.player.y - b.y);
      if (pDist > 185) {
        this.particles.spawnFloatingText(this.player.x, this.player.y - 42, "Move near Bellows!", "#ffd180");
        return false;
      }
      this.l3.isCompressing = true;
      this.player.facing = b.x >= this.player.x ? 1 : -1;
      this.audio.playChime(190, 290, 0.1);
      return true;
    }

    releaseBellowsLevel3() {
      if (!this.l3 || !this.l3.isCompressing) return false;
      this.l3.isCompressing = false;

      const cfg = this.levelCfg;
      const b = cfg.bellowsPos;
      const g = cfg.geyserPos;
      const stroke = Math.max(0.32, this.l3.strokeCharge);
      this.l3.strokeCharge = 0;
      this.l3.bellowsCompression = 0;
      this.pumpCount += 1;
      this.player.pumpAnim = 1;

      if (this.l3.shutterOpen) {
        const pressureAdd = 9 + stroke * 15;
        this.airPressure = Math.min(cfg.maxPressure, this.airPressure + pressureAdd);
        this.l3.pipePulse = 1;

        const inTarget =
          this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;
        const pts = inTarget ? 95 : 55;
        this.score += pts;
        this.l3.geyserCharge = Math.min(100, this.l3.geyserCharge + (inTarget ? 9 : 4));

        for (let i = 0; i < 10; i++) {
          this.particles.spawn({
            type: "air",
            x: b.x + 25,
            y: b.y - 18 + (Math.random() - 0.5) * 10,
            vx: 290 + Math.random() * 90,
            vy: (g.y - b.y) * 0.4 + (Math.random() - 0.5) * 25,
            radius: 4,
            grow: -1,
            maxLife: 0.45,
            color: "#7effcc"
          });
        }

        this.particles.spawnFloatingText(
          b.x,
          b.y - 54,
          `RELEASE! +${Math.round(pressureAdd)} PSI  +${pts}pts`,
          inTarget ? "#7effcc" : "#ffd98e"
        );
        this.audio.playBellowsWhoosh(0.85 + stroke * 0.4);
      } else {
        // Timing obstacle: pipe shutter is closed!
        this.airPressure = Math.max(0, this.airPressure - 6);
        this.score = Math.max(0, this.score - 25);
        this.audio.playIceHit();
        this.particles.spawnFloatingText(
          cfg.shutter.x,
          cfg.shutter.y - 44,
          "BLOCKED BY SHUTTER! -6 PSI",
          "#ff758f"
        );
        for (let i = 0; i < 8; i++) {
          this.particles.spawn({
            type: "steam",
            x: cfg.shutter.x - 12,
            y: cfg.shutter.y - 10,
            vx: -70 - Math.random() * 60,
            vy: -40 - Math.random() * 40,
            radius: 8,
            grow: 12,
            maxLife: 0.55
          });
        }
      }
      return true;
    }

    update(dt) {
      this.bgTime += dt;
      this.pumpCooldown = Math.max(0, this.pumpCooldown - dt);

      if (this.state === GAME_STATES.PAUSED) return;

      // Keep geysers and hearth/chamber effects visually alive on menu/title
      for (const geyser of this.geysers) {
        geyser.update(dt, this.particles, this.audio);
      }
      for (const hearth of this.hearths) {
        hearth.update(dt, this.particles);
      }
      for (const ch of this.chambers) {
        ch.update(dt, this.particles);
      }
      for (const valve of this.valves) {
        valve.update(dt, this.particles);
      }
      this.particles.update(dt);

      if (this.state !== GAME_STATES.PLAYING) return;

      if (this.currentLevelNum === 2) {
        this.updateLevel2(dt);
        return;
      }
      if (this.currentLevelNum === 3) {
        this.updateLevel3(dt);
        return;
      }
      if (this.currentLevelNum >= 4) {
        this.updateAdvancedLevel(dt);
        return;
      }

      this.elapsedTime += dt;
      this.player.update(dt, this.keys, this.levelCfg.walkBounds);

      // Update Geothermal Battery charging from nearby geysers
      for (const battery of this.batteries) {
        battery.isCharging = false;
      }

      for (const geyser of this.geysers) {
        const bat = this.batteries[geyser.linkedBatteryIndex];
        if (!bat) continue;

        const playerDist = Math.hypot(this.player.x - geyser.x, this.player.y - geyser.y);
        const nearGeyser = playerDist <= 145;

        let chargeRate = 0;
        if (geyser.state === "erupt") {
          chargeRate += 2.2; // ambient steam capture
          if (nearGeyser) {
            chargeRate += 26;
            bat.isCharging = true;
          }
        } else if (nearGeyser) {
          chargeRate += geyser.state === "rumble" ? 11 : 6.5;
          bat.isCharging = true;
        }

        if (chargeRate > 0 && bat.charge < 100) {
          bat.charge = Math.min(100, bat.charge + chargeRate * dt);
          if (bat.isCharging && Math.random() < 0.38) {
            this.particles.spawn({
              type: "energy",
              x: geyser.x + (Math.random() - 0.5) * 20,
              y: geyser.y - 34,
              targetX: bat.x,
              targetY: bat.y,
              radius: 3.6,
              grow: -1,
              maxLife: 0.48,
              color: "#4ff7e5"
            });
          }
        }
      }

      // Air pressure decay + over-pressure relief valve steam
      const extraRelief = this.airPressure > 92 ? 12 : 0;
      this.airPressure = Math.max(
        0,
        this.airPressure - (this.levelCfg.pressureDecayRate + extraRelief) * dt
      );

      if (this.airPressure > 90 && Math.random() < 0.45) {
        this.particles.spawn({
          type: "steam",
          x: this.canvas.width / 2 + (Math.random() - 0.5) * 14,
          y: 196,
          vx: (Math.random() - 0.5) * 25,
          vy: -85 - Math.random() * 40,
          radius: 9,
          grow: 15,
          maxLife: 0.85
        });
      }

      // Update Hearth cooling & check Game Over (temperature reaches 0)
      const pressureMitigation = (this.airPressure / this.levelCfg.maxPressure) * 0.28;
      for (const hearth of this.hearths) {
        const bat = this.batteries[hearth.linkedBatteryIndex];
        let batteryMitigation = 0;
        if (bat && bat.charge > 5) {
          batteryMitigation = 0.16;
          bat.charge = Math.max(0, bat.charge - 2.4 * dt);
        }

        const effectiveCooling =
          this.levelCfg.baseCoolingRate * Math.max(0.42, 1 - pressureMitigation - batteryMitigation);

        hearth.temp = Math.max(0, hearth.temp - effectiveCooling * dt);

        if (hearth.temp <= 0) {
          this.triggerGameOver(`${hearth.label} cooled down to 0°C!`);
          return;
        }
      }

      // Check 30-second stability hold condition
      const bothInTarget = this.hearths.every((h) => h.temp >= this.levelCfg.targetTemp);
      if (bothInTarget) {
        this.holdGraceTimer = 0;
        this.holdTimer += dt;
        this.score += 18 * dt;
        if (this.holdTimer > this.bestHoldTimer) {
          this.bestHoldTimer = this.holdTimer;
        }

        if (this.holdTimer >= this.levelCfg.holdDurationRequired) {
          this.holdTimer = this.levelCfg.holdDurationRequired;
          this.triggerLevelComplete();
          return;
        }
      } else if (this.holdTimer > 0) {
        this.holdGraceTimer += dt;
        if (this.holdGraceTimer >= this.levelCfg.holdGraceSeconds) {
          this.holdTimer = 0;
          this.holdGraceTimer = 0;
          this.particles.spawnFloatingText(
            this.canvas.width / 2,
            150,
            "HOLD RESET — KEEP BOTH HEARTHS ≥ 550°C!",
            "#ff7675"
          );
        }
      }

      this.updateHUD();
    }

    updateLevel2(dt) {
      const cfg = this.levelCfg;
      this.elapsedTime += dt;
      this.timeRemaining = Math.max(0, this.timeRemaining - dt);
      this.playerInvuln = Math.max(0, this.playerInvuln - dt);
      this.portableBellowsAnim = Math.max(0, this.portableBellowsAnim - dt * 5);

      this.player.update(dt, this.keys, cfg.walkBounds);

      // Difficulty scaling based on activated chambers
      const activatedCount = this.chambers.filter((c) => c.activated).length;
      const difficultyMult = 1 + activatedCount * 0.12;

      // Update moving ice obstacles & player collision
      for (const ice of this.iceObstacles) {
        ice.update(dt, difficultyMult);
        const dist = Math.hypot(this.player.x - ice.x, this.player.y - ice.y);
        if (dist <= ice.radius + 15 && this.playerInvuln <= 0) {
          this.health = Math.max(0, this.health - 20);
          this.airPressure = Math.max(0, this.airPressure - 6);
          this.playerInvuln = 1.15;
          this.audio.playIceHit();
          this.particles.spawnFloatingText(this.player.x, this.player.y - 44, "-20 HP ICE HIT!", "#ff758f");
          for (let i = 0; i < 10; i++) {
            this.particles.spawn({
              type: "air",
              x: this.player.x,
              y: this.player.y,
              vx: (Math.random() - 0.5) * 180,
              vy: (Math.random() - 0.5) * 180,
              radius: 3.5,
              grow: -2,
              maxLife: 0.45,
              color: "#9ef4ff"
            });
          }
          if (this.health <= 0) {
            this.triggerGameOver("Suit integrity failed from frozen ice impacts!");
            return;
          }
        }
      }

      // Stepping onto Steam Valves activates them or seals leaks
      for (const valve of this.valves) {
        const dValve = Math.hypot(this.player.x - valve.x, this.player.y - valve.y);
        if (dValve <= 44 && (!valve.active || valve.hasLeak)) {
          this.activateSteamValve(valve);
        }
      }

      // Periodic Steam Pressure Leaks
      this.leakTimer -= dt;
      if (this.leakTimer <= 0) {
        const candidates = this.valves.filter((v) => !v.hasLeak);
        if (candidates.length > 0) {
          const chosen = candidates[Math.floor(Math.random() * candidates.length)];
          chosen.hasLeak = true;
          this.particles.spawnFloatingText(chosen.x, chosen.y - 36, "STEAM LEAK!", "#ff9d2e");
        }
        this.leakTimer = Math.max(6.2, 9.6 - activatedCount * 1.1);
      }

      // Collect & respawn Geothermal Energy Cells
      for (let i = this.energyCells.length - 1; i >= 0; i--) {
        const cell = this.energyCells[i];
        const dCell = Math.hypot(this.player.x - cell.x, this.player.y - cell.y);
        if (dCell <= 38) {
          this.energyCells.splice(i, 1);
          this.energyCollected += 1;
          this.score += 150;
          this.health = Math.min(100, this.health + 8);
          this.airPressure = Math.min(cfg.maxPressure, this.airPressure + 6);
          this.audio.playChime(740, 1180, 0.16);
          this.particles.spawnFloatingText(cell.x, cell.y - 26, "+1 ENERGY  +150pts", "#74fff0");
        }
      }

      if (this.energyCells.length < 3) {
        this.cellRespawnTimer += dt;
        if (this.cellRespawnTimer >= 3.8) {
          this.cellRespawnTimer = 0;
          const freePts = cfg.energySpawnPoints.filter(
            (pt) => !this.energyCells.some((c) => Math.hypot(c.x - pt.x, c.y - pt.y) < 30)
          );
          if (freePts.length > 0) {
            const pick = freePts[Math.floor(Math.random() * freePts.length)];
            this.energyCells.push({
              id: `ec-${Date.now()}-${Math.random()}`,
              x: pick.x,
              y: pick.y,
              bobOffset: Math.random() * 3
            });
          }
        }
      }

      // Pressure decay from base drain + leaks - active valve support
      const leakCount = this.valves.filter((v) => v.hasLeak).length;
      const activeValveCount = this.valves.filter((v) => v.active && !v.hasLeak).length;
      const netDecay =
        cfg.pressureDecayRate + leakCount * cfg.leakDrainRate - activeValveCount * 0.45;
      this.airPressure = Math.max(0, Math.min(cfg.maxPressure, this.airPressure - Math.max(1.2, netDecay) * dt));

      // Check Losing Conditions: Timer == 0 or Critically Low Pressure
      if (this.timeRemaining <= 0) {
        this.triggerGameOver("Time expired before all three chambers stabilized!");
        return;
      }
      if (this.airPressure <= cfg.criticalLowPressure) {
        this.triggerGameOver("Steam pressure dropped critically low!");
        return;
      }

      // Check Winning Condition: All 3 chambers activated + maintain optimal pressure
      const inOptimal =
        this.airPressure >= cfg.optimalMinPressure &&
        this.airPressure <= cfg.optimalMaxPressure;

      if (activatedCount === this.chambers.length && inOptimal) {
        this.holdTimer += dt;
        this.score += 22 * dt;
        if (this.holdTimer >= cfg.stabilizeRequired) {
          this.holdTimer = cfg.stabilizeRequired;
          this.triggerLevelComplete();
          return;
        }
      } else if (activatedCount === this.chambers.length && !inOptimal && this.holdTimer > 0) {
        this.holdTimer = Math.max(0, this.holdTimer - dt * 0.65);
      }

      this.updateHUD();
    }

    updateLevel3(dt) {
      const cfg = this.levelCfg;
      const l3 = this.l3;
      this.elapsedTime += dt;
      this.playerInvuln = Math.max(0, this.playerInvuln - dt);
      l3.reliefCooldown = Math.max(0, l3.reliefCooldown - dt);
      l3.pipePulse = Math.max(0, l3.pipePulse - dt * 2.1);

      this.player.update(dt, this.keys, cfg.walkBounds);

      // Smooth bellows compress & release charging
      const b = cfg.bellowsPos;
      const nearBellows = Math.hypot(this.player.x - b.x, this.player.y - b.y) <= 185;
      if (l3.isCompressing && nearBellows) {
        l3.strokeCharge = Math.min(1, l3.strokeCharge + dt * 1.45);
        l3.bellowsCompression = l3.strokeCharge;
      } else if (!l3.isCompressing) {
        l3.bellowsCompression = Math.max(0, l3.bellowsCompression - dt * 5.0);
      }

      // Conduit shutter timing cycle
      const period = cfg.shutter.openDuration + cfg.shutter.closedDuration;
      l3.shutterClock = (l3.shutterClock + dt) % period;
      l3.shutterOpen = l3.shutterClock < cfg.shutter.openDuration;

      // Moving mineral crust obstacles
      for (const obs of l3.obstacles) {
        obs.update(dt, 1);
        const dist = Math.hypot(this.player.x - obs.x, this.player.y - obs.y);
        if (dist <= obs.radius + 15 && this.playerInvuln <= 0) {
          this.playerInvuln = 1.05;
          this.score = Math.max(0, this.score - 60);
          this.airPressure = Math.max(0, this.airPressure - 7);
          this.audio.playIceHit();
          this.particles.spawnFloatingText(this.player.x, this.player.y - 42, "OBSTACLE HIT! -7 PSI", "#ff758f");
        }
      }

      // Steam crystals (collectibles for score & pressure balancing)
      for (let i = l3.crystals.length - 1; i >= 0; i--) {
        const c = l3.crystals[i];
        if (Math.hypot(this.player.x - c.x, this.player.y - c.y) <= 38) {
          l3.crystals.splice(i, 1);
          l3.crystalsCollected += 1;
          this.score += 100;
          // Nudge pressure gently toward the center of the 50–78 PSI band
          if (this.airPressure > cfg.targetMaxPressure) {
            this.airPressure = Math.max(cfg.targetMinPressure, this.airPressure - 10);
          } else if (this.airPressure < cfg.targetMinPressure) {
            this.airPressure = Math.min(cfg.targetMaxPressure, this.airPressure + 8);
          }
          this.audio.playChime(620, 980, 0.15);
          this.particles.spawnFloatingText(c.x, c.y - 26, "+1 CRYSTAL  +100pts", "#7effcc");
        }
      }

      if (l3.crystals.length < 2) {
        l3.crystalRespawnTimer += dt;
        if (l3.crystalRespawnTimer >= 4.2) {
          l3.crystalRespawnTimer = 0;
          const freePts = cfg.crystalSpawnPoints.filter(
            (pt) => !l3.crystals.some((c) => Math.hypot(c.x - pt.x, c.y - pt.y) < 30)
          );
          if (freePts.length > 0) {
            const pick = freePts[Math.floor(Math.random() * freePts.length)];
            l3.crystals.push({
              id: `cry-${Date.now()}-${Math.random()}`,
              x: pick.x,
              y: pick.y,
              bobOffset: Math.random() * 3
            });
          }
        }
      }

      // Relief Valve interaction (bleeds excess pressure safely)
      const rv = cfg.reliefValvePos;
      if (Math.hypot(this.player.x - rv.x, this.player.y - rv.y) <= 44 && l3.reliefCooldown <= 0 && this.airPressure > 65) {
        l3.reliefCooldown = 0.75;
        this.airPressure = Math.max(40, this.airPressure - 14);
        this.score += 40;
        this.audio.playBellowsWhoosh(1.25);
        this.particles.spawnFloatingText(rv.x, rv.y - 34, "RELIEF VENT! -14 PSI", "#9ef8ff");
        for (let i = 0; i < 8; i++) {
          this.particles.spawn({
            type: "steam",
            x: rv.x + (Math.random() - 0.5) * 14,
            y: rv.y - 10,
            vx: (Math.random() - 0.5) * 50,
            vy: -75 - Math.random() * 40,
            radius: 8,
            grow: 12,
            maxLife: 0.65
          });
        }
      }

      // Natural pressure decay
      this.airPressure = Math.max(0, this.airPressure - cfg.pressureDecayRate * dt);

      // Geyser activation & steam particles
      const inTarget =
        this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;

      if (inTarget) {
        l3.geyserCharge = Math.min(100, l3.geyserCharge + cfg.geyserChargeRate * dt);
        this.score += 20 * dt;
        if (Math.random() < 0.45) {
          this.particles.spawn({
            type: "steam",
            x: cfg.geyserPos.x + (Math.random() - 0.5) * 28,
            y: cfg.geyserPos.y - 20,
            vx: (Math.random() - 0.5) * 28,
            vy: -75 - (l3.geyserCharge / 100) * 85,
            radius: 10 + Math.random() * 8,
            grow: 18,
            maxLife: 1.0
          });
        }
      } else {
        // Gentle settle if out of target band
        l3.geyserCharge = Math.max(0, l3.geyserCharge - 1.6 * dt);
        if (this.airPressure > cfg.targetMaxPressure && Math.random() < 0.35) {
          this.particles.spawn({
            type: "steam",
            x: cfg.geyserPos.x + (Math.random() - 0.5) * 24,
            y: cfg.geyserPos.y - 18,
            vx: (Math.random() - 0.5) * 60,
            vy: -115,
            radius: 11,
            grow: 18,
            maxLife: 0.75
          });
        }
      }

      if (l3.geyserCharge >= 100) {
        l3.geyserCharge = 100;
        this.triggerLevelComplete();
        return;
      }

      this.updateHUD();
    }

    // =========================================================================
    // LEVELS 4–10 MECHANICS ENGINE
    // =========================================================================
    handleAdvancedSpaceDown() {
      const cfg = this.levelCfg;
      const adv = this.adv;
      if (!adv) return;

      // Also allow Space near a splitter or leaking valve if player isn't at a bellows
      if (cfg.holdStyleBellows && cfg.bellowsPos) {
        const distB = Math.hypot(this.player.x - cfg.bellowsPos.x, this.player.y - cfg.bellowsPos.y);
        if (distB <= 185) {
          adv.isCompressing = true;
          this.player.facing = cfg.bellowsPos.x >= this.player.x ? 1 : -1;
          this.audio.playChime(195, 295, 0.09);
          return;
        }
        if (cfg.splitterPos && Math.hypot(this.player.x - cfg.splitterPos.x, this.player.y - cfg.splitterPos.y) <= 85) {
          this.cycleSplitterMode();
          return;
        }
        this.particles.spawnFloatingText(this.player.x, this.player.y - 42, "Move near Bellows!", "#ffd180");
        return;
      }

      // Hearth-based levels (5, 7, 10)
      this.pumpAdvancedHearth();
    }

    handleAdvancedMouseDown(cx, cy) {
      const cfg = this.levelCfg;
      const adv = this.adv;
      if (!adv) return;

      // Clicking near the splitter cycles it directly if player is close enough or anywhere on splitter icon
      if (cfg.splitterPos && Math.hypot(cx - cfg.splitterPos.x, cy - cfg.splitterPos.y) <= 52) {
        this.cycleSplitterMode();
        return;
      }

      if (cfg.holdStyleBellows && cfg.bellowsPos) {
        this.handleAdvancedSpaceDown();
        return;
      }

      this.pumpAdvancedHearth(cx, cy);
    }

    handleAdvancedInteract() {
      const cfg = this.levelCfg;
      if (cfg.splitterPos && Math.hypot(this.player.x - cfg.splitterPos.x, this.player.y - cfg.splitterPos.y) <= 105) {
        this.cycleSplitterMode();
        return;
      }
      for (const valve of this.valves) {
        if (Math.hypot(this.player.x - valve.x, this.player.y - valve.y) <= 85 && (!valve.active || valve.hasLeak)) {
          this.activateSteamValve(valve);
          return;
        }
      }
      const rvs = cfg.reliefValves || (cfg.reliefValvePos ? [cfg.reliefValvePos] : []);
      for (const rv of rvs) {
        if (Math.hypot(this.player.x - rv.x, this.player.y - rv.y) <= 85) {
          this.triggerAdvancedRelief(rv);
          return;
        }
      }
    }

    cycleSplitterMode() {
      const adv = this.adv;
      const cfg = this.levelCfg;
      if (!adv || !cfg.splitterPos || adv.splitterCooldown > 0) return false;
      adv.splitterCooldown = 0.55;
      const order = ["both", "upper", "lower"];
      const idx = order.indexOf(adv.splitterMode);
      adv.splitterMode = order[(idx + 1) % order.length];
      const labels = { both: "SPLIT (50/50)", upper: "NORTH PATH (100%)", lower: "SOUTH PATH (100%)" };
      this.audio.playChime(460, 740, 0.12);
      this.particles.spawnFloatingText(
        cfg.splitterPos.x,
        cfg.splitterPos.y - 38,
        `ROUTE: ${labels[adv.splitterMode]}`,
        "#74fff0"
      );
      return true;
    }

    triggerAdvancedRelief(rv) {
      const adv = this.adv;
      const cfg = this.levelCfg;
      if (!adv || adv.reliefCooldown > 0) return false;
      const minRelief = cfg.mode === "pressure_control" ? 50 : 62;
      if (this.airPressure <= minRelief) return false;

      adv.reliefCooldown = 0.68;
      const ventAmount = cfg.mode === "pressure_control" ? 18 : 15;
      this.airPressure = Math.max(38, this.airPressure - ventAmount);
      adv.overloadStress = Math.max(0, adv.overloadStress - 24);
      this.score += 55;
      this.audio.playBellowsWhoosh(1.25);
      this.particles.spawnFloatingText(rv.x, rv.y - 34, `RELIEF VENT! -${ventAmount} PSI`, "#9ef8ff");
      for (let i = 0; i < 8; i++) {
        this.particles.spawn({
          type: "steam",
          x: rv.x + (Math.random() - 0.5) * 14,
          y: rv.y - 10,
          vx: (Math.random() - 0.5) * 55,
          vy: -80 - Math.random() * 45,
          radius: 8,
          grow: 12,
          maxLife: 0.65
        });
      }
      return true;
    }

    releaseAdvancedBellows() {
      const cfg = this.levelCfg;
      const adv = this.adv;
      if (!adv || !adv.isCompressing) return false;
      adv.isCompressing = false;

      const b = cfg.bellowsPos;
      const stroke = Math.max(0.35, adv.strokeCharge);
      adv.strokeCharge = 0;
      adv.bellowsCompression = 0;
      this.pumpCount += 1;
      this.player.pumpAnim = 1;

      // Split steam path levels (Level 4 & Level 9)
      if (adv.targets.length > 0) {
        const routedIndices =
          adv.splitterMode === "upper" ? [0] : adv.splitterMode === "lower" ? [1] : [0, 1];
        const openTargets = routedIndices.filter((i) => adv.targets[i]?.shutterOpen);

        if (openTargets.length === 0) {
          this.airPressure = Math.max(0, this.airPressure - 7);
          this.score = Math.max(0, this.score - 20);
          this.audio.playIceHit();
          this.particles.spawnFloatingText(b.x, b.y - 52, "ROUTED SHUTTER CLOSED! -7 PSI", "#ff758f");
          return false;
        }

        const pressureAdd = 9 + stroke * 13;
        this.airPressure = Math.min(cfg.maxPressure, this.airPressure + pressureAdd);
        adv.pipePulse = 1;

        const splitShare = routedIndices.length === 2 ? 0.62 : 1.0;
        const chargeBoost = (11 + stroke * 14) * splitShare;
        for (const idx of openTargets) {
          const tgt = adv.targets[idx];
          tgt.charge = Math.min(100, tgt.charge + chargeBoost);
          tgt.pipePulse = 1;
        }

        const inBand =
          this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;
        const pts = (inBand ? 95 : 55) + (openTargets.length === 2 ? 25 : 0);
        this.score += pts;

        for (let i = 0; i < 10; i++) {
          this.particles.spawn({
            type: "air",
            x: b.x + 24,
            y: b.y - 16,
            vx: 260 + Math.random() * 90,
            vy: (Math.random() - 0.5) * 40,
            radius: 4,
            grow: -1,
            maxLife: 0.42,
            color: "#7effcc"
          });
        }
        this.particles.spawnFloatingText(
          b.x,
          b.y - 52,
          `STEAM PULSE! +${Math.round(chargeBoost)}%  +${pts}pts`,
          "#7effcc"
        );
        this.audio.playBellowsWhoosh(0.85 + stroke * 0.4);
        return true;
      }

      // Pressure Control (Level 8): pumping when shutter is OPEN stabilizes pressure & charges core
      if (cfg.mode === "pressure_control") {
        if (adv.shutterOpen) {
          adv.pipePulse = 1;
          // Channels pressure productively toward optimal 58 PSI center & charges core
          if (this.airPressure > 64) {
            this.airPressure = Math.max(54, this.airPressure - (6 + stroke * 8));
          } else {
            this.airPressure = Math.min(72, this.airPressure + (5 + stroke * 6));
          }
          adv.overloadStress = Math.max(0, adv.overloadStress - 8);
          const chargeAdd = 7 + stroke * 7;
          adv.geyserCharge = Math.min(100, adv.geyserCharge + chargeAdd);
          this.score += 95;
          this.particles.spawnFloatingText(b.x, b.y - 52, `CHANNELED! +${Math.round(chargeAdd)}% CORE`, "#7effcc");
          this.audio.playBellowsWhoosh(0.95);
        } else {
          // Pumping into closed shutter causes dangerous backpressure spike!
          this.airPressure = Math.min(cfg.maxPressure, this.airPressure + 14);
          adv.overloadStress = Math.min(100, adv.overloadStress + 12);
          this.audio.playIceHit();
          this.particles.spawnFloatingText(cfg.shutter.x, cfg.shutter.y - 46, "BACKPRESSURE SPIKE! +14 PSI", "#ff6b6b");
        }
        return true;
      }

      // Level 6 (Geyser Timing)
      if (adv.shutterOpen) {
        const pressureAdd = 10 + stroke * 15;
        this.airPressure = Math.min(cfg.maxPressure, this.airPressure + pressureAdd);
        adv.pipePulse = 1;
        const inTarget =
          this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;
        const pts = inTarget ? 100 : 55;
        this.score += pts;
        adv.geyserCharge = Math.min(100, adv.geyserCharge + (inTarget ? 10 : 4.5));
        this.particles.spawnFloatingText(b.x, b.y - 52, `PULSE! +${Math.round(pressureAdd)} PSI`, "#7effcc");
        this.audio.playBellowsWhoosh(0.9 + stroke * 0.35);
      } else {
        this.airPressure = Math.max(0, this.airPressure - 6);
        this.score = Math.max(0, this.score - 25);
        this.audio.playIceHit();
        this.particles.spawnFloatingText(cfg.shutter.x, cfg.shutter.y - 44, "BLOCKED BY SHUTTER! -6 PSI", "#ff758f");
      }
      return true;
    }

    pumpAdvancedHearth(clickX = null, clickY = null) {
      if (this.pumpCooldown > 0) return false;
      const cfg = this.levelCfg;
      const adv = this.adv;
      const target = this.getNearestBellows(clickX, clickY);
      if (!target) return false;

      if (target.playerDist > this.player.reachRadius) {
        this.particles.spawnFloatingText(this.player.x, this.player.y - 42, "Move closer to a bellows!", "#ffb86c");
        return false;
      }

      const hearth = target.hearth;
      const isCoreShutterBlocked = cfg.mode === "ultimate_boss" && hearth.id === "f10-core" && !adv.shutterOpen;
      if (isCoreShutterBlocked) {
        this.pumpCooldown = 0.2;
        this.airPressure = Math.min(cfg.maxPressure, this.airPressure + 9);
        this.audio.playIceHit();
        this.particles.spawnFloatingText(cfg.shutter.x, cfg.shutter.y - 28, "CALDERA SHUTTER CLOSED!", "#ff758f");
        return false;
      }

      const battery = this.batteries[hearth.linkedBatteryIndex];
      this.pumpCooldown = 0.14;
      this.pumpCount += 1;
      this.player.pumpAnim = 1;
      this.player.facing = hearth.bellowsX >= this.player.x ? 1 : -1;
      hearth.compressBellows();

      const batteryAssist = battery && battery.charge > 8 ? 1 : 0;
      const pressureGain = 10 + (batteryAssist ? 3 : 0);
      this.airPressure = Math.min(cfg.maxPressure, this.airPressure + pressureGain);

      const pressureFactor = this.airPressure / cfg.maxPressure;
      const heatBoost = 82 + pressureFactor * 42 + (batteryAssist ? 16 : 0);
      hearth.temp = Math.min(cfg.maxTemp, hearth.temp + heatBoost);

      if (batteryAssist) {
        battery.charge = Math.max(0, battery.charge - 2.6);
      }

      // Warm manifold draft if pressure is healthy
      if (this.airPressure >= 48) {
        for (const other of this.hearths) {
          if (other !== hearth) {
            other.temp = Math.min(cfg.maxTemp, other.temp + 14);
          }
        }
      }

      const inBand =
        this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;
      const pts = inBand ? 45 : 25;
      this.score += pts;

      if (cfg.mode === "ultimate_boss" && inBand) {
        adv.geyserCharge = Math.min(100, adv.geyserCharge + 1.8);
      }

      for (let i = 0; i < 8; i++) {
        const dx = hearth.x - hearth.bellowsX;
        const dy = hearth.y - hearth.bellowsY;
        const len = Math.hypot(dx, dy) || 1;
        this.particles.spawn({
          type: "air",
          x: hearth.bellowsX + (Math.random() - 0.5) * 14,
          y: hearth.bellowsY - 14,
          vx: (dx / len) * (200 + Math.random() * 75),
          vy: (dy / len) * (200 + Math.random() * 75),
          radius: 3.5,
          grow: -2,
          maxLife: 0.4,
          color: "rgba(170, 240, 255, 0.85)"
        });
      }

      this.particles.spawnFloatingText(
        hearth.bellowsX,
        hearth.bellowsY - 46,
        `+${Math.round(heatBoost)}°C  +${pts}pts`,
        "#9ff7bd"
      );
      this.audio.playBellowsWhoosh(0.85 + pressureFactor * 0.45);
      return true;
    }

    updateAdvancedLevel(dt) {
      const cfg = this.levelCfg;
      const adv = this.adv;
      this.elapsedTime += dt;
      this.playerInvuln = Math.max(0, this.playerInvuln - dt);
      adv.reliefCooldown = Math.max(0, adv.reliefCooldown - dt);
      adv.splitterCooldown = Math.max(0, adv.splitterCooldown - dt);
      adv.pipePulse = Math.max(0, adv.pipePulse - dt * 2.1);

      if (cfg.timeLimit) {
        this.timeRemaining = Math.max(0, this.timeRemaining - dt);
      }

      // High-Speed Dash (Levels 5, 9, 10)
      const shiftHeld = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight");
      const totalBatCharge = this.batteries.reduce((sum, b) => sum + b.charge, 0);
      const canDash = Boolean(cfg.hasDash && shiftHeld && totalBatCharge > 6);
      const isDashing = this.player.update(dt, this.keys, cfg.walkBounds, canDash);

      if (cfg.hasDash && shiftHeld && totalBatCharge <= 6 && Math.random() < 0.08) {
        this.particles.spawnFloatingText(this.player.x, this.player.y - 42, "LOW BATTERY FOR DASH!", "#ff9d2e");
      }

      if (isDashing) {
        const drainPerBat = (22 * dt) / Math.max(1, this.batteries.length);
        for (const b of this.batteries) {
          b.charge = Math.max(0, b.charge - drainPerBat);
        }
        if (Math.random() < 0.65) {
          this.particles.spawn({
            type: "air",
            x: this.player.x - this.player.facing * 10,
            y: this.player.y + 4,
            vx: -this.player.vx * 0.25 + (Math.random() - 0.5) * 30,
            vy: -this.player.vy * 0.25 + (Math.random() - 0.5) * 30,
            radius: 5,
            grow: 5,
            maxLife: 0.32,
            color: "rgba(100, 245, 255, 0.72)"
          });
        }
      }

      // Battery recharge from geysers
      for (const bat of this.batteries) {
        bat.isCharging = false;
      }
      for (const geyser of this.geysers) {
        const bat = this.batteries[geyser.linkedBatteryIndex];
        if (!bat) continue;
        const near = Math.hypot(this.player.x - geyser.x, this.player.y - geyser.y) <= 135;
        let rate = geyser.state === "erupt" ? 2.8 : 0;
        if (near) {
          rate += geyser.state === "erupt" ? 32 : geyser.state === "rumble" ? 16 : 9;
          bat.isCharging = true;
        }
        if (rate > 0 && bat.charge < 100) {
          bat.charge = Math.min(100, bat.charge + rate * dt);
          if (bat.isCharging && Math.random() < 0.35) {
            this.particles.spawn({
              type: "energy",
              x: geyser.x + (Math.random() - 0.5) * 16,
              y: geyser.y - 26,
              targetX: bat.x,
              targetY: bat.y,
              radius: 3.4,
              grow: -1,
              maxLife: 0.42,
              color: "#4ff7e5"
            });
          }
        }
      }

      // Hold-style bellows charging
      if (cfg.holdStyleBellows && cfg.bellowsPos) {
        const nearB = Math.hypot(this.player.x - cfg.bellowsPos.x, this.player.y - cfg.bellowsPos.y) <= 185;
        if (adv.isCompressing && nearB) {
          adv.strokeCharge = Math.min(1, adv.strokeCharge + dt * 1.55);
          adv.bellowsCompression = adv.strokeCharge;
        } else if (!adv.isCompressing) {
          adv.bellowsCompression = Math.max(0, adv.bellowsCompression - dt * 5.0);
        }
      }

      // Splitter proximity auto-toggle on step (with cooldown)
      if (cfg.splitterPos && Math.hypot(this.player.x - cfg.splitterPos.x, this.player.y - cfg.splitterPos.y) <= 36) {
        this.cycleSplitterMode();
      }

      // Single shutter timing
      if (cfg.shutter) {
        const p = cfg.shutter.openDuration + cfg.shutter.closedDuration;
        adv.shutterClock = (adv.shutterClock + dt) % p;
        adv.shutterOpen = adv.shutterClock < cfg.shutter.openDuration;
      }

      // Split-target shutters & passive flow charging (Levels 4 & 9)
      for (let i = 0; i < adv.targets.length; i++) {
        const tgt = adv.targets[i];
        tgt.pipePulse = Math.max(0, tgt.pipePulse - dt * 2.1);
        if (tgt.shutter) {
          const p = tgt.shutter.openDuration + tgt.shutter.closedDuration;
          tgt.shutterClock = (tgt.shutterClock + dt) % p;
          tgt.shutterOpen = tgt.shutterClock < tgt.shutter.openDuration;
        }
        const isRouted =
          adv.splitterMode === "both" ||
          (adv.splitterMode === "upper" && i === 0) ||
          (adv.splitterMode === "lower" && i === 1);
        const inBand =
          this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;

        if (isRouted && tgt.shutterOpen && inBand && tgt.charge < 100) {
          const mult = adv.splitterMode === "both" ? 0.58 : 1.0;
          tgt.charge = Math.min(100, tgt.charge + (cfg.targetChargeRate || 8.0) * mult * dt);
          this.score += 14 * dt;
        }
      }

      // Timed Eruption Hazard Vents (Levels 6, 9, 10)
      for (const ev of adv.eruptionVents) {
        if (ev.minPhase && adv.bossPhase < ev.minPhase) {
          ev.state = "dormant";
          continue;
        }
        ev.clock = (ev.clock + dt) % ev.cyclePeriod;
        if (ev.clock < ev.safeDuration) {
          ev.state = "safe";
        } else if (ev.clock < ev.safeDuration + ev.warnDuration) {
          ev.state = "warn";
        } else {
          ev.state = "erupt";
          if (Math.random() < 0.45) {
            this.particles.spawn({
              type: "steam",
              x: ev.x + (Math.random() - 0.5) * 26,
              y: ev.y - 12,
              vx: (Math.random() - 0.5) * 35,
              vy: -95 - Math.random() * 55,
              radius: 10 + Math.random() * 6,
              grow: 14,
              maxLife: 0.6
            });
          }
          const distEv = Math.hypot(this.player.x - ev.x, this.player.y - ev.y);
          if (distEv <= ev.radius - 6 && this.playerInvuln <= 0) {
            this.health = Math.max(0, this.health - 24);
            this.airPressure = Math.max(0, this.airPressure - 6);
            this.playerInvuln = 1.05;
            this.audio.playIceHit();
            this.particles.spawnFloatingText(this.player.x, this.player.y - 44, "-24 HP SCALDING GEYSER!", "#ff6b6b");
            if (this.health <= 0) {
              this.triggerGameOver("Suit integrity failed from scalding geyser eruption!");
              return;
            }
          }
        }
      }

      // Moving Obstacles
      const obsSpeedMult = cfg.mode === "ultimate_boss" ? 1 + (adv.bossPhase - 1) * 0.16 : 1;
      for (const obs of adv.obstacles) {
        obs.update(dt, obsSpeedMult);
        const dist = Math.hypot(this.player.x - obs.x, this.player.y - obs.y);
        if (dist <= obs.radius + 15 && this.playerInvuln <= 0) {
          this.health = Math.max(0, this.health - 20);
          this.airPressure = Math.max(0, this.airPressure - 6);
          this.playerInvuln = 1.05;
          this.score = Math.max(0, this.score - 50);
          this.audio.playIceHit();
          this.particles.spawnFloatingText(this.player.x, this.player.y - 44, "-20 HP HAZARD HIT!", "#ff758f");
          if (this.health <= 0) {
            this.triggerGameOver("Suit integrity failed from geothermal hazard impacts!");
            return;
          }
        }
      }

      // Steam Valve Leaks (Levels 7 & 10)
      if (this.valves.length > 0) {
        for (const valve of this.valves) {
          const dValve = Math.hypot(this.player.x - valve.x, this.player.y - valve.y);
          if (dValve <= 42 && (!valve.active || valve.hasLeak)) {
            this.activateSteamValve(valve);
          }
        }
        adv.leakTimer -= dt;
        if (adv.leakTimer <= 0) {
          const candidates = this.valves.filter((v) => !v.hasLeak);
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            pick.hasLeak = true;
            this.particles.spawnFloatingText(pick.x, pick.y - 34, "MANIFOLD LEAK!", "#ff9d2e");
          }
          adv.leakTimer = cfg.mode === "ultimate_boss" ? Math.max(6.0, 9.5 - adv.bossPhase * 1.1) : 8.5;
        }
      }

      // Relief Valve(s)
      const reliefList = cfg.reliefValves || (cfg.reliefValvePos ? [cfg.reliefValvePos] : []);
      for (const rv of reliefList) {
        if (Math.hypot(this.player.x - rv.x, this.player.y - rv.y) <= 44) {
          this.triggerAdvancedRelief(rv);
        }
      }

      // Crystals / Energy Pickups
      for (let i = adv.crystals.length - 1; i >= 0; i--) {
        const c = adv.crystals[i];
        if (Math.hypot(this.player.x - c.x, this.player.y - c.y) <= 38) {
          adv.crystals.splice(i, 1);
          adv.crystalsCollected += 1;
          this.score += 120;
          this.health = Math.min(100, this.health + 10);
          for (const b of this.batteries) {
            b.charge = Math.min(100, b.charge + 24);
          }
          if (this.airPressure > cfg.targetMaxPressure) {
            this.airPressure = Math.max(cfg.targetMinPressure, this.airPressure - 9);
          } else if (this.airPressure < cfg.targetMinPressure) {
            this.airPressure = Math.min(cfg.targetMaxPressure, this.airPressure + 8);
          }
          this.audio.playChime(650, 1020, 0.15);
          this.particles.spawnFloatingText(c.x, c.y - 26, "+1 ENERGY  +120pts", "#7effcc");
        }
      }

      if (adv.crystals.length < 2 && cfg.crystalSpawnPoints?.length) {
        adv.crystalRespawnTimer += dt;
        if (adv.crystalRespawnTimer >= 4.0) {
          adv.crystalRespawnTimer = 0;
          const freePts = cfg.crystalSpawnPoints.filter(
            (pt) => !adv.crystals.some((c) => Math.hypot(c.x - pt.x, c.y - pt.y) < 30)
          );
          if (freePts.length > 0) {
            const pick = freePts[Math.floor(Math.random() * freePts.length)];
            adv.crystals.push({
              id: `adv-cry-${Date.now()}-${Math.random()}`,
              x: pick.x,
              y: pick.y,
              bobOffset: Math.random() * 3
            });
          }
        }
      }

      // Pressure Dynamics & Overload Control
      const leakCount = this.valves.filter((v) => v.hasLeak).length;
      if (cfg.mode === "pressure_control") {
        adv.surgeTimer -= dt;
        if (adv.surgeTimer <= 0) {
          adv.surgeActive = 3.5;
          adv.surgeTimer = 10.5;
          this.particles.spawnFloatingText(this.canvas.width / 2, 130, "THERMAL SURGE! VENT EXCESS PSI!", "#ff9d2e");
        }
        adv.surgeActive = Math.max(0, adv.surgeActive - dt);
        const surgeBoost = adv.surgeActive > 0 ? 3.2 : 0;
        this.airPressure = Math.min(cfg.maxPressure, this.airPressure + (cfg.surgeRate + surgeBoost) * dt);
      } else {
        // Periodic thermal pressure surge in L9 / L10 Boss Phase 2+
        let surgeDelta = 0;
        if (cfg.mode === "geothermal_basin" || (cfg.mode === "ultimate_boss" && adv.bossPhase >= 2)) {
          adv.surgeTimer -= dt;
          if (adv.surgeTimer <= 0) {
            adv.surgeActive = 3.2;
            adv.surgeTimer = cfg.mode === "ultimate_boss" ? 11.5 : 12.5;
            this.particles.spawnFloatingText(this.canvas.width / 2, 125, "CALDERA PRESSURE SURGE!", "#ff9d2e");
          }
          adv.surgeActive = Math.max(0, adv.surgeActive - dt);
          if (adv.surgeActive > 0) surgeDelta = 7.5;
        }
        const decay = (cfg.pressureDecayRate || 3.4) + leakCount * (cfg.leakDrainRate || 2.8);
        this.airPressure = Math.max(0, Math.min(cfg.maxPressure, this.airPressure + (surgeDelta - decay) * dt));
      }

      // Overload Stress check (Levels 8, 9, 10)
      if (cfg.overloadThreshold) {
        if (this.airPressure > cfg.overloadThreshold) {
          const stressRate = this.airPressure >= 94 ? 24 : 13;
          adv.overloadStress = Math.min(100, adv.overloadStress + stressRate * dt);
          if (adv.overloadStress >= 100) {
            this.triggerGameOver("Pressure overload ruptured the geothermal manifold!");
            return;
          }
        } else {
          adv.overloadStress = Math.max(0, adv.overloadStress - 14 * dt);
        }
      }

      // Low-pressure check on furnace / pressure-control levels
      if ((cfg.mode === "battery_forge" || cfg.mode === "pressure_control" || cfg.mode === "ultimate_boss") && this.airPressure <= 2) {
        this.triggerGameOver("Manifold pressure collapsed to critical 0 PSI!");
        return;
      }

      // Hearths / Furnaces thermal update & steam distribution (Levels 5, 7, 10)
      if (this.hearths.length > 0) {
        const inBand =
          this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;
        const pressureMit = (this.airPressure / cfg.maxPressure) * 0.28;
        const activeLeaks = this.valves.filter((v) => v.hasLeak).length;
        const distShare = inBand && activeLeaks === 0 ? 11.5 : inBand ? 5.5 : 0;

        for (const h of this.hearths) {
          const bat = this.batteries[h.linkedBatteryIndex];
          const batMit = bat && bat.charge > 6 ? 0.14 : 0;
          if (bat && bat.charge > 6 && cfg.mode === "battery_forge") {
            bat.charge = Math.max(0, bat.charge - 1.4 * dt);
          }
          const cooling = cfg.baseCoolingRate * Math.max(0.42, 1 - pressureMit - batMit);
          h.temp = Math.max(0, Math.min(cfg.maxTemp, h.temp + (distShare - cooling) * dt));
          if (h.temp <= 0) {
            this.triggerGameOver(`${h.label} cooled down to 0°C!`);
            return;
          }
        }
      }

      // Time Limit Lose Check
      if (cfg.timeLimit && this.timeRemaining <= 0) {
        this.triggerGameOver("Time expired before completing the geothermal objective!");
        return;
      }

      // Win Condition Checks per Advanced Mode
      const inTargetBand =
        this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;

      if (cfg.mode === "split_steam" || cfg.mode === "geothermal_basin") {
        if (adv.targets.every((t) => t.charge >= 100)) {
          this.triggerLevelComplete();
          return;
        }
      } else if (cfg.mode === "battery_forge" || cfg.mode === "triple_hearth") {
        const allHot = this.hearths.every((h) => h.temp >= cfg.targetTemp);
        const pressureOk = cfg.mode === "battery_forge" ? inTargetBand : this.airPressure >= 32;
        if (allHot && pressureOk) {
          this.holdGraceTimer = 0;
          this.holdTimer += dt;
          this.score += 22 * dt;
          this.bestHoldTimer = Math.max(this.bestHoldTimer, this.holdTimer);
          if (this.holdTimer >= cfg.holdDurationRequired) {
            this.holdTimer = cfg.holdDurationRequired;
            this.triggerLevelComplete();
            return;
          }
        } else if (this.holdTimer > 0) {
          this.holdGraceTimer += dt;
          if (this.holdGraceTimer >= cfg.holdGraceSeconds) {
            this.holdTimer = 0;
            this.holdGraceTimer = 0;
            this.particles.spawnFloatingText(
              this.canvas.width / 2,
              145,
              cfg.mode === "battery_forge" ? "HOLD RESET — KEEP FURNACES HOT & 44–84 PSI!" : "HOLD RESET — KEEP ALL 3 HEARTHS ≥ 560°C!",
              "#ff7675"
            );
          }
        }
      } else if (cfg.mode === "geyser_timing") {
        if (inTargetBand) {
          adv.geyserCharge = Math.min(100, adv.geyserCharge + cfg.geyserChargeRate * dt);
          this.score += 22 * dt;
        } else {
          adv.geyserCharge = Math.max(0, adv.geyserCharge - 1.5 * dt);
        }
        if (adv.geyserCharge >= 100) {
          adv.geyserCharge = 100;
          this.triggerLevelComplete();
          return;
        }
      } else if (cfg.mode === "pressure_control") {
        if (inTargetBand) {
          adv.geyserCharge = Math.min(100, adv.geyserCharge + cfg.chargeRate * dt);
          this.score += 25 * dt;
        }
        if (adv.geyserCharge >= 100) {
          adv.geyserCharge = 100;
          this.triggerLevelComplete();
          return;
        }
      } else if (cfg.mode === "ultimate_boss") {
        const allHot = this.hearths.every((h) => h.temp >= cfg.targetTemp);
        if (allHot && inTargetBand) {
          adv.geyserCharge = Math.min(100, adv.geyserCharge + cfg.bossChargeRate * dt);
          this.score += 32 * dt;
        }
        const nextPhase = adv.geyserCharge >= 66 ? 3 : adv.geyserCharge >= 33 ? 2 : 1;
        if (nextPhase !== adv.bossPhase) {
          adv.bossPhase = nextPhase;
          this.audio.playGeyserErupt();
          this.particles.spawnFloatingText(
            this.canvas.width / 2,
            115,
            `CALDERA PHASE ${nextPhase}! ERUPTIONS INTENSIFY!`,
            "#ffd166"
          );
        }
        if (adv.geyserCharge >= 100) {
          adv.geyserCharge = 100;
          this.triggerLevelComplete();
          return;
        }
      }

      this.updateHUD();
    }

    triggerLevelComplete() {
      this.state = this.currentLevelNum === 10 ? GAME_STATES.FINAL_VICTORY : GAME_STATES.LEVEL_COMPLETE;
      this.score += 500;
      this.recordLevelCompletion(this.currentLevelNum, this.score, this.elapsedTime);
      this.updateHUD();
      this.audio.playVictory();

      if (this.currentLevelNum === 10) {
        this.dom.victoryL10Score.textContent = Math.round(this.score).toLocaleString();
        this.dom.victoryL10Time.textContent = this.formatTime(this.elapsedTime);
        this.dom.victoryTotalScore.textContent = this.getTotalCampaignScore().toLocaleString();
        this.showOverlay("victory-final");
        return;
      }

      if (this.currentLevelNum >= 4) {
        const cfg = this.levelCfg;
        this.dom.completeAdvEyebrow.textContent = `${cfg.difficulty.toUpperCase()} · ${cfg.name.toUpperCase()}`;
        this.dom.completeAdvTitle.textContent = `LEVEL ${cfg.id} COMPLETE!`;
        this.dom.completeAdvSubtitle.textContent = `You mastered ${cfg.name} and stabilized the geothermal system!`;
        this.dom.completeAdvScore.textContent = Math.round(this.score).toLocaleString();
        this.dom.completeAdvTime.textContent = this.formatTime(this.elapsedTime);
        this.dom.completeAdvStat3Label.textContent = "BELLOWS PUMPS";
        this.dom.completeAdvStat3Val.textContent = String(this.pumpCount);
        this.dom.completeAdvNote.innerHTML = `<strong>Science Takeaway:</strong> ${cfg.scienceTakeaway || "Balanced geothermal steam pressure maximizes system output."}`;
        this.dom.btnCompleteAdvNext.textContent = `Next Level (Level ${cfg.id + 1})`;
        this.showOverlay("complete-adv");
        return;
      }

      if (this.currentLevelNum === 3) {
        this.dom.completeL3Score.textContent = Math.round(this.score).toLocaleString();
        this.dom.completeL3Time.textContent = this.formatTime(this.elapsedTime);
        this.dom.completeL3Strokes.textContent = String(this.pumpCount);
        this.showOverlay("complete-l3");
        return;
      }

      if (this.currentLevelNum === 2) {
        this.dom.completeL2Score.textContent = Math.round(this.score).toLocaleString();
        this.dom.completeL2Time.textContent = this.formatTime(this.elapsedTime);
        this.dom.completeL2Energy.textContent = String(this.energyCollected);
        this.showOverlay("complete-l2");
        return;
      }

      this.dom.completeScore.textContent = Math.round(this.score).toLocaleString();
      this.dom.completeTime.textContent = this.formatTime(this.elapsedTime);
      this.dom.completePumps.textContent = String(this.pumpCount);
      this.showOverlay("complete");
    }

    triggerGameOver(reason) {
      this.state = GAME_STATES.GAME_OVER;
      this.gameOverReason = reason;
      this.updateHUD();
      this.audio.playGameOver();

      if (this.currentLevelNum >= 4) {
        this.dom.gameoverEyebrow.textContent = `LEVEL ${this.currentLevelNum} · ${this.levelCfg.name.toUpperCase()}`;
        this.dom.gameoverTitle.textContent = "SYSTEM FAILURE";
        this.dom.gameoverReason.textContent = reason;
        this.dom.gameoverScore.textContent = Math.round(this.score).toLocaleString();
        this.dom.gameoverStat2Label.textContent = "ELAPSED";
        this.dom.gameoverTime.textContent = this.formatTime(this.elapsedTime);
        this.dom.gameoverStat3Label.textContent = "PUMPS";
        this.dom.gameoverHold.textContent = String(this.pumpCount);
        this.dom.btnGameoverRestart.textContent = `Restart Level ${this.currentLevelNum}`;
      } else if (this.currentLevelNum === 2) {
        this.dom.gameoverEyebrow.textContent = "FROZEN VENT FAILURE";
        this.dom.gameoverTitle.textContent = "GAME OVER";
        this.dom.gameoverReason.textContent = reason;
        this.dom.gameoverScore.textContent = Math.round(this.score).toLocaleString();
        this.dom.gameoverStat2Label.textContent = "ELAPSED";
        this.dom.gameoverTime.textContent = this.formatTime(this.elapsedTime);
        this.dom.gameoverStat3Label.textContent = "ENERGY";
        this.dom.gameoverHold.textContent = String(this.energyCollected);
        this.dom.btnGameoverRestart.textContent = "Restart Level 2";
      } else {
        this.dom.gameoverEyebrow.textContent = "HEARTH EXTINGUISHED";
        this.dom.gameoverTitle.textContent = "Forge Cooled to 0°C!";
        this.dom.gameoverReason.textContent =
          `${reason} Compress the bellows with Spacebar or Click to restore air pressure.`;
        this.dom.gameoverScore.textContent = Math.round(this.score).toLocaleString();
        this.dom.gameoverStat2Label.textContent = "SURVIVED";
        this.dom.gameoverTime.textContent = this.formatTime(this.elapsedTime);
        this.dom.gameoverStat3Label.textContent = "BEST HOLD";
        this.dom.gameoverHold.textContent = `${this.bestHoldTimer.toFixed(1)}s`;
        this.dom.btnGameoverRestart.textContent = "Restart Level 1";
      }
      this.showOverlay("gameover");
    }

    formatTime(seconds) {
      const total = Math.floor(seconds);
      const mins = String(Math.floor(total / 60)).padStart(2, "0");
      const secs = String(total % 60).padStart(2, "0");
      return `${mins}:${secs}`;
    }

    updateHUD() {
      // Shared Pressure Gauge (semicircle arc length ~ 170)
      const pRatio = Math.max(0, Math.min(1, this.airPressure / this.levelCfg.maxPressure));
      const dashOffset = 170 - pRatio * 170;
      this.dom.pressureArc.style.strokeDashoffset = dashOffset.toFixed(1);
      const optMin =
        this.currentLevelNum >= 4 || this.currentLevelNum === 3
          ? (this.levelCfg.targetMinPressure || 45) / 100
          : this.currentLevelNum === 2
          ? this.levelCfg.optimalMinPressure / 100
          : 0.35;
      const optMax =
        this.currentLevelNum >= 4 || this.currentLevelNum === 3
          ? (this.levelCfg.targetMaxPressure || 80) / 100
          : this.currentLevelNum === 2
          ? this.levelCfg.optimalMaxPressure / 100
          : 0.88;
      this.dom.pressureArc.style.stroke =
        pRatio >= optMin && pRatio <= optMax ? "#44e37c" : pRatio > optMax ? "#ff6b6b" : "#ff9d2e";
      const needleDeg = -90 + pRatio * 180;
      this.dom.pressureNeedle.setAttribute("transform", `rotate(${needleDeg.toFixed(1)} 70 72)`);
      this.dom.pressureVal.textContent = `${Math.round(this.airPressure)} PSI`;

      if (this.currentLevelNum >= 4 && this.adv) {
        this.updateAdvancedHUD();
        return;
      }

      if (this.currentLevelNum === 3 && this.l3) {
        const gPct = Math.round(this.l3.geyserCharge);
        this.dom.l3GeyserVal.textContent = `${gPct}%`;
        this.dom.l3GeyserFill.style.width = `${gPct}%`;
        this.dom.l3GeyserTrack.setAttribute("aria-valuenow", String(gPct));

        const strokePct = Math.round(this.l3.strokeCharge * 100);
        this.dom.l3StrokePct.textContent = `${strokePct}%`;
        this.dom.l3StrokeStatus.classList.toggle("compressing", this.l3.isCompressing);
        this.dom.l3StrokeStatus.textContent = this.l3.isCompressing ? "COMPRESSING" : "READY";

        this.dom.l3ShutterStatus.textContent = this.l3.shutterOpen ? "OPEN" : "CLOSED";
        this.dom.l3ShutterStatus.style.color = this.l3.shutterOpen ? "#8cffb3" : "#ff8892";
        this.dom.l3StrokesVal.textContent = String(this.pumpCount);
        this.dom.l3CrystalsStatus.textContent = `Crystals: ${this.l3.crystalsCollected}`;

        this.dom.l3PressureStatus.classList.remove("low", "critical");
        if (this.airPressure < this.levelCfg.targetMinPressure) {
          this.dom.l3PressureStatus.classList.add("low");
          this.dom.l3PressureStatus.textContent = "LOW PSI";
        } else if (this.airPressure > this.levelCfg.targetMaxPressure) {
          this.dom.l3PressureStatus.classList.add("critical");
          this.dom.l3PressureStatus.textContent = "TOO HIGH";
        } else {
          this.dom.l3PressureStatus.textContent = "BALANCED";
        }

        this.dom.hudTimer.textContent = this.formatTime(this.elapsedTime);
        this.dom.hudScore.textContent = Math.round(this.score).toLocaleString();
        this.dom.holdText.textContent = `${gPct}% / 100%`;
        this.dom.holdFill.style.width = `${gPct}%`;
        return;
      }

      if (this.currentLevelNum === 2) {
        const hp = Math.round(this.health);
        this.dom.l2HealthVal.textContent = `${hp}%`;
        this.dom.l2HealthFill.style.width = `${hp}%`;
        this.dom.l2HealthFill.classList.toggle("low", hp <= 35);
        this.dom.l2HealthTrack.setAttribute("aria-valuenow", String(hp));

        const activatedCount = this.chambers.filter((c) => c.activated).length;
        this.dom.l2ChambersCount.textContent = `${activatedCount}/3`;
        this.dom.l2Pips.forEach((pip, idx) => {
          if (pip && this.chambers[idx]) {
            pip.classList.toggle("active", this.chambers[idx].activated);
          }
        });

        this.dom.l2EnergyVal.textContent = String(this.energyCollected);
        const activeValves = this.valves.filter((v) => v.active && !v.hasLeak).length;
        const leaks = this.valves.filter((v) => v.hasLeak).length;
        this.dom.l2ValvesVal.textContent = `${activeValves} / ${this.valves.length}`;
        this.dom.l2LeakStatus.textContent = leaks === 0 ? "0 Leaks" : `${leaks} Leak${leaks > 1 ? "s" : ""}!`;

        this.dom.l2PressureStatus.classList.remove("low", "critical");
        if (this.airPressure <= 18) {
          this.dom.l2PressureStatus.classList.add("critical");
          this.dom.l2PressureStatus.textContent = "CRITICAL";
        } else if (
          this.airPressure < this.levelCfg.optimalMinPressure ||
          this.airPressure > this.levelCfg.optimalMaxPressure
        ) {
          this.dom.l2PressureStatus.classList.add("low");
          this.dom.l2PressureStatus.textContent = this.airPressure < 45 ? "LOW PSI" : "HIGH PSI";
        } else {
          this.dom.l2PressureStatus.textContent = "OPTIMAL";
        }

        this.dom.hudTimer.textContent = this.formatTime(Math.ceil(this.timeRemaining));
        this.dom.hudScore.textContent = Math.round(this.score).toLocaleString();
        this.dom.holdText.textContent = `${this.holdTimer.toFixed(1)} / ${this.levelCfg.stabilizeRequired.toFixed(1)}s`;
        const stabPct = Math.min(100, (this.holdTimer / this.levelCfg.stabilizeRequired) * 100);
        this.dom.holdFill.style.width = `${stabPct.toFixed(1)}%`;
        return;
      }

      // Level 1 HUD: Hearths & Batteries
      this.updateTempWidget(
        this.hearths[0],
        this.dom.temp1Val,
        this.dom.temp1Fill,
        this.dom.temp1Track,
        this.dom.temp1Status
      );
      this.updateTempWidget(
        this.hearths[1],
        this.dom.temp2Val,
        this.dom.temp2Fill,
        this.dom.temp2Track,
        this.dom.temp2Status
      );

      this.updateBatteryWidget(
        this.batteries[0],
        this.dom.bat1Val,
        this.dom.bat1Segs,
        this.dom.bat1Status
      );
      this.updateBatteryWidget(
        this.batteries[1],
        this.dom.bat2Val,
        this.dom.bat2Segs,
        this.dom.bat2Status
      );

      // Level 1 Timer, Score, Hold
      this.dom.hudTimer.textContent = this.formatTime(this.elapsedTime);
      this.dom.hudScore.textContent = Math.round(this.score).toLocaleString();
      this.dom.holdText.textContent = `${this.holdTimer.toFixed(1)} / ${this.levelCfg.holdDurationRequired.toFixed(1)}s`;
      const holdPct = Math.min(100, (this.holdTimer / this.levelCfg.holdDurationRequired) * 100);
      this.dom.holdFill.style.width = `${holdPct.toFixed(1)}%`;
    }

    updateTempWidget(hearth, valEl, fillEl, trackEl, statusEl) {
      if (!hearth) return;
      const tempRounded = Math.round(hearth.temp);
      const pct = Math.max(0, Math.min(100, (hearth.temp / hearth.maxTemp) * 100));
      valEl.textContent = `${tempRounded}°C`;
      fillEl.style.width = `${pct.toFixed(1)}%`;
      trackEl.setAttribute("aria-valuenow", String(tempRounded));

      fillEl.classList.remove("in-target", "critical");
      statusEl.classList.remove("low", "critical");

      if (hearth.temp >= this.levelCfg.targetTemp) {
        fillEl.classList.add("in-target");
        statusEl.textContent = "OPTIMAL";
      } else if (hearth.temp > 220) {
        statusEl.classList.add("low");
        statusEl.textContent = "NEED HEAT";
      } else {
        fillEl.classList.add("critical");
        statusEl.classList.add("critical");
        statusEl.textContent = "CRITICAL";
      }
    }

    updateBatteryWidget(battery, valEl, segEls, statusEl) {
      if (!battery) return;
      const pct = Math.round(battery.charge);
      valEl.textContent = `${pct}%`;
      const activeCount = Math.ceil((pct / 100) * segEls.length);

      segEls.forEach((seg, idx) => {
        seg.classList.remove("active", "low");
        if (idx < activeCount) {
          seg.classList.add(pct <= 25 ? "low" : "active");
        }
      });

      statusEl.classList.toggle("charging", battery.isCharging);
      statusEl.textContent = battery.isCharging
        ? "CHARGING ⚡"
        : pct <= 15
        ? "LOW STEAM"
        : "ASSIST ON";
    }

    updateAdvancedHUD() {
      const cfg = this.levelCfg;
      const adv = this.adv;
      if (!adv) return;

      // Suit Health
      const hp = Math.round(this.health);
      this.dom.advHealthVal.textContent = `${hp}%`;
      this.dom.advHealthFill.style.width = `${hp}%`;
      this.dom.advHealthFill.classList.toggle("low", hp <= 35);
      this.dom.advHealthTrack.setAttribute("aria-valuenow", String(hp));

      // Up to 3 Target / Hearth rows
      const rowsData = [];
      if (adv.targets.length > 0) {
        for (const t of adv.targets) {
          rowsData.push({
            label: t.label.replace(" VENT", "").replace(" BASIN", ""),
            pct: t.charge,
            valText: `${Math.round(t.charge)}%`,
            done: t.charge >= 100,
            warn: false
          });
        }
      } else if (this.hearths.length > 0) {
        for (const h of this.hearths) {
          rowsData.push({
            label: h.label.replace(" HEARTH", "").replace(" FURNACE", ""),
            pct: (h.temp / cfg.maxTemp) * 100,
            valText: `${Math.round(h.temp)}°C`,
            done: h.temp >= cfg.targetTemp,
            warn: h.temp < 250
          });
        }
      } else {
        rowsData.push({
          label: cfg.mode === "pressure_control" ? "STABILIZER" : "GEYSER",
          pct: adv.geyserCharge,
          valText: `${Math.round(adv.geyserCharge)}%`,
          done: adv.geyserCharge >= 100,
          warn: false
        });
      }

      this.dom.advTargetRows.forEach((row, idx) => {
        const d = rowsData[idx];
        if (!d) {
          row.style.display = "none";
          return;
        }
        row.style.display = "grid";
        this.dom.advTargetLabels[idx].textContent = d.label;
        this.dom.advTargetFills[idx].style.width = `${Math.max(0, Math.min(100, d.pct)).toFixed(1)}%`;
        this.dom.advTargetFills[idx].classList.toggle("done", d.done);
        this.dom.advTargetFills[idx].classList.toggle("warn", d.warn);
        this.dom.advTargetVals[idx].textContent = d.valText;
      });

      // Dual Batteries HUD
      const batA = this.batteries[0] ? Math.round(this.batteries[0].charge) : 100;
      const batB = this.batteries[1] ? Math.round(this.batteries[1].charge) : 100;
      this.dom.advBat1Val.textContent = this.batteries.length ? `${batA}%` : "AUX OK";
      this.dom.advBat1Fill.style.width = `${batA}%`;
      this.dom.advBat1Fill.classList.toggle("low", batA <= 25);
      this.dom.advBat2Val.textContent = this.batteries.length ? `${batB}%` : "AUX OK";
      this.dom.advBat2Fill.style.width = `${batB}%`;
      this.dom.advBat2Fill.classList.toggle("low", batB <= 25);

      // Tactical Status Metrics
      if (cfg.splitterPos) {
        this.dom.advStat1Label.textContent = "SPLITTER";
        this.dom.advStat1Val.textContent = adv.splitterMode.toUpperCase();
        this.dom.advStat1Val.style.color = "#74fff0";
      } else if (cfg.shutter) {
        this.dom.advStat1Label.textContent = "SHUTTER";
        this.dom.advStat1Val.textContent = adv.shutterOpen ? "OPEN" : "CLOSED";
        this.dom.advStat1Val.style.color = adv.shutterOpen ? "#8cffb3" : "#ff8892";
      } else {
        const leaks = this.valves.filter((v) => v.hasLeak).length;
        this.dom.advStat1Label.textContent = cfg.valves ? "LEAKS" : "TARGET";
        this.dom.advStat1Val.textContent = cfg.valves ? `${leaks} ACTIVE` : `${cfg.targetMinPressure}-${cfg.targetMaxPressure}`;
        this.dom.advStat1Val.style.color = leaks > 0 ? "#ff9d2e" : "#8cffb3";
      }

      if (cfg.overloadThreshold) {
        this.dom.advStat2Label.textContent = "OVERLOAD";
        this.dom.advStat2Val.textContent = `${Math.round(adv.overloadStress)}%`;
        this.dom.advStat2Val.style.color = adv.overloadStress > 60 ? "#ff6b6b" : "#9ff7bd";
      } else {
        this.dom.advStat2Label.textContent = "TARGET PSI";
        this.dom.advStat2Val.textContent = `${cfg.targetMinPressure}–${cfg.targetMaxPressure}`;
        this.dom.advStat2Val.style.color = "#d9fbff";
      }

      const inBand =
        this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;
      this.dom.advStatusPill.classList.remove("low", "critical");
      if (cfg.overloadThreshold && this.airPressure > cfg.overloadThreshold) {
        this.dom.advStatusPill.classList.add("critical");
        this.dom.advStatusPill.textContent = "OVERLOAD!";
      } else if (!inBand) {
        this.dom.advStatusPill.classList.add("low");
        this.dom.advStatusPill.textContent = this.airPressure < cfg.targetMinPressure ? "LOW PSI" : "HIGH PSI";
      } else {
        this.dom.advStatusPill.textContent = "OPTIMAL";
      }

      this.dom.advSubHint.textContent = cfg.hasDash
        ? "Dash: Shift"
        : cfg.mode === "ultimate_boss"
        ? `Phase ${adv.bossPhase}/3`
        : `Crystals: ${adv.crystalsCollected}`;

      // Timer, Score, Main Progress Bar
      this.dom.hudTimer.textContent = cfg.timeLimit
        ? this.formatTime(Math.ceil(this.timeRemaining))
        : this.formatTime(this.elapsedTime);
      this.dom.hudScore.textContent = Math.round(this.score).toLocaleString();

      let progPct = 0;
      if (adv.targets.length > 0) {
        progPct = adv.targets.reduce((s, t) => s + t.charge, 0) / adv.targets.length;
        this.dom.holdText.textContent = `${Math.round(progPct)}% / 100%`;
      } else if (cfg.holdDurationRequired) {
        progPct = (this.holdTimer / cfg.holdDurationRequired) * 100;
        this.dom.holdText.textContent = `${this.holdTimer.toFixed(1)} / ${cfg.holdDurationRequired.toFixed(1)}s`;
      } else {
        progPct = adv.geyserCharge;
        this.dom.holdText.textContent = `${Math.round(progPct)}% / 100%`;
      }
      this.dom.holdFill.style.width = `${Math.max(0, Math.min(100, progPct)).toFixed(1)}%`;
    }

    // =========================================================================
    // 2D CANVAS RENDERING
    // =========================================================================
    loop(timestamp) {
      if (!this.lastTimestamp) this.lastTimestamp = timestamp;
      const rawDt = (timestamp - this.lastTimestamp) / 1000;
      this.lastTimestamp = timestamp;
      const dt = Math.min(0.05, Math.max(0, rawDt));

      this.update(dt);
      this.render();

      requestAnimationFrame(this.loop);
    }

    render() {
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
      ctx.clearRect(0, 0, W, H);

      if (this.currentLevelNum === 2) {
        this.renderLevel2(ctx, W, H);
        return;
      }
      if (this.currentLevelNum === 3) {
        this.renderLevel3(ctx, W, H);
        return;
      }
      if (this.currentLevelNum >= 4) {
        this.renderAdvancedLevel(ctx, W, H);
        return;
      }

      this.drawGeothermalEnvironment(ctx, W, H);
      this.drawCopperManifold(ctx, W);
      for (const battery of this.batteries) {
        this.drawBatteryStation(ctx, battery);
      }
      for (const geyser of this.geysers) {
        this.drawGeyser(ctx, geyser);
      }
      for (const hearth of this.hearths) {
        this.drawHearth(ctx, hearth);
      }
      for (const hearth of this.hearths) {
        this.drawBellows(ctx, hearth);
      }
      this.drawPlayer(ctx);
      this.particles.draw(ctx);
      this.drawInWorldHints(ctx, W);
    }

    renderLevel2(ctx, W, H) {
      this.drawFrozenEnvironment(ctx, W, H);
      this.drawFrozenManifold(ctx, W);
      for (const geyser of this.geysers) {
        this.drawGeyser(ctx, geyser);
      }
      for (const valve of this.valves) {
        this.drawSteamValve(ctx, valve);
      }
      for (const ch of this.chambers) {
        this.drawFrozenChamber(ctx, ch);
        this.drawBellows(ctx, ch);
      }
      for (const cell of this.energyCells) {
        this.drawEnergyCell(ctx, cell);
      }
      for (const ice of this.iceObstacles) {
        this.drawIceObstacle(ctx, ice);
      }

      // Flash player softly during post-hit invulnerability
      if (this.playerInvuln <= 0 || Math.floor(this.playerInvuln * 14) % 2 === 0) {
        this.drawPlayer(ctx);
      }
      this.particles.draw(ctx);
      this.drawLevel2Hints(ctx, W);
    }

    renderLevel3(ctx, W, H) {
      this.drawLevel3Basin(ctx, W, H);
      this.drawLevel3ConduitAndShutter(ctx);
      this.drawLevel3ReliefValve(ctx);
      this.drawLevel3GrandGeyser(ctx);
      this.drawLevel3Bellows(ctx);
      this.drawLevel3ObstaclesAndCrystals(ctx);

      if (this.playerInvuln <= 0 || Math.floor(this.playerInvuln * 14) % 2 === 0) {
        this.drawPlayer(ctx);
      }
      this.particles.draw(ctx);
      this.drawLevel3Hints(ctx, W);
    }

    drawLevel3Basin(ctx, W, H) {
      // Sunset geothermal canyon sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
      skyGrad.addColorStop(0, "#0b1a29");
      skyGrad.addColorStop(0.55, "#173445");
      skyGrad.addColorStop(1, "#2a3e48");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, 260);

      // Warm geothermal mist glow
      const mist = ctx.createRadialGradient(W * 0.72, 210, 30, W * 0.72, 220, 420);
      mist.addColorStop(0, "rgba(80, 240, 195, 0.22)");
      mist.addColorStop(1, "rgba(30, 120, 110, 0)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, 0, W, 260);

      // Canyon silhouettes
      ctx.fillStyle = "#102130";
      ctx.beginPath();
      ctx.moveTo(0, 235);
      ctx.lineTo(120, 125);
      ctx.lineTo(255, 185);
      ctx.lineTo(410, 108);
      ctx.lineTo(560, 175);
      ctx.lineTo(745, 95);
      ctx.lineTo(920, 172);
      ctx.lineTo(1045, 112);
      ctx.lineTo(W, 190);
      ctx.lineTo(W, 240);
      ctx.closePath();
      ctx.fill();

      // Silica mineral terrace floor
      const floorGrad = ctx.createLinearGradient(0, 220, 0, H);
      floorGrad.addColorStop(0, "#1c333f");
      floorGrad.addColorStop(0.45, "#152632");
      floorGrad.addColorStop(1, "#0e1923");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, 220, W, H - 220);

      // Terraced mineral rings
      ctx.strokeStyle = "rgba(110, 245, 200, 0.08)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(855, 395, 145 + i * 55, 75 + i * 28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    drawLevel3ConduitAndShutter(ctx) {
      const cfg = this.levelCfg;
      const b = cfg.bellowsPos;
      const g = cfg.geyserPos;
      const sh = cfg.shutter;
      const open = this.l3.shutterOpen;

      ctx.save();
      ctx.lineCap = "round";
      // Main copper pipe from Bellows -> Grand Geyser
      ctx.strokeStyle = "#6c421e";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(b.x + 22, b.y - 14);
      ctx.lineTo(g.x - 36, g.y + 8);
      ctx.stroke();

      ctx.strokeStyle = "#d99248";
      ctx.lineWidth = 9;
      ctx.stroke();

      // Relief branch pipe
      const rv = cfg.reliefValvePos;
      ctx.strokeStyle = "#56371e";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y + 4);
      ctx.lineTo(rv.x, rv.y);
      ctx.stroke();

      // Animated steam wave pulse when bellows released
      if (this.l3.pipePulse > 0.05) {
        ctx.strokeStyle = `rgba(110, 255, 210, ${this.l3.pipePulse})`;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(b.x + 22, b.y - 14);
        ctx.lineTo(g.x - 36, g.y + 8);
        ctx.stroke();
      }

      // Conduit Timing Shutter Gate
      ctx.fillStyle = "#1c2636";
      ctx.strokeStyle = open ? "#4df5b5" : "#ff5c70";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(sh.x - 24, sh.y - 44, 48, 86, 10);
      ctx.fill();
      ctx.stroke();

      // Sliding brass shutter blade
      const bladeY = open ? sh.y - 36 : sh.y - 10;
      ctx.fillStyle = open ? "rgba(77, 245, 181, 0.25)" : "#d64556";
      ctx.fillRect(sh.x - 16, bladeY, 32, 24);

      ctx.fillStyle = open ? "#8cffd2" : "#ff9aa6";
      ctx.font = "bold 11px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(open ? "SHUTTER OPEN" : "SHUTTER CLOSED!", sh.x, sh.y - 54);
      ctx.restore();
    }

    drawLevel3Bellows(ctx) {
      const b = this.levelCfg.bellowsPos;
      const comp = this.l3.bellowsCompression;
      const inRange = Math.hypot(this.player.x - b.x, this.player.y - b.y) <= 185;

      ctx.save();
      ctx.fillStyle = inRange ? "rgba(77, 245, 181, 0.16)" : "rgba(255, 255, 255, 0.04)";
      ctx.strokeStyle = inRange ? "#5ef7be" : "rgba(194, 139, 66, 0.35)";
      ctx.lineWidth = inRange ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y + 18, 62, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Wooden base
      ctx.fillStyle = "#5c391e";
      ctx.fillRect(b.x - 38, b.y + 8, 76, 12);

      // Accordion leather folds
      const topOffset = 44 - comp * 26;
      ctx.fillStyle = "#944e27";
      ctx.strokeStyle = "#3c1f0e";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(b.x - 32, b.y + 8);
      ctx.lineTo(b.x - 22, b.y + 8 - topOffset * 0.33);
      ctx.lineTo(b.x - 28, b.y + 8 - topOffset * 0.66);
      ctx.lineTo(b.x - 24, b.y + 8 - topOffset);
      ctx.lineTo(b.x + 24, b.y + 8 - topOffset);
      ctx.lineTo(b.x + 28, b.y + 8 - topOffset * 0.66);
      ctx.lineTo(b.x + 22, b.y + 8 - topOffset * 0.33);
      ctx.lineTo(b.x + 32, b.y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Top paddle & handle
      ctx.fillStyle = "#85522b";
      ctx.beginPath();
      ctx.roundRect(b.x - 36, b.y - topOffset - 2, 72, 10, 4);
      ctx.fill();
      ctx.fillStyle = "#e6b25c";
      ctx.fillRect(b.x - 14, b.y - topOffset - 9, 28, 7);

      // Stroke charge arc above bellows while compressing
      if (this.l3.isCompressing) {
        ctx.fillStyle = "#0b1724";
        ctx.fillRect(b.x - 34, b.y - topOffset - 24, 68, 9);
        ctx.fillStyle = "#ffbe55";
        ctx.fillRect(b.x - 33, b.y - topOffset - 23, 66 * this.l3.strokeCharge, 7);
      }

      ctx.fillStyle = inRange ? "#9cffdb" : "#9aa7bd";
      ctx.font = "bold 11px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        this.l3.isCompressing ? "RELEASE TO PULSE!" : inRange ? "HOLD SPACE / MOUSE" : "BELLOWS",
        b.x,
        b.y + 52
      );
      ctx.restore();
    }

    drawLevel3GrandGeyser(ctx) {
      const { x, y } = this.levelCfg.geyserPos;
      const charge = this.l3.geyserCharge;
      const ratio = charge / 100;
      const pulse = Math.sin(this.bgTime * 7) * 3;

      ctx.save();
      // Large silica geyser pool
      ctx.fillStyle = "#2b4252";
      ctx.beginPath();
      ctx.ellipse(x, y + 12, 86, 32, 0, 0, Math.PI * 2);
      ctx.fill();

      const poolGrad = ctx.createRadialGradient(x, y + 10, 6, x, y + 10, 72);
      poolGrad.addColorStop(0, ratio > 0.6 ? "#aaffeb" : "#3fd9c9");
      poolGrad.addColorStop(1, "#114d5c");
      ctx.fillStyle = poolGrad;
      ctx.beginPath();
      ctx.ellipse(x, y + 11, 70, 23, 0, 0, Math.PI * 2);
      ctx.fill();

      // Basalt geyser mound
      ctx.fillStyle = "#33414f";
      ctx.beginPath();
      ctx.moveTo(x - 42, y + 8);
      ctx.lineTo(x - 18, y - 26);
      ctx.lineTo(x + 18, y - 26);
      ctx.lineTo(x + 42, y + 8);
      ctx.closePath();
      ctx.fill();

      // Dynamic rising steam/water plume proportional to activation charge
      if (ratio > 0.08) {
        const plumeH = 35 + ratio * 150 + pulse;
        const jetGrad = ctx.createLinearGradient(x, y - 22, x, y - 22 - plumeH);
        jetGrad.addColorStop(0, "rgba(120, 255, 225, 0.88)");
        jetGrad.addColorStop(1, "rgba(220, 255, 250, 0)");
        ctx.fillStyle = jetGrad;
        ctx.beginPath();
        ctx.moveTo(x - 14, y - 24);
        ctx.lineTo(x - 24 - ratio * 18, y - 24 - plumeH);
        ctx.lineTo(x + 24 + ratio * 18, y - 24 - plumeH);
        ctx.lineTo(x + 14, y - 24);
        ctx.closePath();
        ctx.fill();
      }

      // Geyser progress badge
      ctx.fillStyle = "rgba(10, 18, 28, 0.86)";
      ctx.strokeStyle = ratio >= 0.99 ? "#44e37c" : "#5ef7be";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 52, y + 50, 104, 24, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#9cffdb";
      ctx.font = "bold 11px 'Consolas', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`GEYSER: ${Math.round(charge)}%`, x, y + 66);
      ctx.restore();
    }

    drawLevel3ReliefValve(ctx) {
      const rv = this.levelCfg.reliefValvePos;
      const high = this.airPressure > this.levelCfg.targetMaxPressure;

      ctx.save();
      ctx.fillStyle = high ? "rgba(255, 110, 80, 0.24)" : "rgba(100, 220, 255, 0.14)";
      ctx.strokeStyle = high ? "#ff7b5c" : "#68d8ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rv.x, rv.y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = high ? "#ffb199" : "#d9a24b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rv.x, rv.y, 12, 0, Math.PI * 2);
      ctx.moveTo(rv.x - 12, rv.y);
      ctx.lineTo(rv.x + 12, rv.y);
      ctx.stroke();

      ctx.fillStyle = high ? "#ffb09b" : "#a8e6ff";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("RELIEF VALVE", rv.x, rv.y + 38);
      ctx.restore();
    }

    drawLevel3ObstaclesAndCrystals(ctx) {
      for (const obs of this.l3.obstacles) {
        this.drawIceObstacle(ctx, obs);
      }
      for (const c of this.l3.crystals) {
        this.drawEnergyCell(ctx, c);
      }
    }

    drawLevel3Hints(ctx, W) {
      if (this.state !== GAME_STATES.PLAYING) return;
      const cfg = this.levelCfg;
      const inTarget =
        this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 13px 'Trebuchet MS', sans-serif";
      if (inTarget) {
        ctx.fillStyle = "#88ffb3";
        ctx.fillText(
          `OPTIMAL PRESSURE (${Math.round(this.airPressure)} PSI) — GEYSER CHARGING (${Math.round(this.l3.geyserCharge)}%)`,
          W / 2,
          26
        );
      } else if (this.airPressure > cfg.targetMaxPressure) {
        ctx.fillStyle = "#ff9178";
        ctx.fillText(
          "PRESSURE TOO HIGH! STEP ON RELIEF VALVE OR WAIT TO REACH 50–78 PSI",
          W / 2,
          26
        );
      } else {
        ctx.fillStyle = "#ffd180";
        ctx.fillText(
          "HOLD & RELEASE SPACE NEAR BELLOWS WHEN SHUTTER IS OPEN (TARGET: 50–78 PSI)",
          W / 2,
          26
        );
      }
      ctx.restore();
    }

    drawGeothermalEnvironment(ctx, W, H) {
      // Twilight geothermal cavern & volcanic sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 290);
      skyGrad.addColorStop(0, "#0b1322");
      skyGrad.addColorStop(0.55, "#17253b");
      skyGrad.addColorStop(1, "#2a2028");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, 290);

      // Ambient magma horizon glow
      const magmaGlow = ctx.createRadialGradient(W / 2, 260, 40, W / 2, 260, 560);
      magmaGlow.addColorStop(0, "rgba(255, 110, 35, 0.25)");
      magmaGlow.addColorStop(1, "rgba(255, 80, 20, 0)");
      ctx.fillStyle = magmaGlow;
      ctx.fillRect(0, 40, W, 260);

      // Distant volcanic basalt ridge silhouettes
      ctx.fillStyle = "#121a29";
      ctx.beginPath();
      ctx.moveTo(0, 265);
      ctx.lineTo(95, 130);
      ctx.lineTo(205, 195);
      ctx.lineTo(340, 105);
      ctx.lineTo(475, 190);
      ctx.lineTo(565, 125);
      ctx.lineTo(685, 190);
      ctx.lineTo(825, 95);
      ctx.lineTo(975, 185);
      ctx.lineTo(1065, 120);
      ctx.lineTo(W, 210);
      ctx.lineTo(W, 270);
      ctx.closePath();
      ctx.fill();

      // Distant background steaming vents
      const ventPositions = [185, 480, 650, 910];
      for (let i = 0; i < ventPositions.length; i++) {
        const vx = ventPositions[i];
        const drift = Math.sin(this.bgTime * 1.4 + i) * 8;
        ctx.fillStyle = "rgba(180, 225, 240, 0.08)";
        ctx.beginPath();
        ctx.ellipse(vx + drift, 165, 22, 46, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Basalt forge stone floor
      const floorGrad = ctx.createLinearGradient(0, 260, 0, H);
      floorGrad.addColorStop(0, "#232a38");
      floorGrad.addColorStop(0.3, "#1c2230");
      floorGrad.addColorStop(1, "#121722");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, 260, W, H - 260);

      // Perspective stone tile grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1.5;
      for (let y = 300; y <= H; y += 52) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      for (let x = 60; x < W; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 260);
        ctx.lineTo(x + (x - W / 2) * 0.14, H);
        ctx.stroke();
      }

      // Glowing subterranean magma fissures along basalt cracks
      const pulse = 0.55 + Math.sin(this.bgTime * 2.4) * 0.25;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 105, 32, ${pulse})`;
      ctx.shadowColor = "#ff5c1c";
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2.6;

      const cracks = [
        [[140, 565], [210, 535], [275, 550], [330, 520]],
        [[470, 585], [545, 545], [610, 565], [670, 535]],
        [[800, 540], [875, 565], [955, 530], [1020, 560]]
      ];
      for (const crack of cracks) {
        ctx.beginPath();
        crack.forEach(([cx, cy], idx) => {
          if (idx === 0) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        });
        ctx.stroke();
      }
      ctx.restore();
    }

    drawCopperManifold(ctx, W) {
      const centerX = W / 2;
      const tankY = 232;

      // Copper air pipes from Bellows -> Hearths & Center Pressure Tank
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const hearth of this.hearths) {
        // Pipe from bellows to hearth
        ctx.strokeStyle = "#7a4d24";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(hearth.bellowsX, hearth.bellowsY - 14);
        ctx.lineTo(hearth.bellowsX, hearth.y + 42);
        ctx.lineTo(hearth.x, hearth.y + 42);
        ctx.stroke();

        ctx.strokeStyle = "#d18d47";
        ctx.lineWidth = 7;
        ctx.stroke();

        // Cross-pipe to central pressure manifold
        ctx.strokeStyle = "#6c431f";
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(hearth.x, hearth.y + 20);
        ctx.lineTo(centerX, tankY + 12);
        ctx.stroke();

        ctx.strokeStyle = "#bf7d3c";
        ctx.lineWidth = 5;
        ctx.stroke();

        // Animated pressurized air glow pulse when bellows compressed
        if (hearth.pipePulse > 0.05) {
          ctx.strokeStyle = `rgba(110, 245, 255, ${hearth.pipePulse * 0.9})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(hearth.bellowsX, hearth.bellowsY - 14);
          ctx.lineTo(hearth.bellowsX, hearth.y + 42);
          ctx.lineTo(hearth.x, hearth.y + 42);
          ctx.stroke();
        }
      }

      // Central Brass Pressure Manifold Tank
      ctx.fillStyle = "#263244";
      ctx.strokeStyle = "#d18d47";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(centerX - 38, tankY - 32, 76, 56, 16);
      ctx.fill();
      ctx.stroke();

      // Safety steam release chimney on top of tank
      ctx.fillStyle = "#8a5a2b";
      ctx.fillRect(centerX - 8, tankY - 46, 16, 16);
      ctx.fillStyle = "#f2c179";
      ctx.fillRect(centerX - 11, tankY - 48, 22, 5);

      // Tank pressure bar readout
      const pRatio = this.airPressure / this.levelCfg.maxPressure;
      ctx.fillStyle = "#0f1622";
      ctx.fillRect(centerX - 24, tankY - 14, 48, 12);
      ctx.fillStyle = pRatio > 0.88 ? "#ff6b6b" : pRatio >= 0.35 ? "#44e37c" : "#ff9d2e";
      ctx.fillRect(centerX - 22, tankY - 12, 44 * pRatio, 8);

      ctx.fillStyle = "#f5e6cc";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("MANIFOLD", centerX, tankY + 14);
      ctx.restore();
    }

    drawBatteryStation(ctx, battery) {
      const batX = battery.x;
      const batY = battery.y;
      const pct = battery.charge / 100;

      ctx.save();
      // Conduit wire to geyser below
      ctx.strokeStyle = battery.isCharging ? "#58fff0" : "#2d6d73";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(batX, batY + 34);
      ctx.lineTo(batX, batY + 95);
      ctx.stroke();

      // Battery casing
      ctx.fillStyle = "#182233";
      ctx.strokeStyle = battery.isCharging ? "#68fff0" : "#44a8b0";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(batX - 24, batY - 32, 48, 66, 8);
      ctx.fill();
      ctx.stroke();

      // Top terminal cap
      ctx.fillStyle = "#68fff0";
      ctx.fillRect(batX - 9, batY - 39, 18, 7);

      // Charge segments
      for (let i = 0; i < 4; i++) {
        const threshold = (i + 1) * 0.25;
        const filled = pct >= threshold - 0.12;
        ctx.fillStyle = filled ? (pct <= 0.25 ? "#ff9d2e" : "#38e4d1") : "rgba(255,255,255,0.08)";
        ctx.fillRect(batX - 16, batY + 16 - i * 11, 32, 8);
      }

      ctx.fillStyle = "#cfeef2";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(battery.label, batX, batY - 45);
      ctx.restore();
    }

    drawGeyser(ctx, geyser) {
      const { x, y, state } = geyser;
      const pulse = Math.sin(this.bgTime * 6) * 2.5;

      ctx.save();
      // Mineral silica pool rim
      ctx.fillStyle = "#2b3749";
      ctx.beginPath();
      ctx.ellipse(x, y + 6, 56, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Boiling geothermal water
      const waterGrad = ctx.createRadialGradient(x, y + 4, 4, x, y + 4, 46);
      waterGrad.addColorStop(0, state === "erupt" ? "#9dfff7" : "#45d7cf");
      waterGrad.addColorStop(1, "#135262");
      ctx.fillStyle = waterGrad;
      ctx.beginPath();
      ctx.ellipse(x, y + 5, 44, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Volcanic rock vent cone
      ctx.fillStyle = "#363b47";
      ctx.beginPath();
      ctx.moveTo(x - 28, y + 4);
      ctx.lineTo(x - 14, y - 20);
      ctx.lineTo(x + 14, y - 20);
      ctx.lineTo(x + 28, y + 4);
      ctx.closePath();
      ctx.fill();

      // Eruption water column
      if (state === "erupt") {
        const jetGrad = ctx.createLinearGradient(x, y - 15, x, y - 140);
        jetGrad.addColorStop(0, "rgba(130, 255, 245, 0.85)");
        jetGrad.addColorStop(1, "rgba(220, 250, 255, 0)");
        ctx.fillStyle = jetGrad;
        ctx.beginPath();
        ctx.moveTo(x - 11, y - 18);
        ctx.lineTo(x - 24 - pulse, y - 135);
        ctx.lineTo(x + 24 + pulse, y - 135);
        ctx.lineTo(x + 11, y - 18);
        ctx.closePath();
        ctx.fill();
      } else if (state === "rumble") {
        ctx.fillStyle = "rgba(130, 255, 245, 0.42)";
        ctx.beginPath();
        ctx.arc(x, y - 22 + pulse * 0.5, 11, 0, Math.PI * 2);
        ctx.fill();
      }

      // Charge aura ring when player is standing nearby
      const playerDist = Math.hypot(this.player.x - x, this.player.y - y);
      if (playerDist <= 145) {
        ctx.strokeStyle = "rgba(72, 245, 226, 0.72)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.ellipse(x, y + 4, 82, 42, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = state === "erupt" ? "#8afff2" : "#9bb4c9";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        state === "erupt" ? "GEYSER ERUPTING!" : state === "rumble" ? "PRESSURE RISING..." : "STEAM VENT",
        x,
        y + 38
      );
      ctx.restore();
    }

    drawHearth(ctx, hearth) {
      const { x, y, temp, maxTemp, targetTemp } = hearth;
      const ratio = temp / maxTemp;
      const flicker = Math.sin(hearth.flameTimer) * 4;

      ctx.save();
      // Stone forge chimney & arch
      ctx.fillStyle = "#2b303d";
      ctx.strokeStyle = "#4b5368";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(x - 58, y - 92, 116, 116, 12);
      ctx.fill();
      ctx.stroke();

      // Chimney stack
      ctx.fillStyle = "#222733";
      ctx.fillRect(x - 28, y - 148, 56, 58);

      // Brass nameplate
      ctx.fillStyle = "#7a4e21";
      ctx.fillRect(x - 46, y - 82, 92, 18);
      ctx.fillStyle = "#ffe2b0";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(hearth.label, x, y - 69);

      // Firebox cavity
      ctx.fillStyle = "#0e1017";
      ctx.beginPath();
      ctx.arc(x, y - 8, 34, Math.PI, 0);
      ctx.lineTo(x + 34, y + 18);
      ctx.lineTo(x - 34, y + 18);
      ctx.closePath();
      ctx.fill();

      // Dynamic radial fire glow
      if (ratio > 0.02) {
        const glow = ctx.createRadialGradient(x, y + 4, 4, x, y, 65 * Math.max(0.35, ratio));
        glow.addColorStop(0, `rgba(255, 190, 70, ${0.48 * ratio})`);
        glow.addColorStop(1, "rgba(255, 70, 15, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 75, 0, Math.PI * 2);
        ctx.fill();

        // Multi-layered animated forge flames
        const flameH = 14 + ratio * 46 + flicker * ratio;
        ctx.fillStyle = ratio >= targetTemp / maxTemp ? "#ff6c1f" : "#d94326";
        ctx.beginPath();
        ctx.moveTo(x - 26, y + 16);
        ctx.quadraticCurveTo(x - 18, y + 12 - flameH * 0.7, x, y + 14 - flameH);
        ctx.quadraticCurveTo(x + 18, y + 12 - flameH * 0.7, x + 26, y + 16);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffd66b";
        ctx.beginPath();
        ctx.moveTo(x - 14, y + 16);
        ctx.quadraticCurveTo(x - 8, y + 14 - flameH * 0.45, x, y + 14 - flameH * 0.68);
        ctx.quadraticCurveTo(x + 8, y + 14 - flameH * 0.45, x + 14, y + 16);
        ctx.closePath();
        ctx.fill();
      }

      // Glowing coals bed
      ctx.fillStyle = ratio > 0.1 ? "#ff5722" : "#3a2522";
      ctx.fillRect(x - 28, y + 13, 56, 6);

      // In-world Temperature Pill right above hearth
      const inTarget = temp >= targetTemp;
      ctx.fillStyle = "rgba(10, 15, 24, 0.85)";
      ctx.strokeStyle = inTarget ? "#44e37c" : temp < 220 ? "#ff4757" : "#ff9d2e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 36, y - 126, 72, 24, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = inTarget ? "#8cffb3" : temp < 220 ? "#ff8892" : "#ffd28a";
      ctx.font = "bold 12px 'Consolas', monospace";
      ctx.fillText(`${Math.round(temp)}°C`, x, y - 110);
      ctx.restore();
    }

    drawBellows(ctx, hearth) {
      const bx = hearth.bellowsX;
      const by = hearth.bellowsY;
      const comp = hearth.bellowsCompression; // 0..1
      const inRange =
        this.state === GAME_STATES.PLAYING &&
        Math.hypot(this.player.x - bx, this.player.y - by) <= this.player.reachRadius;

      ctx.save();
      // Interaction pedestal / highlight ring
      ctx.fillStyle = inRange ? "rgba(255, 190, 90, 0.16)" : "rgba(255, 255, 255, 0.04)";
      ctx.strokeStyle = inRange ? "#ffd17a" : "rgba(194, 139, 66, 0.35)";
      ctx.lineWidth = inRange ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.ellipse(bx, by + 16, 48, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Wooden base plank
      ctx.fillStyle = "#5c391e";
      ctx.fillRect(bx - 30, by + 6, 60, 10);

      // Accordion leather folds (compress downward when pumped)
      const topOffset = 34 - comp * 19;
      ctx.fillStyle = "#8d4925";
      ctx.strokeStyle = "#3c1f0e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx - 24, by + 6);
      ctx.lineTo(bx - 16, by + 6 - topOffset * 0.33);
      ctx.lineTo(bx - 22, by + 6 - topOffset * 0.66);
      ctx.lineTo(bx - 18, by + 6 - topOffset);
      ctx.lineTo(bx + 18, by + 6 - topOffset);
      ctx.lineTo(bx + 22, by + 6 - topOffset * 0.66);
      ctx.lineTo(bx + 16, by + 6 - topOffset * 0.33);
      ctx.lineTo(bx + 24, by + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Top wooden paddle & brass handle
      ctx.fillStyle = "#7b4c28";
      ctx.beginPath();
      ctx.roundRect(bx - 28, by - topOffset - 3, 56, 9, 4);
      ctx.fill();
      ctx.fillStyle = "#e0a958";
      ctx.fillRect(bx - 10, by - topOffset - 9, 20, 6);

      if (inRange) {
        ctx.fillStyle = "#ffe5ad";
        ctx.font = "bold 11px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(this.currentLevelNum === 2 ? "SPACE: THAW" : "SPACE / CLICK", bx, by - topOffset - 16);
      } else {
        ctx.fillStyle = "#9aa7bd";
        ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("BELLOWS", bx, by + 46);
      }
      ctx.restore();
    }

    drawFrozenEnvironment(ctx, W, H) {
      // Glacial twilight cavern sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
      skyGrad.addColorStop(0, "#081424");
      skyGrad.addColorStop(0.55, "#112840");
      skyGrad.addColorStop(1, "#19344a");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, 260);

      // Aurora / cryo-mist glow
      const aurora = ctx.createRadialGradient(W / 2, 110, 40, W / 2, 140, 520);
      aurora.addColorStop(0, "rgba(72, 235, 255, 0.2)");
      aurora.addColorStop(1, "rgba(40, 140, 200, 0)");
      ctx.fillStyle = aurora;
      ctx.fillRect(0, 0, W, 240);

      // Jagged glacier ridge silhouettes
      ctx.fillStyle = "#12263b";
      ctx.beginPath();
      ctx.moveTo(0, 220);
      ctx.lineTo(110, 95);
      ctx.lineTo(240, 165);
      ctx.lineTo(390, 82);
      ctx.lineTo(540, 155);
      ctx.lineTo(700, 78);
      ctx.lineTo(860, 160);
      ctx.lineTo(995, 92);
      ctx.lineTo(W, 185);
      ctx.lineTo(W, 230);
      ctx.closePath();
      ctx.fill();

      // Frosted basalt floor
      const floorGrad = ctx.createLinearGradient(0, 210, 0, H);
      floorGrad.addColorStop(0, "#1c2d42");
      floorGrad.addColorStop(0.4, "#162436");
      floorGrad.addColorStop(1, "#0f1927");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, 210, W, H - 210);

      // Ice-lined floor grid
      ctx.strokeStyle = "rgba(130, 225, 255, 0.07)";
      ctx.lineWidth = 1.5;
      for (let y = 250; y <= H; y += 52) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      for (let x = 70; x < W; x += 110) {
        ctx.beginPath();
        ctx.moveTo(x, 210);
        ctx.lineTo(x + (x - W / 2) * 0.12, H);
        ctx.stroke();
      }
    }

    drawFrozenManifold(ctx, W) {
      const hubX = W / 2;
      const hubY = 365;

      ctx.save();
      ctx.lineCap = "round";
      // Pipes from central steam hub to chambers and valves
      for (const ch of this.chambers) {
        ctx.strokeStyle = ch.activated ? "#3a8f7b" : "#385573";
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(ch.x, ch.y + 20);
        ctx.stroke();

        ctx.strokeStyle = ch.activated ? "#7cf5cb" : "#6ea8d6";
        ctx.lineWidth = 4;
        ctx.stroke();

        if (ch.pipePulse > 0.05) {
          ctx.strokeStyle = `rgba(140, 255, 250, ${ch.pipePulse})`;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(ch.bellowsX, ch.bellowsY - 12);
          ctx.lineTo(ch.x, ch.y + 18);
          ctx.stroke();
        }
      }

      for (const valve of this.valves) {
        ctx.strokeStyle = valve.hasLeak ? "#b35b2b" : valve.active ? "#2d7d7d" : "#3a5068";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(valve.x, valve.y);
        ctx.stroke();
      }

      // Central Cryo-Steam Manifold Hub
      ctx.fillStyle = "#1b2e45";
      ctx.strokeStyle = "#66d9ff";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(hubX, hubY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#c8f4ff";
      ctx.font = "bold 9px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("HUB", hubX, hubY + 3);
      ctx.restore();
    }

    drawFrozenChamber(ctx, ch) {
      const { x, y, activation, activated } = ch;
      const ratio = activation / 100;

      ctx.save();
      // Chamber casing
      ctx.fillStyle = activated ? "#1c3b36" : "#182c45";
      ctx.strokeStyle = activated ? "#64ffaa" : "#7ad8ff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x - 50, y - 52, 100, 74, 14);
      ctx.fill();
      ctx.stroke();

      // Inner core (glows warm teal/green when thawed, icy blue when frozen)
      const coreGrad = ctx.createRadialGradient(x, y - 16, 4, x, y - 16, 34);
      if (activated) {
        coreGrad.addColorStop(0, "#b8ffd9");
        coreGrad.addColorStop(1, "#1e9e68");
      } else {
        coreGrad.addColorStop(0, "#d4f7ff");
        coreGrad.addColorStop(1, "#2a7ab0");
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(x, y - 16, 22, 0, Math.PI * 2);
      ctx.fill();

      // Frost crystal overlay shrinking as chamber thaws
      if (!activated) {
        ctx.strokeStyle = `rgba(210, 248, 255, ${1 - ratio * 0.6})`;
        ctx.lineWidth = 2;
        for (let a = 0; a < 6; a++) {
          const ang = (a * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(x, y - 16);
          ctx.lineTo(x + Math.cos(ang) * (24 * (1 - ratio * 0.45)), y - 16 + Math.sin(ang) * (24 * (1 - ratio * 0.45)));
          ctx.stroke();
        }
      }

      // Label & thaw progress bar above chamber
      ctx.fillStyle = "#e6f8ff";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(ch.label, x, y - 62);

      ctx.fillStyle = "#0c1726";
      ctx.fillRect(x - 36, y + 10, 72, 8);
      ctx.fillStyle = activated ? "#44e37c" : "#56e4ff";
      ctx.fillRect(x - 35, y + 11, 70 * ratio, 6);

      ctx.fillStyle = activated ? "#8effbc" : "#a8e6ff";
      ctx.font = "bold 10px 'Consolas', monospace";
      ctx.fillText(activated ? "ACTIVATED" : `${Math.round(activation)}%`, x, y - 40);
      ctx.restore();
    }

    drawSteamValve(ctx, valve) {
      const { x, y, active, hasLeak, wheelAngle, label } = valve;
      ctx.save();
      // Interaction pad
      ctx.fillStyle = hasLeak
        ? "rgba(255, 110, 50, 0.24)"
        : active
        ? "rgba(68, 227, 124, 0.16)"
        : "rgba(95, 215, 255, 0.18)";
      ctx.strokeStyle = hasLeak ? "#ff7b47" : active ? "#44e37c" : "#66e0ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating brass/cryo valve wheel
      ctx.translate(x, y);
      ctx.rotate(wheelAngle);
      ctx.strokeStyle = hasLeak ? "#ff9d2e" : active ? "#7effab" : "#d9a24b";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.moveTo(-14, 0);
      ctx.lineTo(14, 0);
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 14);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = hasLeak ? "#ffb184" : active ? "#96ffbe" : "#baefff";
      ctx.fillText(hasLeak ? `${label} (LEAK!)` : active ? `${label} OPEN` : `OPEN ${label}`, x, y + 40);
      ctx.restore();
    }

    drawIceObstacle(ctx, ice) {
      ctx.save();
      ctx.translate(ice.x, ice.y);
      ctx.rotate(ice.spin);

      // Spiky crystal shard polygon
      const r = ice.radius;
      const grad = ctx.createRadialGradient(0, 0, 3, 0, 0, r);
      grad.addColorStop(0, "#e6fbff");
      grad.addColorStop(0.6, "#6fd6ff");
      grad.addColorStop(1, "#1b6fa8");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "#d9f9ff";
      ctx.lineWidth = 2;

      ctx.beginPath();
      const spikes = 6;
      for (let i = 0; i < spikes * 2; i++) {
        const ang = (i * Math.PI) / spikes;
        const rad = i % 2 === 0 ? r : r * 0.56;
        const px = Math.cos(ang) * rad;
        const py = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawEnergyCell(ctx, cell) {
      const bob = Math.sin(this.bgTime * 4 + cell.bobOffset) * 4;
      const x = cell.x;
      const y = cell.y + bob;

      ctx.save();
      // Glowing aura
      const glow = ctx.createRadialGradient(x, y, 2, x, y, 24);
      glow.addColorStop(0, "rgba(105, 255, 238, 0.7)");
      glow.addColorStop(1, "rgba(56, 228, 209, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      // Energy cell capsule
      ctx.fillStyle = "#162d3c";
      ctx.strokeStyle = "#74fff0";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 9, y - 13, 18, 26, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#5efce8";
      ctx.fillRect(x - 5, y - 7, 10, 14);
      ctx.fillStyle = "#d7fffb";
      ctx.fillRect(x - 4, y - 16, 8, 3);
      ctx.restore();
    }

    drawLevel2Hints(ctx, W) {
      if (this.state !== GAME_STATES.PLAYING) return;
      const activatedCount = this.chambers.filter((c) => c.activated).length;
      const inOpt =
        this.airPressure >= this.levelCfg.optimalMinPressure &&
        this.airPressure <= this.levelCfg.optimalMaxPressure;

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 13px 'Trebuchet MS', sans-serif";

      if (activatedCount < this.chambers.length) {
        ctx.fillStyle = "#8eeeff";
        ctx.fillText(
          `ACTIVATE ALL 3 FROZEN CHAMBERS (${activatedCount}/3) · KEEP PRESSURE 45–85 PSI`,
          W / 2,
          26
        );
      } else if (inOpt) {
        ctx.fillStyle = "#88ffb3";
        ctx.fillText(
          `ALL CHAMBERS ACTIVE — HOLD OPTIMAL PRESSURE FOR ${(this.levelCfg.stabilizeRequired - this.holdTimer).toFixed(1)}s`,
          W / 2,
          26
        );
      } else {
        ctx.fillStyle = "#ffb86c";
        ctx.fillText(
          "ALL CHAMBERS ACTIVE — BRING PRESSURE INTO 45–85 PSI TO FINISH!",
          W / 2,
          26
        );
      }
      ctx.restore();
    }

    drawPlayer(ctx) {
      const p = this.player;
      const bob = Math.abs(Math.sin(p.walkPhase)) * 4;
      const stride = Math.sin(p.walkPhase) * 6;
      const lean = p.pumpAnim * 6;

      ctx.save();
      ctx.translate(p.x, p.y);

      // Ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
      ctx.beginPath();
      ctx.ellipse(0, 18, 17, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Boots / legs
      ctx.strokeStyle = "#2b221e";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.lineTo(-6 - stride, 16);
      ctx.moveTo(6, 4);
      ctx.lineTo(6 + stride, 16);
      ctx.stroke();

      // Leather smith apron & tunic
      ctx.translate(0, -bob + lean * 0.5);
      ctx.fillStyle = "#2c6e8a";
      ctx.beginPath();
      ctx.roundRect(-13, -18, 26, 26, 8);
      ctx.fill();

      ctx.fillStyle = "#9a5c2e";
      ctx.fillRect(-9, -12, 18, 19);

      // Arm (extends down during pump)
      ctx.strokeStyle = "#f2c6a0";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(p.facing * 10, -11);
      ctx.lineTo(p.facing * 18, -2 + lean);
      ctx.stroke();

      // Head
      ctx.fillStyle = "#f4cba8";
      ctx.beginPath();
      ctx.arc(0, -28, 12, 0, Math.PI * 2);
      ctx.fill();

      // Brass engineer goggles & cap
      ctx.fillStyle = "#5c3b21";
      ctx.beginPath();
      ctx.arc(0, -32, 12.5, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = "#d99b43";
      ctx.fillRect(-11, -34, 22, 6);
      ctx.fillStyle = "#6ef7ea";
      ctx.beginPath();
      ctx.arc(p.facing * 4 - 3, -31, 3.2, 0, Math.PI * 2);
      ctx.arc(p.facing * 4 + 4, -31, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    renderAdvancedLevel(ctx, W, H) {
      const cfg = this.levelCfg;
      const adv = this.adv;
      if (!adv) return;

      // Backdrop based on level theme
      if (cfg.mode === "split_steam" || cfg.mode === "geyser_timing" || cfg.mode === "pressure_control" || cfg.mode === "geothermal_basin") {
        this.drawLevel3Basin(ctx, W, H);
      } else {
        this.drawGeothermalEnvironment(ctx, W, H);
      }

      // Eruption Hazard Zones (floor layer beneath entities)
      this.drawAdvEruptionVents(ctx);

      // Conduits & Shutters
      if (adv.targets.length > 0 && cfg.splitterPos) {
        this.drawAdvSplitConduits(ctx);
      } else if (cfg.bellowsPos && cfg.geyserPos) {
        this.drawAdvSingleConduit(ctx);
      } else if (this.hearths.length > 0) {
        this.drawAdvHearthManifold(ctx, W);
      }

      // Batteries & Recharge Geysers
      for (const battery of this.batteries) {
        this.drawBatteryStation(ctx, battery);
      }
      for (const geyser of this.geysers) {
        this.drawGeyser(ctx, geyser);
      }

      // Manifold Valves (Levels 7, 10)
      for (const valve of this.valves) {
        this.drawSteamValve(ctx, valve);
      }

      // Relief Valves
      const reliefList = cfg.reliefValves || (cfg.reliefValvePos ? [cfg.reliefValvePos] : []);
      for (const rv of reliefList) {
        this.drawAdvReliefValve(ctx, rv);
      }

      // Hearths & Hearth Bellows (Levels 5, 7, 10)
      for (const hearth of this.hearths) {
        this.drawHearth(ctx, hearth);
      }
      for (const hearth of this.hearths) {
        this.drawBellows(ctx, hearth);
      }

      // Caldera Core Shutter (Level 10)
      if (cfg.mode === "ultimate_boss" && cfg.shutter) {
        this.drawAdvShutterGate(ctx, cfg.shutter.x, cfg.shutter.y, adv.shutterOpen, "CORE GATE");
      }

      // Single/Split Bellows & Targets (Levels 4, 6, 8, 9)
      if (cfg.bellowsPos) {
        this.drawAdvMainBellows(ctx);
      }
      if (cfg.splitterPos) {
        this.drawAdvSplitter(ctx);
      }
      if (adv.targets.length > 0) {
        for (const tgt of adv.targets) {
          this.drawAdvSteamTarget(ctx, tgt);
        }
      } else if (cfg.geyserPos) {
        this.drawAdvCoreTarget(ctx);
      }

      // Moving Hazards & Pickups
      for (const obs of adv.obstacles) {
        this.drawIceObstacle(ctx, obs);
      }
      for (const c of adv.crystals) {
        this.drawEnergyCell(ctx, c);
      }

      // Player (with dash aura if dashing)
      if (this.player.isDashing) {
        ctx.save();
        ctx.strokeStyle = "rgba(105, 255, 240, 0.75)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(this.player.x, this.player.y - 8, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (this.playerInvuln <= 0 || Math.floor(this.playerInvuln * 14) % 2 === 0) {
        this.drawPlayer(ctx);
      }

      this.particles.draw(ctx);
      this.drawAdvOverloadAndBossBars(ctx, W);
      this.drawAdvTopHint(ctx, W);
    }

    drawAdvSplitConduits(ctx) {
      const cfg = this.levelCfg;
      const adv = this.adv;
      const b = cfg.bellowsPos;
      const sp = cfg.splitterPos;

      ctx.save();
      ctx.lineCap = "round";

      // Bellows -> Splitter
      ctx.strokeStyle = "#6c421e";
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(b.x + 20, b.y - 12);
      ctx.lineTo(sp.x, sp.y);
      ctx.stroke();
      ctx.strokeStyle = "#d99248";
      ctx.lineWidth = 8;
      ctx.stroke();

      if (adv.pipePulse > 0.05) {
        ctx.strokeStyle = `rgba(110, 255, 210, ${adv.pipePulse})`;
        ctx.lineWidth = 5;
        ctx.stroke();
      }

      // Splitter -> Upper & Lower Targets
      adv.targets.forEach((tgt, idx) => {
        const routed =
          adv.splitterMode === "both" ||
          (adv.splitterMode === "upper" && idx === 0) ||
          (adv.splitterMode === "lower" && idx === 1);
        ctx.strokeStyle = routed ? "#6c421e" : "#2f3a4a";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(tgt.shutter.x, tgt.shutter.y);
        ctx.lineTo(tgt.x - 35, tgt.y);
        ctx.stroke();

        ctx.strokeStyle = routed ? (tgt.shutterOpen ? "#52e8b0" : "#e39448") : "#4d5c70";
        ctx.lineWidth = 6;
        ctx.stroke();

        if (tgt.pipePulse > 0.05) {
          ctx.strokeStyle = `rgba(120, 255, 225, ${tgt.pipePulse})`;
          ctx.lineWidth = 5;
          ctx.stroke();
        }

        this.drawAdvShutterGate(ctx, tgt.shutter.x, tgt.shutter.y, tgt.shutterOpen, idx === 0 ? "NORTH GATE" : "SOUTH GATE");
      });

      // Relief branch
      if (cfg.reliefValvePos) {
        ctx.strokeStyle = "#56371e";
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(cfg.reliefValvePos.x, cfg.reliefValvePos.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawAdvSingleConduit(ctx) {
      const cfg = this.levelCfg;
      const adv = this.adv;
      const b = cfg.bellowsPos;
      const g = cfg.geyserPos;
      const sh = cfg.shutter;

      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#6c421e";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(b.x + 22, b.y - 12);
      ctx.lineTo(g.x - 36, g.y + 6);
      ctx.stroke();
      ctx.strokeStyle = "#d99248";
      ctx.lineWidth = 9;
      ctx.stroke();

      if (adv.pipePulse > 0.05) {
        ctx.strokeStyle = `rgba(110, 255, 210, ${adv.pipePulse})`;
        ctx.lineWidth = 6;
        ctx.stroke();
      }

      if (sh) {
        this.drawAdvShutterGate(ctx, sh.x, sh.y, adv.shutterOpen, "SHUTTER");
      }
      ctx.restore();
    }

    drawAdvHearthManifold(ctx, W) {
      const hubX = W / 2;
      const hubY = 425;
      ctx.save();
      ctx.lineCap = "round";
      for (const h of this.hearths) {
        ctx.strokeStyle = "#7a4d24";
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(h.bellowsX, h.bellowsY - 12);
        ctx.lineTo(h.x, h.y + 38);
        ctx.stroke();
        ctx.strokeStyle = "#d18d47";
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.strokeStyle = "#5e3d1e";
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(h.x, h.y + 24);
        ctx.lineTo(hubX, hubY);
        ctx.stroke();
        ctx.strokeStyle = "#bf7d3c";
        ctx.lineWidth = 4;
        ctx.stroke();

        if (h.pipePulse > 0.05) {
          ctx.strokeStyle = `rgba(110, 245, 255, ${h.pipePulse})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(h.bellowsX, h.bellowsY - 12);
          ctx.lineTo(h.x, h.y + 38);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "#263244";
      ctx.strokeStyle = "#d18d47";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(hubX, hubY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f5e6cc";
      ctx.font = "bold 9px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("HUB", hubX, hubY + 3);
      ctx.restore();
    }

    drawAdvShutterGate(ctx, x, y, open, label) {
      ctx.save();
      ctx.fillStyle = "#1c2636";
      ctx.strokeStyle = open ? "#4df5b5" : "#ff5c70";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(x - 22, y - 34, 44, 68, 9);
      ctx.fill();
      ctx.stroke();

      const bladeY = open ? y - 28 : y - 8;
      ctx.fillStyle = open ? "rgba(77, 245, 181, 0.28)" : "#d64556";
      ctx.fillRect(x - 14, bladeY, 28, 20);

      ctx.fillStyle = open ? "#8cffd2" : "#ff9aa6";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(open ? `${label} OPEN` : `${label} CLOSED`, x, y - 42);
      ctx.restore();
    }

    drawAdvSplitter(ctx) {
      const sp = this.levelCfg.splitterPos;
      const mode = this.adv.splitterMode;
      ctx.save();
      ctx.fillStyle = "rgba(56, 228, 209, 0.16)";
      ctx.strokeStyle = "#5ef7be";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#162636";
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 18, 0, Math.PI * 2);
      ctx.fill();

      // Direction indicator arrows
      ctx.strokeStyle = "#74fff0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (mode === "upper" || mode === "both") {
        ctx.moveTo(sp.x - 4, sp.y);
        ctx.lineTo(sp.x + 10, sp.y - 10);
      }
      if (mode === "lower" || mode === "both") {
        ctx.moveTo(sp.x - 4, sp.y);
        ctx.lineTo(sp.x + 10, sp.y + 10);
      }
      ctx.stroke();

      ctx.fillStyle = "#9cffdb";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`SPLITTER: ${mode.toUpperCase()}`, sp.x, sp.y - 36);
      ctx.fillStyle = "#cfeef2";
      ctx.font = "bold 9px 'Trebuchet MS', sans-serif";
      ctx.fillText("E / STEP / CLICK", sp.x, sp.y + 42);
      ctx.restore();
    }

    drawAdvMainBellows(ctx) {
      const b = this.levelCfg.bellowsPos;
      const adv = this.adv;
      const comp = adv.bellowsCompression;
      const inRange = Math.hypot(this.player.x - b.x, this.player.y - b.y) <= 185;

      ctx.save();
      ctx.fillStyle = inRange ? "rgba(77, 245, 181, 0.16)" : "rgba(255, 255, 255, 0.04)";
      ctx.strokeStyle = inRange ? "#5ef7be" : "rgba(194, 139, 66, 0.35)";
      ctx.lineWidth = inRange ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y + 18, 58, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#5c391e";
      ctx.fillRect(b.x - 36, b.y + 8, 72, 11);

      const topOffset = 42 - comp * 24;
      ctx.fillStyle = "#944e27";
      ctx.strokeStyle = "#3c1f0e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b.x - 30, b.y + 8);
      ctx.lineTo(b.x - 20, b.y + 8 - topOffset * 0.33);
      ctx.lineTo(b.x - 26, b.y + 8 - topOffset * 0.66);
      ctx.lineTo(b.x - 22, b.y + 8 - topOffset);
      ctx.lineTo(b.x + 22, b.y + 8 - topOffset);
      ctx.lineTo(b.x + 26, b.y + 8 - topOffset * 0.66);
      ctx.lineTo(b.x + 20, b.y + 8 - topOffset * 0.33);
      ctx.lineTo(b.x + 30, b.y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#85522b";
      ctx.beginPath();
      ctx.roundRect(b.x - 34, b.y - topOffset - 2, 68, 9, 4);
      ctx.fill();
      ctx.fillStyle = "#e6b25c";
      ctx.fillRect(b.x - 13, b.y - topOffset - 8, 26, 6);

      if (adv.isCompressing) {
        ctx.fillStyle = "#0b1724";
        ctx.fillRect(b.x - 32, b.y - topOffset - 22, 64, 8);
        ctx.fillStyle = "#ffbe55";
        ctx.fillRect(b.x - 31, b.y - topOffset - 21, 62 * adv.strokeCharge, 6);
      }

      ctx.fillStyle = inRange ? "#9cffdb" : "#9aa7bd";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(adv.isCompressing ? "RELEASE!" : inRange ? "HOLD SPACE / MOUSE" : "BELLOWS", b.x, b.y + 48);
      ctx.restore();
    }

    drawAdvSteamTarget(ctx, tgt) {
      const ratio = tgt.charge / 100;
      ctx.save();
      ctx.fillStyle = "#182c3d";
      ctx.strokeStyle = ratio >= 1 ? "#44e37c" : "#5ef7be";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tgt.x, tgt.y, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const grad = ctx.createRadialGradient(tgt.x, tgt.y, 4, tgt.x, tgt.y, 38);
      grad.addColorStop(0, ratio >= 1 ? "#b8ffd9" : "#7bf5e2");
      grad.addColorStop(1, "#0f4c5c");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(tgt.x, tgt.y, 34 * Math.max(0.25, ratio), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#e6fff8";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(tgt.label, tgt.x, tgt.y - 52);

      ctx.fillStyle = "#9cffdb";
      ctx.font = "bold 12px 'Consolas', monospace";
      ctx.fillText(`${Math.round(tgt.charge)}%`, tgt.x, tgt.y + 4);
      ctx.restore();
    }

    drawAdvCoreTarget(ctx) {
      const { x, y } = this.levelCfg.geyserPos;
      const charge = this.adv.geyserCharge;
      const ratio = charge / 100;
      const isCore = this.levelCfg.mode === "pressure_control";
      ctx.save();
      ctx.fillStyle = "#2b4252";
      ctx.beginPath();
      ctx.ellipse(x, y + 12, 82, 30, 0, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createRadialGradient(x, y + 10, 6, x, y + 10, 68);
      grad.addColorStop(0, ratio > 0.6 ? "#aaffeb" : "#3fd9c9");
      grad.addColorStop(1, "#114d5c");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(x, y + 11, 66, 21, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#33414f";
      ctx.beginPath();
      ctx.moveTo(x - 38, y + 8);
      ctx.lineTo(x - 16, y - 26);
      ctx.lineTo(x + 16, y - 26);
      ctx.lineTo(x + 38, y + 8);
      ctx.closePath();
      ctx.fill();

      if (ratio > 0.06) {
        const plumeH = 30 + ratio * 140;
        const jetGrad = ctx.createLinearGradient(x, y - 20, x, y - 20 - plumeH);
        jetGrad.addColorStop(0, "rgba(120, 255, 225, 0.88)");
        jetGrad.addColorStop(1, "rgba(220, 255, 250, 0)");
        ctx.fillStyle = jetGrad;
        ctx.beginPath();
        ctx.moveTo(x - 12, y - 22);
        ctx.lineTo(x - 22 - ratio * 16, y - 22 - plumeH);
        ctx.lineTo(x + 22 + ratio * 16, y - 22 - plumeH);
        ctx.lineTo(x + 12, y - 22);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = "rgba(10, 18, 28, 0.88)";
      ctx.strokeStyle = ratio >= 0.99 ? "#44e37c" : "#5ef7be";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 58, y + 48, 116, 24, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#9cffdb";
      ctx.font = "bold 11px 'Consolas', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${isCore ? "CORE" : "GEYSER"}: ${Math.round(charge)}%`, x, y + 64);
      ctx.restore();
    }

    drawAdvReliefValve(ctx, rv) {
      const high = this.airPressure > (this.levelCfg.targetMaxPressure || 78);
      ctx.save();
      ctx.fillStyle = high ? "rgba(255, 110, 80, 0.28)" : "rgba(100, 220, 255, 0.14)";
      ctx.strokeStyle = high ? "#ff7b5c" : "#68d8ff";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(rv.x, rv.y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = high ? "#ffb199" : "#d9a24b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rv.x, rv.y, 11, 0, Math.PI * 2);
      ctx.moveTo(rv.x - 11, rv.y);
      ctx.lineTo(rv.x + 11, rv.y);
      ctx.stroke();

      ctx.fillStyle = high ? "#ffb09b" : "#a8e6ff";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(rv.label || "RELIEF VALVE", rv.x, rv.y + 38);
      ctx.restore();
    }

    drawAdvEruptionVents(ctx) {
      for (const ev of this.adv.eruptionVents) {
        if (ev.state === "dormant") continue;
        ctx.save();
        if (ev.state === "erupt") {
          ctx.fillStyle = "rgba(255, 71, 87, 0.34)";
          ctx.strokeStyle = "#ff4757";
          ctx.lineWidth = 3;
        } else if (ev.state === "warn") {
          ctx.fillStyle = "rgba(255, 184, 77, 0.22)";
          ctx.strokeStyle = "#ffbe55";
          ctx.lineWidth = 2.5;
          ctx.setLineDash([7, 5]);
        } else {
          ctx.fillStyle = "rgba(56, 228, 209, 0.12)";
          ctx.strokeStyle = "rgba(77, 245, 181, 0.5)";
          ctx.lineWidth = 1.8;
        }
        ctx.beginPath();
        ctx.arc(ev.x, ev.y, ev.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        if (ev.state === "erupt") {
          const jetGrad = ctx.createLinearGradient(ev.x, ev.y, ev.x, ev.y - 95);
          jetGrad.addColorStop(0, "rgba(255, 120, 75, 0.85)");
          jetGrad.addColorStop(1, "rgba(255, 225, 190, 0)");
          ctx.fillStyle = jetGrad;
          ctx.beginPath();
          ctx.moveTo(ev.x - 16, ev.y);
          ctx.lineTo(ev.x - 28, ev.y - 95);
          ctx.lineTo(ev.x + 28, ev.y - 95);
          ctx.lineTo(ev.x + 16, ev.y);
          ctx.closePath();
          ctx.fill();
        }

        ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = ev.state === "erupt" ? "#ff99a4" : ev.state === "warn" ? "#ffd996" : "#8cffdb";
        ctx.fillText(
          ev.state === "erupt" ? "SCALDING!" : ev.state === "warn" ? "WARNING!" : "SAFE",
          ev.x,
          ev.y + 4
        );
        ctx.restore();
      }
    }

    drawAdvOverloadAndBossBars(ctx, W) {
      const cfg = this.levelCfg;
      const adv = this.adv;
      ctx.save();
      if (cfg.overloadThreshold) {
        const bx = W - 210;
        const by = 46;
        ctx.fillStyle = "rgba(10, 15, 24, 0.85)";
        ctx.strokeStyle = adv.overloadStress > 60 ? "#ff5c70" : "#5e7491";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx, by, 190, 32, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#cfe4f7";
        ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`OVERLOAD STRESS: ${Math.round(adv.overloadStress)}%`, bx + 10, by + 13);

        ctx.fillStyle = "#0b121c";
        ctx.fillRect(bx + 10, by + 18, 170, 7);
        ctx.fillStyle = adv.overloadStress > 65 ? "#ff4757" : adv.overloadStress > 30 ? "#ff9d2e" : "#44e37c";
        ctx.fillRect(bx + 10, by + 18, 170 * (adv.overloadStress / 100), 7);
      }

      if (cfg.mode === "ultimate_boss") {
        const bx = W / 2 - 170;
        const by = 42;
        ctx.fillStyle = "rgba(14, 18, 28, 0.9)";
        ctx.strokeStyle = "#ffd166";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx, by, 340, 30, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffd166";
        ctx.font = "bold 11px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`CALDERA REACTOR BOSS · PHASE ${adv.bossPhase}/3 · ${Math.round(adv.geyserCharge)}%`, W / 2, by + 13);

        ctx.fillStyle = "#0b111b";
        ctx.fillRect(bx + 14, by + 18, 312, 7);
        ctx.fillStyle = "#4df5b5";
        ctx.fillRect(bx + 14, by + 18, 312 * (adv.geyserCharge / 100), 7);
      }
      ctx.restore();
    }

    drawAdvTopHint(ctx, W) {
      if (this.state !== GAME_STATES.PLAYING) return;
      const cfg = this.levelCfg;
      const adv = this.adv;
      const inBand =
        this.airPressure >= cfg.targetMinPressure && this.airPressure <= cfg.targetMaxPressure;

      let msg = "";
      let color = "#88ffb3";

      if (cfg.overloadThreshold && this.airPressure > cfg.overloadThreshold) {
        msg = "OVERLOAD WARNING! STEP ON RELIEF VALVE TO VENT EXCESS PSI!";
        color = "#ff758f";
      } else if (cfg.mode === "split_steam" || cfg.mode === "geothermal_basin") {
        msg = `SPLITTER: ${adv.splitterMode.toUpperCase()} · CHARGE BOTH TARGETS TO 100% (TARGET ${cfg.targetMinPressure}–${cfg.targetMaxPressure} PSI)`;
        color = inBand ? "#88ffb3" : "#ffd180";
      } else if (cfg.mode === "battery_forge") {
        msg = `HOLD SHIFT TO DASH · KEEP FURNACES ≥ ${cfg.targetTemp}°C & ${cfg.targetMinPressure}–${cfg.targetMaxPressure} PSI (${this.holdTimer.toFixed(1)}/${cfg.holdDurationRequired}s)`;
        color = inBand ? "#88ffb3" : "#ffd180";
      } else if (cfg.mode === "geyser_timing") {
        msg = `DODGE RED ERUPTIONS · PUMP OPEN SHUTTER AT ${cfg.targetMinPressure}–${cfg.targetMaxPressure} PSI (${Math.round(adv.geyserCharge)}%)`;
        color = inBand ? "#88ffb3" : "#ffd180";
      } else if (cfg.mode === "triple_hearth") {
        msg = `SEAL LEAKS & KEEP ALL 3 HEARTHS ≥ ${cfg.targetTemp}°C (${this.holdTimer.toFixed(1)}/${cfg.holdDurationRequired}s)`;
        color = "#ffd180";
      } else if (cfg.mode === "pressure_control") {
        msg = `REGULATE PRESSURE ${cfg.targetMinPressure}–${cfg.targetMaxPressure} PSI · CHANNEL OPEN SHUTTER & VENT OVERLOAD`;
        color = inBand ? "#88ffb3" : "#ffd180";
      } else if (cfg.mode === "ultimate_boss") {
        msg = `KEEP ALL 3 FURNACES ≥ ${cfg.targetTemp}°C & ${cfg.targetMinPressure}–${cfg.targetMaxPressure} PSI TO CONQUER CALDERA BOSS!`;
        color = inBand ? "#88ffb3" : "#ffd180";
      }

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
      ctx.fillStyle = color;
      ctx.fillText(msg, W / 2, 24);
      ctx.restore();
    }

    drawInWorldHints(ctx, W) {
      if (this.state !== GAME_STATES.PLAYING) return;

      const bothOptimal = this.hearths.every((h) => h.temp >= this.levelCfg.targetTemp);
      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 13px 'Trebuchet MS', sans-serif";
      if (bothOptimal) {
        ctx.fillStyle = "#88ffb3";
        ctx.fillText(
          `BOTH HEARTHS STEADY — HOLD FOR ${(this.levelCfg.holdDurationRequired - this.holdTimer).toFixed(1)}s`,
          W / 2,
          28
        );
      } else {
        ctx.fillStyle = "#ffd180";
        ctx.fillText(
          "KEEP BOTH HEARTHS ≥ 550°C FOR 30 SECONDS TO COMPLETE LEVEL 1",
          W / 2,
          28
        );
      }
      ctx.restore();
    }
  }

  // Boot the game
  const game = new VentSteamBellowsGame();
  window.ventSteamGame = game;
})();
