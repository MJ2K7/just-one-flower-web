# Just One Flower 1.0.0 | Promise Valley (Web Edition)

Faithful 1-to-1 browser port of **Just One Flower v1.0.0** (Unity 6 -> WebGL / Three.js) with zero gameplay, visual, economy, story, or audio changes.

## Features (v1.0.0)

- **Promise Valley** — 10,000,000 deterministic flowers (`9,999,999` ordinary + Mira's pink-petalled daisy), all **8 equipment stages**, **64 upgrades**, procedural wind/cloud/river/waterfall GLSL shader (`Meadow.shader`), both original films (`Meadow.mp4` and `Promise.mp4` with the interactive proposal prompt), 3D fallback dialogue scenes, procedural Web Audio synthesis, and the exact `HarvestIllustrations.png` Flower Shop UI.
- **Drone Courier & Milestones** — Press **C** on the Drone Fleet to toggle automatic delivery when the basket fills; press **P** or right-click for a 12-second `+35%` priority sweep; chimes at 25%, 50%, 75%, 90%, 99%, and 100%.
- **Live Valley Survey Map** — Press **M** to view Mira's note alongside a live 160×160 survey map showing cleared vs. remaining flower beds, river, your position, and Mira's daisy once revealed.
- **Snow Surprise (`[N]` on Title Screen)** — Independent 5-minute winter challenge with 3 buried letters revealing the daisy's row, column, and pink petal clue, 33s calm / 12s blizzard refill cycle, golden compass, falling snow, and separate personal best tracking.
- **Keepsake Records & Checkpoint Recovery** — Saves automatically every 5 seconds in browser `localStorage` with a `.bak` previous checkpoint for recovery, plus persistent fastest times and replay wedding from the Title screen.

## Controls

- **WASD** — Move (**Shift** to run/drive faster)
- **Mouse / Arrow Keys** — Look around (click canvas to lock pointer; drag-to-look also works)
- **Hold E / Left Click** — Pick / harvest / dig snow (release & tap **E** on letters or Mira's daisy)
- **Tab** — Open/close Flower Shop anywhere (**F** near the striped stall)
- **1 / 2 / 3** in Shop — Equipment / Upgrades / Sell flowers (**S** to sell all, **Enter** to buy)
- **R** (Row tractor) — Toggle one or two rows
- **Space** (Tractor / Harvester) — Toggle automatic header
- **C** (Drone fleet) — Toggle automatic delivery
- **P / Right Click** (Drone fleet) — Priority sweep (+35% fleet speed for 12 seconds)
- **N** (Title screen) — Launch Snow Surprise
- **Q** — Check remaining flowers / locate Mira's daisy
- **G** — Follow scout when one flower remains
- **M** — Mira's note & live valley survey map
- **Esc** — Pause / resume / skip film

## Local Development

```bash
npm install
npm test
npm run build
```

Built with Vite, TypeScript, and Three.js. Original Unity 6 v1.0.0 game assets, mechanics, and design preserved verbatim.
