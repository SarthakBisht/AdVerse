# CLAUDE.md — AdVerse

Inherits `../CLAUDE.md` (MVPs workspace rules: structure, Windows/PowerShell,
pnpm/uv, guardrails). This file adds **only** project-specific guidance.

## What this is
A neon cyberpunk virtual world where **the spectacle is the advertising**. You're
a **flying robot** in a floating skyscraper city on an alien world (nebula sky,
reflective streets), surrounded by living billboards and a crowd of other flying
robots. The pitch: *come for the people, stay for the spectacle, return for the
drops* — ads pay for a free world. MVP is single-player + scripted flying-robot
crowd; real multiplayer is the next milestone.

## Stack
- **Language / framework:** TypeScript + React 18 + Vite (client-only SPA)
- **3D:** React Three Fiber + drei + Three.js; drei `MeshReflectorMaterial` (wet
  street), `Stars` + `Sparkles` (sky/embers); bloom + vignette via
  `@react-three/postprocessing`
- **Characters:** CC0 **RobotExpressive** glTF in `public/models/`, cloned per
  instance with `SkeletonUtils` (`clone` named export), animated via drei
  `useAnimations`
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
public/models/RobotExpressive.glb   # CC0 animated robot (avatar + NPCs)
src/
  App.tsx                 # composes World + HUD + RentModal, restores rented ad
  state/store.ts          # Zustand: player pos (x/y/z), chat, drops, rented ad
  data/
    ads.ts                # mock ad creatives + canvas-texture generators
    world.ts              # flight bounds, billboard + tower layout, coupons
  hooks/useKeyboard.ts    # WASD + Space/Shift fly keys (ref, gated by chat focus)
  world/
    World.tsx             # Canvas: lights, fog, bloom, assembles the scene
    SpaceSky.tsx          # nebula sprites + Stars + Sparkles
    FloatingCity.tsx      # reflective island platform + windowed skyscrapers
    RobotModel.tsx        # reusable cloned+animated robot (action + emote)
    Billboard.tsx         # floating cycling-ad / rentable surface, drop highlight
    Player.tsx            # flying robot, 6-DOF movement, chase camera, emotes
    NPC.tsx               # wandering flying-robot crowd -> chat bubbles + feed
    Drops.tsx             # charges a billboard, 3D proximity + E-to-claim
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
- Every robot is an independent `SkeletonUtils.clone` with **cloned materials**
  (`RobotModel.tsx`) so per-instance tints/animations don't bleed. Keep the robot
  count low (~6) — skinned meshes + bloom + reflections are the perf budget.
- Valid RobotExpressive clips: `Idle Walking Running Dance Jump Wave ThumbsUp Yes
  No Punch Sitting Standing Death`. Emote buttons map emoji → clip in `Player.tsx`.

## Scope
- **In:** floating alien city (nebula sky, reflective island, windowed towers);
  flying-robot avatar (6-DOF) + chase camera; ~6 floating billboards cycling mock
  ads; flying-robot NPC crowd with chat bubbles + emotes; player text chat +
  animated emotes; periodic claimable drops (3D proximity + E); rent-a-billboard.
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
- [x] **Visual overhaul:** flying-robot glTF avatar + NPCs, floating alien city,
      nebula sky, reflective streets, windowed towers, stronger bloom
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
