// src/workbench/keyboard.js
// The 3D skill keyboard. One fixed canvas, one world unit = one CSS pixel at z=0,
// so the board can be parked on any DOM element. It sits in the hero, breaks
// apart while you scroll, and reassembles in the skills dock and the footer.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const COLS = 6;
const FOV = 28;

// One [cap, legend] pair per skill category.
const CAPS = [
  ['#3bff5b', '#0b0b09'],
  ['#fffbea', '#0b0b09'],
  ['#ffd84a', '#0b0b09'],
  ['#2b2b26', '#3bff5b'],
  ['#17863a', '#fffbea'],
];

const SHORT = {
  JavaScript: 'JS', TypeScript: 'TS', HTML5: 'HTML', CSS3: 'CSS', 'React.js': 'React',
  'Next.js': 'Next', 'Node.js': 'Node', 'Express.js': 'Expr', FastAPI: 'Fast', 'Tailwind CSS': 'TW',
  PostgreSQL: 'PSQL', MongoDB: 'Mngo', SQLite: 'SQLt', 'VS Code': 'Code', Postman: 'Post',
  'Chrome DevTools': 'Dev', Coolify: 'Cool', 'REST APIs': 'REST', WebSockets: 'WS', 'OAuth 2.0': 'Auth',
  Razorpay: 'Rzp', Cashfree: 'Cash', 'Google Maps API': 'Maps', Docker: 'Dckr', Python: 'Py', GitHub: 'Hub',
  Django: 'Djan', MySQL: 'MSQL',
};

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function legend(text, color) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `${text.length > 3 ? 62 : 80}px "Jersey 25", monospace`;
  g.fillText(text, 64, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function capGeometry() {
  const geo = new RoundedBoxGeometry(0.92, 0.92, 0.62, 4, 0.13);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = p.getZ(i) > 0 ? 0.84 : 1;
    p.setXY(i, p.getX(i) * k, p.getY(i) * k);
  }
  return geo;
}

