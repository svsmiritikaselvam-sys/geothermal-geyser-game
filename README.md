# GEYSER BELLOWS (VENT-STEAM BELLOWS — Levels 1–10)

An educational 2D HTML5 Canvas game exploring **geothermal steam energy, pneumatic air pressure, steam distribution, battery storage, and forge combustion** across a complete **10-level campaign**.

## How to Play

1. Open `index.html` in any modern web browser (or serve the folder with a local static server).
2. Select any of **Levels 1–10** from the Main Menu Campaign Grid (or click **Play Next Level**).
3. Progress, best scores, and audio preferences are automatically saved in browser `localStorage` (`geyser_bellows_save_v1`).

## Controls

| Action | Input |
| :--- | :--- |
| Move Character | `W` `A` `S` `D` or Arrow Keys (`↑` `↓` `←` `→`) |
| Pump / Hold & Release Bellows | `Spacebar` or Mouse `Left-Click` (hold & release on shutter levels 3, 4, 6, 8, 9) |
| High-Speed Steam Dash | Hold `Shift` while moving (Levels 5, 9, 10 — consumes Cell A & B energy) |
| Toggle Splitter / Interact | `E` key, `Click` splitter, or step onto Valves / Splitter / Relief Valves |
| Pause / Resume | `P` / `Esc` or `⏸` button (Levels 2–10) |
| Restart Level | `↻ Restart` button in the bottom ribbon or end/pause screens |
| Main Menu | `☰` button in the HUD or `Main Menu` on overlays |
| Mute / Unmute Audio | `🔊` button in the HUD |

## Campaign Levels (1–10)

1. **Level 1 — Twin Forge Vents (Easy):** Keep both West and East Hearths at or above `550°C` for `30s`. Stand near erupting geysers to recharge `Cell A` & `Cell B`.
2. **Level 2 — Frozen Geyser Challenge (Medium):** Thaw 3 frozen chambers, open/seal steam valves (`45–85 PSI`), collect energy cells, and dodge moving ice within `60s`.
3. **Level 3 — Geyser Bellows (Medium):** Hold and release the dual-action bellows while the pipe shutter is `OPEN`, maintain `50–78 PSI`, and use the relief valve to charge the Grand Geyser to `100%`.
4. **Level 4 — Split Steam Path (Medium):** Route steam through a Y-junction **Steam Splitter** (`SPLIT`, `UPPER`, `LOWER`) to charge both North and South Vents through tighter timed shutters within `110s`.
5. **Level 5 — Battery Challenge (Medium):** Manage dual batteries (`Cell A` & `Cell B`), hold `Shift` for high-speed dashes (drains battery energy), recharge at geysers/nodes, and hold both furnaces `>= 520°C` at `44–84 PSI` for `26s`.
6. **Level 6 — Geyser Timing (Hard):** Navigate 4 timed eruption zones (`SAFE` teal → `WARNING` amber → `SCALDING` red) and moving steam obstacles while charging the Grand Geyser at `50–78 PSI`.
7. **Level 7 — Triple Hearth Challenge (Hard):** Maintain three connected hearths (`West`, `Apex`, `East`) at `>= 560°C` for `20s`, distributing manifold steam and sealing junction leaks.
8. **Level 8 — Pressure Control (Hard):** Counter subterranean thermal surges by venting excess pressure at dual Relief Valves and channeling open-shutter pulses (`45–75 PSI`) before Overload Stress hits `100%`.
9. **Level 9 — Extreme Geothermal Basin (Very Hard):** Combines split steam routing, dual-battery dashes, pressure overload regulation, timed eruption vents, and 4 patrolling hazards within `125s`.
10. **Level 10 — Ultimate Geyser Master (Extreme):** 3-phase **Grand Caldera Reactor** boss battle combining 3 furnace targets, core shutter timing, dual-battery dashes, leak sealing, overload control, and escalating caldera eruptions. Completing Level 10 unlocks the **Final Victory Screen**!

## Project Structure

