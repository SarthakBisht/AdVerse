# CLAUDE.md — AdVerse

Inherits `../CLAUDE.md` (MVPs workspace rules: structure, Windows/PowerShell,
pnpm/uv, guardrails). This file adds **only** project-specific guidance.

## What this is
A neon cyberpunk virtual world where **the spectacle is the advertising**. Users
spawn as avatars in a Times-Square-style plaza, walk around, chat, and the
environment is plastered with living billboards. The pitch: *come for the people,
stay for the spectacle, return for the drops* — ads pay for a free world. MVP is
single-player + scripted NPC crowd; real multiplayer is the next milestone.

## Stack
- **Language / framework:** TypeScript + React 18 + Vite (client-only SPA)
- **3D:** React Three Fiber + drei + Three.js, bloom via `@react-three/postprocessing`
- **State:** Zustand
- **Styling / UI:** Tailwind (HUD/chat/modal overlay over the canvas)
- **Package manager:** pnpm
- **Datastore:** none — NPCs are scripted client-side, ads are generated canvas
  textures, rented billboard image persists in `localStorage`

## Run it
```powershell
pnpm install
pnpm dev          # http://localhost:5173 (opens automatically)
pnpm build        # tsc -b + vite build -> dist/
pnpm typecheck    # tsc --noEmit
```

## Environment
No env vars are required for the MVP — it runs fully client-side. `.env.example`
lists placeholders for FUTURE milestones only (realtime server URL, ad provider
id). Never commit a real `.env`.

## Architecture
Client-only. `App` mounts the R3F `<World>` (the 3D scene) plus a DOM HUD overlay
and the rent modal. A single Zustand store is the source of truth; `playerPos` is
a mutable `Vector3` updated every frame (read in `useFrame`, never via `set`, to
avoid re-renders).
```
src/
  App.tsx                 # composes World + HUD + RentModal, restores rented ad
  state/store.ts          # Zustand: player pos, chat, drops, claimed, rented ad
  data/
    ads.ts                # mock ad creatives + canvas-texture generators
    world.ts              # plaza bounds, billboard layout, coupon list
  hooks/useKeyboard.ts    # WASD/arrow tracking (ref, gated by chat focus)
  world/
    World.tsx             # Canvas: lights, fog, bloom, assembles the scene
    Plaza.tsx             # floor, neon grid, procedural skyline
    Billboard.tsx         # cycling-ad / rentable surface, drop highlight
    Player.tsx            # avatar, movement, follow camera, emote bubble
    NPC.tsx               # wandering NPCs with chat bubbles -> global feed
    Drops.tsx             # charges a billboard, proximity + E-to-claim
  ui/
    HUD.tsx               # brand, chat, emotes, rent button, toast
    RentModal.tsx         # image upload -> localStorage -> live billboard
```

## Conventions (beyond the workspace defaults)
- **No real ad-network code in the 3D scene.** Ads are mock `CanvasTexture`s. See
  the monetization gotcha below before wiring any provider.
- Per-frame logic reads non-reactive state via `useWorld.getState()`; only UI
  subscribes with selectors. Don't put fast-changing values in reactive state.
- Emissive "neon" materials that should bloom use `toneMapped={false}`.

## Scope
- **In:** one shared plaza; avatar + WASD movement + follow camera; ~6 animated
  billboards cycling mock ads; NPC crowd with chat bubbles; player text chat +
  emotes; periodic claimable drops (proximity + E); rent-a-billboard local upload.
- **Out (don't build yet):** real multiplayer netcode, accounts/server
  persistence, real ad-network integration, multiple zones, voice, mobile.
- **Done when:** load the page → walk a neon plaza → see ads cycling + NPCs
  chatting → claim a drop → upload your own billboard, all client-side.

## Plan / roadmap
- [x] Scaffold + R3F canvas, plaza, fog/bloom, follow camera
- [x] Player avatar + WASD movement + bounds
- [x] Billboards cycling mock creatives (spectacle)
- [x] NPC crowd + chat bubbles + player chat/emotes
- [x] Drops: charge → proximity → E-to-claim → toast/HUD
- [x] Rent-a-billboard upload + localStorage persistence
- [ ] **Next:** real multiplayer (socket.io/Colyseus server, separate folder)
- [ ] Compliant real monetization (2D billboard-detail ad overlay)

## Enhancement ideas (backlog)
Approved-but-deferred, not commitments.
- Real-time multiplayer presence + proximity voice/chat.
- Self-serve ad marketplace (paid billboard rentals, scheduling, moderation).
- Live brand events / timed drops tied to real campaigns.
- Mobile/touch controls; avatar customization; multiple themed zones.

## Gotchas & constraints
- **⚠️ Google AdSense ≠ 3D textures.** Rendering AdSense/AdX inside WebGL, plus
  incentivized viewing (walk-up-to-claim), violates Google policy and risks an
  account ban. Real monetization must use direct ad sales or a policy-compliant
  HTML ad unit on a 2D "billboard detail" page — NOT textures in the canvas.
- **WebGL + external images:** third-party creatives often lack CORS headers and
  taint the canvas. MVP avoids this entirely (procedural textures + user dataURL
  uploads). Any future external creative needs a CORS-safe source or a proxy.
- **pnpm 11 + esbuild:** `pnpm-workspace.yaml` (`allowBuilds: esbuild: true`) must
  exist before `pnpm install` or the install fails. It's already committed.
- Bloom is GPU-heavy; keep `intensity` modest and watch perf on low-end GPUs.

## Assumptions
- Vite SPA chosen over Next.js (3D-first, no SSR benefit; a separate WS server
  slots in later for multiplayer). Easy to revisit.
- Rented image persists only in the current browser (`localStorage`) for the MVP.
