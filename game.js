/**
 * VENT-STEAM BELLOWS — Level 1 Engine
 * Organized with a data-driven LEVELS registry and modular entity classes
 * so Levels 2–10 can be added later without restructuring the codebase.
 */

(() => {
  "use strict";

  // =========================================================================
  // LEVEL REGISTRY (Level 1 Only — Levels 2–10 Extension Point)
  // =========================================================================
  const LEVELS = {
    1: {
      id: 1,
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
    }
    // Future levels (2–10) can be registered here with custom layouts,
    // cooling curves, wind/pressure hazards, or additional geysers.
  };

  const GAME_STATES = {
    MENU: "MENU",
    PLAYING: "PLAYING",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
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

  class Player {
    constructor(spawn) {
      this.x = spawn.x;
      this.y = spawn.y;
      this.vx = 0;
      this.vy = 0;
      this.speed = 325;
      this.facing = 1; // 1 = right, -1 = left
      this.walkPhase = 0;
      this.pumpAnim = 0;
      this.reachRadius = 175;
    }

    update(dt, keys, bounds) {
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

      this.vx = moveX * this.speed;
      this.vy = moveY * this.speed;

      this.x = Math.max(bounds.minX, Math.min(bounds.maxX, this.x + this.vx * dt));
      this.y = Math.max(bounds.minY, Math.min(bounds.maxY, this.y + this.vy * dt));

      if (moveX !== 0) {
        this.facing = moveX > 0 ? 1 : -1;
      }
      if (moveX !== 0 || moveY !== 0) {
        this.walkPhase += dt * 13;
      } else {
        this.walkPhase = 0;
      }

      this.pumpAnim = Math.max(0, this.pumpAnim - dt * 5.2);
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
      this.player = null;

      this.airPressure = 0;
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
      this.loadLevel(1);
      this.updateHUD();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    cacheDOM() {
      this.dom = {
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

        pressureArc: document.getElementById("pressure-arc"),
        pressureNeedle: document.getElementById("pressure-needle"),
        pressureVal: document.getElementById("pressure-value"),

        hudTimer: document.getElementById("hud-timer"),
        hudScore: document.getElementById("hud-score"),
        holdText: document.getElementById("hold-timer-text"),
        holdFill: document.getElementById("hold-fill"),
        levelBadge: document.getElementById("hud-level-badge"),

        screenMenu: document.getElementById("screen-menu"),
        screenComplete: document.getElementById("screen-complete"),
        screenGameover: document.getElementById("screen-gameover"),

        completeScore: document.getElementById("complete-score"),
        completeTime: document.getElementById("complete-time"),
        completePumps: document.getElementById("complete-pumps"),

        gameoverReason: document.getElementById("gameover-reason"),
        gameoverScore: document.getElementById("gameover-score"),
        gameoverTime: document.getElementById("gameover-time"),
        gameoverHold: document.getElementById("gameover-hold"),

        btnMute: document.getElementById("btn-mute"),
        btnHudMenu: document.getElementById("btn-hud-menu"),
        btnHudRestart: document.getElementById("btn-hud-restart"),
        btnStartLevel1: document.getElementById("btn-start-level1"),
        btnCompleteRestart: document.getElementById("btn-complete-restart"),
        btnCompleteMenu: document.getElementById("btn-complete-menu"),
        btnGameoverRestart: document.getElementById("btn-gameover-restart"),
        btnGameoverMenu: document.getElementById("btn-gameover-menu")
      };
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
          this.tryCompressBellows();
        }
      });

      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.code);
      });

      window.addEventListener("blur", () => {
        this.keys.clear();
      });

      this.canvas.addEventListener("mousedown", (e) => {
        if (this.state !== GAME_STATES.PLAYING) return;
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;
        this.tryCompressBellows(cx, cy);
      });

      this.dom.btnStartLevel1.addEventListener("click", () => this.startGame(1));
      this.dom.btnHudRestart.addEventListener("click", () => this.startGame(this.currentLevelNum));
      this.dom.btnCompleteRestart.addEventListener("click", () => this.startGame(this.currentLevelNum));
      this.dom.btnGameoverRestart.addEventListener("click", () => this.startGame(this.currentLevelNum));

      const toMenu = () => this.showMainMenu();
      this.dom.btnHudMenu.addEventListener("click", toMenu);
      this.dom.btnCompleteMenu.addEventListener("click", toMenu);
      this.dom.btnGameoverMenu.addEventListener("click", toMenu);

      this.dom.btnMute.addEventListener("click", () => {
        this.audio.muted = !this.audio.muted;
        this.dom.btnMute.textContent = this.audio.muted ? "🔇" : "🔊";
      });
    }

    loadLevel(levelNum) {
      const cfg = LEVELS[levelNum];
      if (!cfg) {
        throw new Error(`Level ${levelNum} is not implemented.`);
      }
      this.currentLevelNum = levelNum;
      this.levelCfg = cfg;

      this.hearths = cfg.hearths.map((h) => new ForgeHearth(h, cfg));
      this.geysers = cfg.geysers.map((g) => new GeothermalGeyser(g));
      this.batteries = cfg.batteries.map((b) => new SteamBattery(b));
      this.player = new Player(cfg.playerSpawn);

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

    showOverlay(name) {
      this.dom.screenMenu.classList.toggle("active", name === "menu");
      this.dom.screenComplete.classList.toggle("active", name === "complete");
      this.dom.screenGameover.classList.toggle("active", name === "gameover");
    }

    showMainMenu() {
      this.state = GAME_STATES.MENU;
      this.keys.clear();
      this.loadLevel(1);
      this.updateHUD();
      this.showOverlay("menu");
    }

    startGame(levelNum = 1) {
      this.keys.clear();
      this.loadLevel(levelNum);
      this.state = GAME_STATES.PLAYING;
      this.showOverlay(null);
      this.updateHUD();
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

    update(dt) {
      this.bgTime += dt;
      this.pumpCooldown = Math.max(0, this.pumpCooldown - dt);

      // Keep geysers and hearth flames visually alive on menu too
      for (const geyser of this.geysers) {
        geyser.update(dt, this.particles, this.audio);
      }
      for (const hearth of this.hearths) {
        hearth.update(dt, this.particles);
      }
      this.particles.update(dt);

      if (this.state !== GAME_STATES.PLAYING) return;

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

    triggerLevelComplete() {
      this.state = GAME_STATES.LEVEL_COMPLETE;
      this.score += 500;
      this.updateHUD();
      this.audio.playVictory();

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

      this.dom.gameoverReason.textContent =
        `${reason} Compress the bellows with Spacebar or Click to restore air pressure.`;
      this.dom.gameoverScore.textContent = Math.round(this.score).toLocaleString();
      this.dom.gameoverTime.textContent = this.formatTime(this.elapsedTime);
      this.dom.gameoverHold.textContent = `${this.bestHoldTimer.toFixed(1)}s`;
      this.showOverlay("gameover");
    }

    formatTime(seconds) {
      const total = Math.floor(seconds);
      const mins = String(Math.floor(total / 60)).padStart(2, "0");
      const secs = String(total % 60).padStart(2, "0");
      return `${mins}:${secs}`;
    }

    updateHUD() {
      // Hearths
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

      // Batteries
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

      // Pressure Gauge (semicircle arc length ~ 170)
      const pRatio = Math.max(0, Math.min(1, this.airPressure / this.levelCfg.maxPressure));
      const dashOffset = 170 - pRatio * 170;
      this.dom.pressureArc.style.strokeDashoffset = dashOffset.toFixed(1);
      this.dom.pressureArc.style.stroke =
        pRatio >= 0.35 && pRatio <= 0.88 ? "#44e37c" : pRatio > 0.88 ? "#ff6b6b" : "#ff9d2e";
      const needleDeg = -90 + pRatio * 180;
      this.dom.pressureNeedle.setAttribute("transform", `rotate(${needleDeg.toFixed(1)} 70 72)`);
      this.dom.pressureVal.textContent = `${Math.round(this.airPressure)} PSI`;

      // Timer, Score, Hold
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
        ctx.fillText("SPACE / CLICK", bx, by - topOffset - 16);
      } else {
        ctx.fillStyle = "#9aa7bd";
        ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("BELLOWS", bx, by + 46);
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
