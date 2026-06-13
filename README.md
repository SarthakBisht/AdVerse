# AdVerse 🌃🛸

A neon cyberpunk virtual world where **the spectacle is the advertising**. You're
a **flying robot** drifting through a floating skyscraper city on an alien world —
nebula sky, wet reflective streets, billboards everywhere, and a crowd of other
robots roaming the air. Fly up to glowing billboards to claim drops. A free world
that ads pay for.

> **MVP:** single-player + scripted flying-robot crowd, all client-side. Real-time
> multiplayer is the next milestone.

## Features
- 🤖 **Fly as a robot** — animated glTF avatar (idle/thrust/emote), 6-DOF flight, chase camera.
- 🌌 **Floating alien city** — nebula skybox, drifting stars + embers, a reflective island street, and a skyline of skyscrapers with lit neon windows, all under heavy bloom.
- 📺 **Spectacle billboards** — animated surfaces floating around the plaza, cycling mock ad creatives.
- 👥 **A living crowd** — flying-robot NPCs wander, chat, and emote; you can chat + emote (real animations).
- 🎁 **Drops & rewards** — a billboard randomly charges up; fly close and press **E** to claim a coupon.
- 🏙️ **Rent-a-billboard** — upload your own image and it goes live on a board (saved in your browser).

## Run it
```powershell
pnpm install
pnpm dev          # http://localhost:5173
```
Build: `pnpm build` → `dist/`. Type-check: `pnpm typecheck`.

## Controls
| Action | Key |
| --- | --- |
| Fly (horizontal) | **W A S D** / arrows |
| Ascend / descend | **Space** / **Shift** (or **Q**) |
| Claim a drop (when near a glowing billboard) | **E** |
| Chat | type in the bottom-left box, Enter to send |
| Emote (your robot animates) | emoji buttons, bottom-right |
| Rent a billboard | button, bottom-right |

## Stack
TypeScript · React 18 · Vite · React Three Fiber / Three.js (+ drei
`MeshReflectorMaterial`, `Stars`, `Sparkles`) · `@react-three/postprocessing`
bloom · Zustand · Tailwind. Avatar/NPCs use the CC0 **RobotExpressive** glTF
(`public/models/`). No backend in the MVP. See [CLAUDE.md](CLAUDE.md) for
architecture, scope, and the **ad-monetization caveat** (don't render Google
AdSense as 3D textures).
