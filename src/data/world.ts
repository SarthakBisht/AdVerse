// Shared world layout for the floating neon city on an alien world.

export const CITY_HALF = 42; // horizontal flight bound (x/z)
export const FLY_MIN = 1.2; // lowest you can descend
export const FLY_MAX = 34; // ceiling
export const PLATFORM_RADIUS = 52; // reflective floating-island disc

export const BILLBOARD_W = 9;
export const BILLBOARD_H = 5.06; // 16:9
export const DROP_RADIUS = 6;

export type BillboardSpec = {
  id: string;
  position: [number, number, number];
  rotationY: number;
  rentable?: boolean;
};

// Billboards float at varied heights around the central plaza, each facing the
// centre (you fly up to them). One is the user-rentable surface.
const RING: { id: string; angle: number; r: number; y: number; rentable?: boolean }[] = [
  { id: 'bb-1', angle: 0.0, r: 24, y: 7 },
  { id: 'bb-2', angle: 1.05, r: 27, y: 13 },
  { id: 'rent', angle: 2.1, r: 23, y: 8, rentable: true },
  { id: 'bb-3', angle: 3.14, r: 28, y: 16 },
  { id: 'bb-4', angle: 4.19, r: 25, y: 9 },
  { id: 'bb-5', angle: 5.24, r: 27, y: 14 },
];

export const BILLBOARDS: BillboardSpec[] = RING.map((b) => {
  const x = Math.cos(b.angle) * b.r;
  const z = Math.sin(b.angle) * b.r;
  // yaw so the board's +z (front) points back toward the origin
  const rotationY = Math.atan2(-x, -z);
  return { id: b.id, position: [x, b.y, z], rotationY, rentable: b.rentable };
});

export const COUPONS = [
  'NOVA-50OFF',
  'KICKS-BOGO',
  'MECHA-EARLYACCESS',
  'ROAST-FREECUP',
  'AURA-1000CR',
  'VOID-UPGRADE',
];

// Deterministic tower layout (ring of skyscrapers around the plaza).
export type TowerSpec = {
  position: [number, number, number];
  height: number;
  width: number;
  depth: number;
  hue: number; // 0..1 neon tint for lit windows
};

export const TOWERS: TowerSpec[] = (() => {
  const out: TowerSpec[] = [];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const rings = [
    { r: 33, count: 14, hMin: 14, hMax: 30 },
    { r: 45, count: 18, hMin: 18, hMax: 40 },
    { r: 58, count: 22, hMin: 22, hMax: 52 },
  ];
  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + rand() * 0.25;
      const r = ring.r + (rand() - 0.5) * 8;
      const height = ring.hMin + rand() * (ring.hMax - ring.hMin);
      const width = 4 + rand() * 5;
      out.push({
        position: [Math.cos(a) * r, height / 2, Math.sin(a) * r],
        height,
        width,
        depth: 4 + rand() * 5,
        hue: rand(),
      });
    }
  }
  return out;
})();
