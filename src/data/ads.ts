import * as THREE from 'three';

export type AdCreative = {
  brand: string;
  tagline: string;
  bg: [string, string]; // gradient stops
  fg: string;
  accent: string;
};

// Mock ad inventory — curated placeholders that look + behave like real ads,
// with zero ad-network policy risk (see CLAUDE.md). Swap for real creatives later.
export const ADS: AdCreative[] = [
  { brand: 'NOVA COLA', tagline: 'Taste the year 3000', bg: ['#2b005e', '#ff2bd1'], fg: '#ffffff', accent: '#19f0ff' },
  { brand: 'HYPERKICKS', tagline: 'Run on light', bg: ['#001b2e', '#19f0ff'], fg: '#001018', accent: '#b6ff3b' },
  { brand: 'MECHA RAID', tagline: 'Pilots wanted. Now.', bg: ['#1a0030', '#7b2bff'], fg: '#ffffff', accent: '#ff2bd1' },
  { brand: 'SYNTH ROAST', tagline: 'Coffee, recompiled', bg: ['#3a1c00', '#ffb000'], fg: '#1a0d00', accent: '#ff2bd1' },
  { brand: 'AURA BANK', tagline: 'Your credits, weightless', bg: ['#00231f', '#00ffc8'], fg: '#001a16', accent: '#19f0ff' },
  { brand: 'VOID AIR', tagline: 'Fly the dark side', bg: ['#0a0014', '#5a00ff'], fg: '#ffffff', accent: '#b6ff3b' },
];

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** Draw a mock ad to a canvas and return a CanvasTexture sized 16:9. */
export function makeAdTexture(ad: AdCreative): THREE.CanvasTexture {
  const W = 1024;
  const H = 576;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;

  const grad = c.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, ad.bg[0]);
  grad.addColorStop(1, ad.bg[1]);
  c.fillStyle = grad;
  c.fillRect(0, 0, W, H);

  // subtle scanlines for the screen feel
  c.globalAlpha = 0.06;
  c.fillStyle = '#000';
  for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 2);
  c.globalAlpha = 1;

  // accent frame
  c.strokeStyle = ad.accent;
  c.lineWidth = 10;
  roundRect(c, 24, 24, W - 48, H - 48, 28);
  c.stroke();

  // "AD" tag
  c.fillStyle = ad.accent;
  roundRect(c, 48, 48, 130, 64, 14);
  c.fill();
  c.fillStyle = '#05010f';
  c.font = '900 42px Orbitron, sans-serif';
  c.textBaseline = 'middle';
  c.fillText('AD', 78, 82);

  // brand
  c.fillStyle = ad.fg;
  c.font = '900 104px Orbitron, sans-serif';
  c.textBaseline = 'alphabetic';
  c.fillText(ad.brand, 64, 360);

  // tagline
  c.fillStyle = ad.accent;
  c.font = '700 46px Orbitron, sans-serif';
  c.fillText(ad.tagline, 66, 430);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Build a CanvasTexture from an arbitrary image URL/dataURL (user-uploaded billboard). */
export function makeImageTexture(src: string): Promise<THREE.Texture> {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(
      src,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        resolve(tex);
      },
      undefined,
      reject,
    );
  });
}
