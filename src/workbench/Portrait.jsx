// src/workbench/Portrait.jsx
// The photo sharpens from coarse pixels on load; the pointer carries a window that
// redraws it as four-colour dithering.

import { useEffect, useRef, useState } from 'react';
import photo from '../assets/siva.jpg';

const W = 960;
const H = 1200;
const PALETTE = [[11, 11, 9], [23, 92, 44], [59, 255, 91], [255, 244, 194]];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const STEPS = [64, 40, 24, 12, 6, 1]; // pixel sizes; 1 is the untouched photo
const LENS = 320;
const DITHER = 8;

function shrink(img, px) {
  const c = document.createElement('canvas');
  c.width = Math.round(W / px);
  c.height = Math.round(H / px);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c;
}

function dithered(img, px) {
  const c = shrink(img, px);
  const g = c.getContext('2d');
  const data = g.getImageData(0, 0, c.width, c.height);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = i / 4;
    const row = Math.floor(n / c.width);
    const bayer = BAYER[(row % 4) * 4 + ((n % c.width) % 4)] / 16 - 0.47;
    // the trees are green and blown out; weighting red separates skin and shirt from them
    const lum = Math.pow((d[i] * 0.6 + d[i + 1] * 0.3 + d[i + 2] * 0.1) / 255, 0.8) * 1.1;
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
    let dots;

    const draw = (lens) => {
      if (!sheet) return;
      g.imageSmoothingEnabled = false;
      g.drawImage(sheet, 0, 0, W, H);
      if (!lens) return;
      const x = Math.round(lens.x / 40) * 40 - LENS / 2;
      const y = Math.round(lens.y / 40) * 40 - LENS / 2;
      g.save();
      g.beginPath();
      g.rect(x, y, LENS, LENS);
      g.clip();
      dots ??= dithered(img, DITHER);
      g.drawImage(dots, 0, 0, W, H);
      g.restore();
      g.lineWidth = 8;
      g.strokeStyle = '#fff4c2';
      g.strokeRect(x, y, LENS, LENS);
    };

    const resolve = (i) => {
      sheet = STEPS[i] === 1 ? img : shrink(img, STEPS[i]);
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
      <canvas ref={ref} width={W} height={H} className="portrait-canvas" role="img" aria-label="Siva, smiling, with trees behind" />
    </>
  );
}
