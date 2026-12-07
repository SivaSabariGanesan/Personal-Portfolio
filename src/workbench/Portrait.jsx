// src/workbench/Portrait.jsx
// The photo redrawn as four-colour dithered pixels. It resolves from coarse to
// fine on load; the pointer opens a window onto the original.

import { useEffect, useRef, useState } from 'react';
import photo from '../assets/hero_portrait.jpg';

const W = 480;
const H = 600;
const CROP = { x: 150 / 896, y: 300 / 1200, w: 520 / 896, h: 650 / 1200 };
const PALETTE = [[11, 11, 9], [23, 92, 44], [59, 255, 91], [255, 244, 194]];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const STEPS = [40, 20, 12, 8, 5, 4];
const LENS = 160;

const crop = (img) => [img, CROP.x * img.width, CROP.y * img.height, CROP.w * img.width, CROP.h * img.height];

function dithered(img, px) {
  const c = document.createElement('canvas');
  c.width = Math.round(W / px);
  c.height = Math.round(H / px);
  const g = c.getContext('2d');
  g.drawImage(...crop(img), 0, 0, c.width, c.height);
  const data = g.getImageData(0, 0, c.width, c.height);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = i / 4;
    const row = Math.floor(n / c.width);
    const bayer = BAYER[(row % 4) * 4 + ((n % c.width) % 4)] / 16 - 0.47;
    // the photo is dark, so lift the mids before quantising
    const lum = Math.pow((d[i] * 0.45 + d[i + 1] * 0.45 + d[i + 2] * 0.1) / 255, 0.62) * 1.25;
    const tone = Math.max(0, Math.min(3, Math.round(lum * 3 + bayer * 0.9)));
    d.set(PALETTE[tone], i);
  }
  g.putImageData(data, 0, 0);
  return c;
}

export default function Portrait({ calm }) {
  const ref = useRef(null);
  const [px, setPx] = useState(STEPS[0]);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas.getContext('2d');
    const img = new Image();
    let timer;
    let sheet;

    const draw = (lens) => {
      if (!sheet) return;
      g.imageSmoothingEnabled = false;
      g.drawImage(sheet, 0, 0, W, H);
      if (!lens) return;
      const x = Math.round(lens.x / 20) * 20 - LENS / 2;
      const y = Math.round(lens.y / 20) * 20 - LENS / 2;
      g.save();
      g.beginPath();
      g.rect(x, y, LENS, LENS);
      g.clip();
      g.imageSmoothingEnabled = true;
      g.drawImage(...crop(img), 0, 0, W, H);
      g.restore();
      g.lineWidth = 4;
      g.strokeStyle = '#fff4c2';
      g.strokeRect(x, y, LENS, LENS);
    };

    const resolve = (i) => {
      sheet = dithered(img, STEPS[i]);
      setPx(STEPS[i]);
      draw();
      if (i < STEPS.length - 1) timer = setTimeout(resolve, 220, i + 1);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      draw({ x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H });
    };
    const onLeave = () => draw();

    img.onload = () => {
      timer = setTimeout(resolve, calm ? 0 : 900, calm ? STEPS.length - 1 : 0);
    };
    img.src = photo;
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    return () => {
      clearTimeout(timer);
      img.onload = null;
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [calm]);

  return (
    <>
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>siva.png</span>
        <span className="win-px">{px} px</span>
      </div>
      <canvas ref={ref} width={W} height={H} className="portrait-canvas" role="img" aria-label="Pixel portrait of Siva at a desk" />
    </>
  );
}
