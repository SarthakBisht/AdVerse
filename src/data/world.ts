// Shared world layout so billboards, drops and bounds all agree.

export const PLAZA_HALF = 18; // player stays within [-HALF, HALF] on x/z
export const BILLBOARD_W = 8;
export const BILLBOARD_H = 4.5; // 16:9
export const DROP_RADIUS = 5; // how close you must be to claim a drop

export type BillboardSpec = {
  id: string;
  position: [number, number, number];
  rotationY: number;
  rentable?: boolean;
};

export const BILLBOARDS: BillboardSpec[] = [
  { id: 'bb-1', position: [-8, 4.6, -16], rotationY: 0 },
  { id: 'bb-2', position: [8, 4.6, -16], rotationY: 0 },
  { id: 'rent', position: [-16, 4.6, 0], rotationY: Math.PI / 2, rentable: true },
  { id: 'bb-3', position: [16, 4.6, 0], rotationY: -Math.PI / 2 },
  { id: 'bb-4', position: [-8, 4.6, 16], rotationY: Math.PI },
  { id: 'bb-5', position: [8, 4.6, 16], rotationY: Math.PI },
];

export const COUPONS = [
  'NOVA-50OFF',
  'KICKS-BOGO',
  'MECHA-EARLYACCESS',
  'ROAST-FREECUP',
  'AURA-1000CR',
  'VOID-UPGRADE',
];