- `index.html` — Page layout, multi-mode telemetry HUD (pressure dial, hearth/target bars, dual batteries, timer/score), 10-level menu, briefing, completion, victory, and game-over overlays.
- `style.css` — Geothermal steampunk styling, responsive HUD grid, 10-level campaign selector, and modal dialogs.
- `game.js` — `LEVELS` registry (`1`–`10`), `localStorage` save system, procedural Web Audio SFX (`AudioFX`), particle engine (`ParticleSystem`), entity classes, and `VentSteamBellowsGame`.
- `README.md` — Game overview, controls, and 10-level guide.  ## Technology and Game Systems

### Core Technology
- HTML5 Canvas for 2D game rendering.
- JavaScript for game logic and player interactions.
- CSS for styling and user interface.

### Game Systems
- Geothermal steam energy management.
- Pneumatic air pressure control.
- Steam distribution mechanics.
- Battery storage management.
- Forge combustion challenges.

### Progress Tracking
- 10 campaign levels.
- Browser-based progress saving.
- Best scores and audio preferences saved using localStorage.

### Project Goal
The goal of this game is to introduce geothermal energy concepts through interactive gameplay and level-based challenges.## Project Development
- Improved geothermal geyser gameplay.
- Added level progression.
- Updated game documentation.## Game Features
- 10 challenging geothermal geyser levels.
- Steam pressure management.
- Pneumatic air pressure mechanics.
- Interactive gameplay challenges.
- Level progression system.## Game Controls
- Use keyboard controls to move the player.
- Monitor the steam pressure.
- Activate the geyser mechanisms.
- Avoid obstacles.
- Complete each level to progress.## Game Objectives
- Understand geothermal energy.
- Control steam pressure.
- Manage geyser pressure safely.
- Solve challenges in each level.
- Complete all 10 levels.## Educational Purpose
- Learn about geothermal energy.
- Understand steam generation.
- Explore pressure management.
- Learn through interactive gameplay.
- Develop problem-solving skills.## Technologies Used
- HTML
- CSS
- JavaScript
- GitHub
- Visual Studio Code## Project Overview
Antigravity is an interactive geothermal geyser game.
Players complete different levels by managing pressure,
operating mechanisms, and overcoming challenges.## Level Progression
- Players start from Level 1.
- Each level introduces new challenges.
- Difficulty increases with progression.
- Players must complete objectives to unlock the next level.## System Requirements
- A modern web browser.
- Internet connection.
- Keyboard for game controls.
- A device supporting JavaScript.## Future Enhancements
- Introduce improved game animations.
- Enhance user interface design.
- Add new gameplay challenges.
- Improve performance.
- Expand interactive features.## Gameplay Experience
- Interactive geothermal environment.
- Challenging pressure-control tasks.
- Multiple levels with unique objectives.
- Real-time gameplay feedback.
- Progressive difficulty.## How to Run
1. Clone the GitHub repository.
2. Open the project folder.
3. Launch the game in a web browser.
4. Start playing from Level 1.## Development Notes
- Continuous game improvements.
- Regular testing of gameplay.
- Level design improvements.
- Bug fixes and performance updates.## Level Design
- Each level has a unique challenge.
- Players must manage pressure carefully.
- Obstacles increase gameplay difficulty.
- Each stage tests player skills.## Pressure Management
- Monitor the pressure level.
- Maintain pressure within the target range.
- Use pressure-control mechanisms.
- Avoid excessive pressure buildup.## Obstacles and Challenges
- Navigate through gameplay obstacles.
- Manage changing pressure conditions.
- Complete level-specific challenges.
- Improve timing and control skills.## Project Goals
- Create an engaging geothermal game.
- Improve player interaction.
- Provide challenging gameplay.
- Demonstrate geothermal concepts.
- Build an enjoyable learning experience.## Conclusion
Antigravity provides an interactive geothermal gaming experience.
It combines pressure management, level-based challenges,
and educational concepts to create an engaging game.## Latest Development Update

- Improved homepage presentation.
- Enhanced responsive styling.
- Added accessibility improvements.
- Refined user interface interactions.
- Continued gameplay development and testing.