export function createKeyboard({ canvas, skills, anchors, onHover, calm }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 8000);
  scene.add(new THREE.HemisphereLight('#ffffff', '#8a8460', 2));
  const sun = new THREE.DirectionalLight('#ffffff', 2);
  sun.position.set(-0.5, 0.8, 1);
  scene.add(sun);

  const board = new THREE.Group();
  const base = new THREE.Group();
  const rows = Math.ceil(skills.length / COLS);
  const slab = new THREE.Mesh(
    new RoundedBoxGeometry(COLS + 0.7, rows + 0.7, 0.5, 4, 0.22),
    new THREE.MeshStandardMaterial({ color: '#1c1c18', roughness: 0.7 })
  );
  const plate = new THREE.Mesh(
    new RoundedBoxGeometry(COLS + 0.78, rows + 0.78, 0.28, 4, 0.13),
    new THREE.MeshBasicMaterial({ color: '#3bff5b' })
  );
  plate.position.z = -0.36;
  base.add(slab, plate);
  board.add(base);
  scene.add(board);

  const capGeo = capGeometry();
  const topGeo = new THREE.PlaneGeometry(0.64, 0.64);
  const rand = seeded(77);
  const keys = skills.map((skill, i) => {
    const [cap, ink] = CAPS[skill.cat % CAPS.length];
    const mesh = new THREE.Mesh(capGeo, new THREE.MeshStandardMaterial({ color: cap, roughness: 0.45 }));
    const top = new THREE.Mesh(
      topGeo,
      new THREE.MeshBasicMaterial({ map: legend(SHORT[skill.name] ?? skill.name, ink), transparent: true })
    );
    top.position.z = 0.315;
    mesh.add(top);
    mesh.userData = {
      i,
      home: new THREE.Vector3((i % COLS) - (COLS - 1) / 2, (rows - 1) / 2 - Math.floor(i / COLS), 0.5),
      // scattered keys hug the left and right edges so they stay off the copy
      side: (i % 2 ? 1 : -1) * (0.49 + rand() * 0.06),
      drop: rand(),
      depth: -rand() * 260,
      spin: new THREE.Vector3(rand() * 5 - 2.5, rand() * 5 - 2.5, rand() * 5 - 2.5),
      press: 0,
      kick: 0,
    };
    board.add(mesh);
    return mesh;
  });

  let W = 0;
  let H = 0;
  let raf = 0;
  let hovered = -1;
  let lit = null; // { cat } or { name } highlighted from the skill list
  let drawn = false;
  let z = '';
  const mouse = { x: 0, y: 0, sx: 0, sy: 0, inside: false };
  const ndc = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  const v = new THREE.Vector3();

  const resize = () => {
    W = document.documentElement.clientWidth;
    H = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H, false);
    canvas.style.height = `${H}px`;
    camera.aspect = W / H;
    camera.position.z = H / 2 / Math.tan((FOV * Math.PI) / 360);
    camera.updateProjectionMatrix();
  };

  const spot = (el) => {
    const r = el.getBoundingClientRect();
    return {
      x: r.left + r.width / 2 - W / 2,
      y: H / 2 - (r.top + r.height / 2),
      s: Math.min(r.width, r.height * 1.15) / 8.4,
      r,
    };
  };

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const scroll = window.scrollY;
    const hero = spot(anchors.hero);
    const dock = spot(anchors.dock);
    const foot = spot(anchors.foot);
    const dockTop = anchors.dock.parentElement.getBoundingClientRect().top + scroll;
    const t = clamp01((scroll - H * 0.12) / Math.max(1, dockTop - H * 0.42));

    let x, y, s, burst;
    const inFooter = foot.r.top < H;
    if (inFooter) {
      ({ x, y, s } = foot);
      burst = 1 - smooth(0.25, 0.95, (H - foot.r.top) / Math.min(H, foot.r.height));
    } else {
      // reduced motion: no flight, just sit wherever the nearest anchor is
      const k = calm ? Number(dock.r.top < H) : smooth(0.1, 0.9, t);
      x = mix(hero.x, dock.x, k);
      y = mix(hero.y, dock.y, k);
      s = mix(hero.s, dock.s, k);
      burst = smooth(0, 0.35, t) * (1 - smooth(0.72, 1, t));
    }
    if (calm) burst = 0;

    // above the portrait in the hero, behind the copy everywhere else
    const nextZ = t < 0.04 ? '3' : '1';
    if (nextZ !== z) canvas.style.zIndex = z = nextZ;

    const reach = s * 5.5;
    if (burst < 0.02 && Math.abs(y) > H / 2 + reach) {
      if (drawn) renderer.clear();
      drawn = false;
      return;
    }
    drawn = true;

    mouse.sx += (mouse.x - mouse.sx) * 0.06;
    mouse.sy += (mouse.y - mouse.sy) * 0.06;
    const bob = calm ? 0 : Math.sin(now / 1100) * s * 0.06;
    board.position.set(x, y + bob, 0);
    board.scale.setScalar(s);
    board.rotation.set(-0.72 - mouse.sy * 0.1, mouse.sx * 0.14, -0.32 + mouse.sx * 0.05);
    board.updateMatrixWorld();

    const solid = 1 - smooth(0, 0.6, burst);
    base.visible = solid > 0.02;
    base.scale.setScalar(Math.max(solid, 0.001));

    for (const m of keys) {
      const d = m.userData;
      const skill = skills[d.i];
      const picked = lit && (lit.name ? lit.name === skill.name : lit.cat === skill.cat);
      const on = d.i === hovered || picked;
      d.kick *= 0.86;
      d.press += ((on ? 0.22 : 0) + d.kick - d.press) * 0.22;
      m.position.copy(d.home);
      m.position.z += picked ? d.press : -d.press; // list hover lifts, pointer presses
      m.material.emissive.set(on ? '#1fa83a' : '#000000');
      if (burst > 0) {
        const span = H * 1.6;
        const fall = ((d.drop * span + scroll * 0.18 * (0.5 + d.drop)) % span) - span / 2;
        v.set(d.side * W, fall, d.depth);
        board.worldToLocal(v);
        m.position.lerp(v, burst);
      }
      const turn = burst * (1 + scroll * 0.0006);
      m.rotation.set(d.spin.x * turn, d.spin.y * turn, d.spin.z * turn);
      m.scale.setScalar(mix(1, 0.6, burst));
    }

    let hit = -1;
    if (mouse.inside && burst < 0.05) {
      ndc.set(mouse.x, -mouse.y);
      ray.setFromCamera(ndc, camera);
      hit = ray.intersectObjects(keys, false)[0]?.object.userData.i ?? -1;
    }
    if (hit !== hovered) {
      hovered = hit;
      onHover(hit < 0 ? null : skills[hit]);
    }
    renderer.render(scene, camera);
  }

  const onMove = (e) => {
    mouse.inside = e.pointerType === 'mouse';
    mouse.x = (e.clientX / W) * 2 - 1;
    mouse.y = (e.clientY / H) * 2 - 1;
  };
  const onLeave = () => {
    mouse.inside = false;
  };
  // typing on the real keyboard taps a key on this one
  const onKey = (e) => {
    keys[(e.keyCode || 0) % keys.length].userData.kick = 0.5;
  };
  const onDown = () => {
    if (hovered >= 0) keys[hovered].userData.kick = 0.5;
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown);
  window.addEventListener('keydown', onKey);
  document.documentElement.addEventListener('pointerleave', onLeave);
  raf = requestAnimationFrame(frame);

  return {
    highlight(next) {
      lit = next;
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
    },
  };
}
