# AdVerse 🌃

A neon cyberpunk virtual world where **the spectacle is the advertising**. Spawn
into a Times-Square-style plaza, walk around, chat with the crowd, watch living
billboards, and walk up to glowing drops to claim rewards. A free world that ads
pay for.

> **MVP:** single-player + scripted NPC crowd, all client-side. Real-time
> multiplayer is the next milestone.

## Features
- 🕹️ **Walkable 3D plaza** — third-person avatar, WASD/arrow movement, follow camera, neon + bloom.
- 📺 **Spectacle billboards** — ~6 animated surfaces cycling mock ad creatives.
- 👥 **A living crowd** — NPC avatars wander and chat; you can chat + emote.
- 🎁 **Drops & rewards** — a billboard randomly charges up; get close and press **E** to claim a coupon.
- 🏙️ **Rent-a-billboard** — upload your own image and it goes live on the west board (saved in your browser).

## Run it
```powershell
pnpm install
pnpm dev          # http://localhost:5173
```
Build: `pnpm build` → `dist/`. Type-check: `pnpm typecheck`.

## Controls
| Action | Key |
| --- | --- |
| Move | **W A S D** / arrows |
| Claim a drop (when near a glowing billboard) | **E** |
| Chat | type in the bottom-left box, Enter to send |
| Emote | emoji buttons, bottom-right |
| Rent a billboard | button, bottom-right |

## Stack
TypeScript · React 18 · Vite · React Three Fiber / Three.js · Zustand · Tailwind.
No backend in the MVP. See [CLAUDE.md](CLAUDE.md) for architecture, scope, and the
**important ad-monetization caveat** (don't render Google AdSense as 3D textures).
