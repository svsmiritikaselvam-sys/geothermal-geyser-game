# VENT-STEAM BELLOWS (Level 1)

An educational 2D HTML5 Canvas game exploring **geothermal steam energy, pneumatic air pressure, and forge combustion**.

> **Scope:** This build implements **Level 1 (`Twin Forge Vents`)** only. The engine is organized around a data-driven `LEVELS` registry in `game.js` so Levels 2–10 can be added later without rebuilding the project.

## How to Play

1. Open `index.html` in any modern web browser (or serve the folder with a local static server such as `python -m http.server`).
2. Click **Start Level 1** on the Main Menu.
3. Move your geothermal smith around the forge floor and keep both the **West Hearth** and **East Hearth** at or above **550°C** for **30 continuous seconds**.
4. Do not let either hearth cool to **0°C**, or the forge goes out (**Game Over**).

## Controls

| Action | Input |
| :--- | :--- |
| Move Character | `W` `A` `S` `D` or Arrow Keys (`↑` `↓` `←` `→`) |
| Compress Bellows | `Spacebar` or Mouse `Click` (when near a bellows) |
| Restart Level | `↻ Restart` button in the bottom ribbon or end screens |
| Main Menu | `☰` button in the HUD or `Main Menu` on end screens |
| Mute / Unmute Audio | `🔊` button in the HUD |

## Game Mechanics & HUD

- **Two Temperature Bars (West & East Hearths):** Range from `0°C` to `1000°C` with a green target marker at `550°C`.
- **Air Pressure Gauge (0–100 PSI):** Compressing a bellows pushes pressurized air into the copper manifold, boosting hearth heat gain and slowing cooling. Above `92 PSI`, the central safety relief valve vents excess steam.
- **Two Battery Indicators (Cell A & Cell B):** Linked to the West and East Geothermal Geysers. Standing near simmering or erupting geysers recharges the steam cells, which provide pneumatic bellows boosts and thermal coil insulation.
- **Timer, Stability Hold & Score:** Tracks elapsed time, the 30-second continuous stability hold bar, and score earned from efficient bellows pumping and sustained optimal hearth temperatures.

## Project Structure

- `index.html` — Page layout, telemetry HUD (temperature bars, SVG pressure gauge, battery indicators, timer/score), and menu/win/game-over overlays.
- `style.css` — Geothermal steampunk styling, responsive HUD grid, gauge transitions, and modal dialogs.
- `game.js` — `LEVELS` configuration registry, procedural Web Audio SFX (`AudioFX`), particle engine (`ParticleSystem`), entity classes (`ForgeHearth`, `GeothermalGeyser`, `SteamBattery`, `Player`), and the `VentSteamBellowsGame` loop/renderer.
- `README.md` — Documentation and extension notes.

## Extending to Levels 2–10

Add entries `2` through `10` to the `LEVELS` object in `game.js` with custom `hearths`, `geysers`, `batteries`, `targetTemp`, `holdDurationRequired`, and `baseCoolingRate` values, then call `game.startGame(levelNumber)`.
