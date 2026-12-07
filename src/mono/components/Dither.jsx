// 1-bit ordered (Bayer 8x8) dither of an image on a canvas.
// The parent controls the dot size through the imperative `setPixel` handle,
// so GSAP can tween the image from coarse to sharp.
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52,
  20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45,
  5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

const Dither = forwardRef(function Dither(
  { src, alt, initialPixel = 3, focusY = 0.5, crop = { x: 0, y: 0, w: 1, h: 1 }, gamma = 0.85 },
  ref
) {
  const canvasRef = useRef(null);
  const state = useRef({ img: null, pixel: initialPixel, drawn: 0 });

  const render = () => {
    const canvas = canvasRef.current;
    const { img, pixel } = state.current;
    if (!canvas || !img) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const px = Math.max(1, Math.round(pixel));
    const cols = Math.ceil(w / px);
    const rows = Math.ceil(h / px);

    // Sample the image (object-fit: cover) into a tiny buffer.
    const off = document.createElement('canvas');
    off.width = cols;
    off.height = rows;
    const octx = off.getContext('2d', { willReadFrequently: true });
    // Crop to `crop` (fractions of the source), then cover-fit into the buffer.
    const sx = crop.x * img.width;
    const sy = crop.y * img.height;
    const sw = crop.w * img.width;
    const sh = crop.h * img.height;
    const scale = Math.max(cols / sw, rows / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    octx.drawImage(img, sx, sy, sw, sh, (cols - dw) / 2, (rows - dh) * focusY, dw, dh);
    const data = octx.getImageData(0, 0, cols, rows);
    const d = data.data;

    // Auto-levels: stretch the 3rd–97th percentile of luminance to 0–1.
    const n = cols * rows;
    const lums = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      const i = k * 4;
      lums[k] = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
    }
    const sorted = Float32Array.from(lums).sort();
    const lo = sorted[Math.floor(n * 0.03)];
    const hi = sorted[Math.floor(n * 0.97)];
    const range = Math.max(0.01, hi - lo);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const k = y * cols + x;
        const i = k * 4;
        const lum = Math.pow(Math.min(1, Math.max(0, (lums[k] - lo) / range)), gamma);
        const on = lum > BAYER[(y % 8) * 8 + (x % 8)];
        d[i] = d[i + 1] = d[i + 2] = 255;
        d[i + 3] = on ? 255 : 0;
      }
    }
    octx.putImageData(data, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(off, 0, 0, cols * px * dpr, rows * px * dpr);
    state.current.drawn = px;
  };

  useImperativeHandle(ref, () => ({
    setPixel(p) {
      state.current.pixel = p;
      if (Math.round(p) !== state.current.drawn) render();
    },
  }));

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      state.current.img = img;
      render();
    };
    const ro = new ResizeObserver(() => render());
    ro.observe(canvasRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return <canvas ref={canvasRef} className="dither" role="img" aria-label={alt} />;
});

export default Dither;
