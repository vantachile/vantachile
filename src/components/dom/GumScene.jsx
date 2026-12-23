import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useEffect, useRef } from 'react';
import { useStore } from '@src/store';

const clamp = (v) => Math.min(1, Math.max(0, v));
const out = (v) => 1 - (1 - v) ** 3;
const elastic = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : 2 ** (-9 * v) * Math.sin((v * 10 - 0.75) * 2.09) + 1);

// a lumpy ball that morphs into a splat
function gumGeometry() {
  const geo = new THREE.SphereGeometry(1, 160, 120);
  const splat = geo.clone();
  const a = geo.attributes.position;
  const b = splat.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i);
    const n = Math.sin(7 * v.x + 3 * v.y) * Math.sin(6 * v.y + 2 * v.z) * Math.sin(5 * v.z + 4 * v.x);
    const t = Math.atan2(v.y, v.x);
    const edge = 1 + (0.2 * Math.sin(5 * t) + 0.12 * Math.sin(9 * t + 2) + 0.06 * Math.sin(13 * t)) * Math.hypot(v.x, v.y) ** 3;
    a.setXYZ(i, v.x * (1 + 0.14 * n), v.y * (1 + 0.14 * n), v.z * (1 + 0.14 * n));
    b.setXYZ(i, v.x * 1.55 * edge, v.y * 1.55 * edge, v.z * (0.28 + 0.16 * n));
  }
  geo.computeVertexNormals();
  splat.computeVertexNormals();
  geo.morphAttributes.position = [b];
  geo.morphAttributes.normal = [splat.attributes.normal];
  return geo;
}

function drawCard(ctx, q) {
  ctx.fillStyle = '#fffdf8';
  ctx.fillRect(0, 0, 1024, 600);
  ctx.textBaseline = 'middle';
  const line = (text, font, y, delay) => {
    ctx.font = font;
    let x = 512 - ctx.measureText(text).width / 2;
    [...text].forEach((ch, i) => {
      const k = out(clamp(q * 2 - delay - i * 0.05));
      const w = ctx.measureText(ch).width;
      ctx.save();
      ctx.globalAlpha = k;
      ctx.translate(x + w / 2 + Math.sin(i * 12.9) * 420 * (1 - k), y + Math.cos(i * 7.7) * 320 * (1 - k));
      ctx.rotate(Math.sin(i * 3.1) * 3 * (1 - k));
      ctx.fillStyle = '#1d1d1f';
      ctx.fillText(ch, -w / 2, 0);
      ctx.restore();
      x += w;
    });
  };
  line('I am CEO bitch', 'bold 104px Helvetica, Arial, sans-serif', 250, 0);
  line('vantachile', 'italic 60px Georgia, serif', 420, 0.5);
}

export default function GumScene({ variant, onReveal }) {
  const ref = useRef();
  const isLoading = useStore((s) => s.isLoading);

  useEffect(() => {
    if (isLoading) return undefined; // wait for the loader and page transition
    const el = ref.current;
    const envelopeMode = variant === 'envelope';
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.7;
    const sun = new THREE.DirectionalLight('#ffffff', 1.6);
    sun.position.set(-3, 4, 5);
    scene.add(sun);
    const world = new THREE.Group();
    scene.add(world);

    const pink = new THREE.MeshPhysicalMaterial({ color: '#ee5f98', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 });
    const gum = new THREE.Mesh(gumGeometry(), pink);
    world.add(gum);
    const mesh = (geo, color, parent, x = 0, y = 0, z = 0) => {
      const m = new THREE.Mesh(geo, typeof color === 'string' ? new THREE.MeshStandardMaterial({ color, roughness: 0.75, side: THREE.DoubleSide }) : color);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };
    const shape = (pts) => new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))));

    const prop = new THREE.Group();
    world.add(prop);
    let flap;
    let card;
    let ctx;
    let texture;
    if (envelopeMode) {
      mesh(new THREE.BoxGeometry(2.8, 1.8, 0.05), '#b89f6d', prop, 0, 0, -0.04);
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 600;
      ctx = canvas.getContext('2d');
      texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      card = mesh(new THREE.PlaneGeometry(2.55, 1.5), new THREE.MeshBasicMaterial({ map: texture }), prop, 0, -0.05, 0.04);
      mesh(shape([[-1.4, 0.9], [0, -0.2], [1.4, 0.9], [1.4, -0.9], [-1.4, -0.9]]), '#ead7ab', prop, 0, 0, 0.09);
      flap = mesh(shape([[-1.4, 0], [1.4, 0], [0, -1.15]]), '#dbc18c', prop, 0, 0.9, 0.12);
    } else {
      const limb = (pts) => {
        const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
        mesh(new THREE.TubeGeometry(curve, 30, 0.15, 16), pink, prop);
        mesh(new THREE.SphereGeometry(0.19, 24, 16), pink, prop, ...pts[pts.length - 1]);
      };
      mesh(new THREE.CapsuleGeometry(0.42, 0.7, 12, 32), pink, prop, 0, -0.1, 0);
      mesh(new THREE.SphereGeometry(0.72, 48, 32), pink, prop, 0, 1.15, 0);
      limb([[-0.3, 0.2, 0], [-0.85, -0.1, 0.2], [-1.05, -0.55, 0.3]]);
      limb([[0.3, 0.2, 0], [0.95, 0.35, 0.2], [1.15, 1, 0.3]]);
      limb([[-0.22, -0.6, 0], [-0.35, -1.2, 0.05], [-0.45, -1.75, 0.2]]);
      limb([[0.22, -0.6, 0], [0.35, -1.2, 0.05], [0.45, -1.75, 0.2]]);
      [-0.25, 0.25].forEach((x) => {
        mesh(new THREE.SphereGeometry(0.11, 24, 16), '#22181c', prop, x, 1.3, 0.67);
        mesh(new THREE.SphereGeometry(0.035, 12, 8), '#ffffff', prop, x + 0.03, 1.34, 0.77);
      });
      mesh(new THREE.TorusGeometry(0.27, 0.045, 12, 40, Math.PI), '#22181c', prop, 0, 1.03, 0.69).rotation.z = Math.PI;
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = Math.max(9, 8 / camera.aspect);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let start;
    let drawn = -1;
    let revealed = false;
    let frame;
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      if (start === undefined) {
        if (r.top > vh * 0.8) return;
        start = now;
      }
      const t = reduce ? 100 : (now - start) / 1000;
      const fly = clamp(t / 0.9) ** 2;
      const spread = envelopeMode ? elastic(clamp((t - 0.9) / 1.1)) : out(clamp((t - 0.9) / 1.8));
      gum.morphTargetInfluences[0] = spread;
      gum.position.set(-7 * (1 - fly), 4 * (1 - fly), 3 * (1 - fly));
      world.rotation.y = reduce ? 0 : Math.sin(now / 1400) * 0.16;

      if (envelopeMode) {
        gum.rotation.set((1 - fly) * 5, (1 - fly) * 4, 0);
        const land = out(clamp((t - 1.9) / 0.9)); // one second after the gum hits
        const p = reduce ? 1 : clamp((vh * 0.25 - r.top) / (vh * 0.3));
        const open = clamp(p / 0.4) * clamp(land * 5 - 4);
        const slide = clamp((p - 0.35) / 0.65) * clamp(land * 5 - 4);
        prop.visible = t > 1.9;
        prop.position.set(6 * (1 - land), 5 * (1 - land) - 0.9 * slide, 0.7 + 3 * (1 - land));
        prop.rotation.set(-0.15 * land, (1 - land) * 6, -0.08 + (1 - land) * 2);
        flap.rotation.x = -Math.PI * open;
        flap.position.z = 0.12 - 0.11 * open;
        card.position.set(0, -0.05 + 1.8 * slide, 0.04 + 0.2 * slide ** 3);
        if (Math.abs(slide - drawn) > 0.002) {
          drawn = slide;
          drawCard(ctx, slide);
          texture.needsUpdate = true;
        }
      } else {
        // the ball hits the floor, melts into a puddle and the guy rises out of it
        gum.rotation.set(-1.3 * fly + (1 - fly) * 5, (1 - fly) * 3, 0);
        gum.position.y += -1.75 * fly;
        gum.scale.setScalar(1.3);
        const rise = clamp((t - 2) / 1.4);
        const grow = elastic(rise);
        prop.visible = t > 2;
        prop.scale.set(grow, grow, grow);
        prop.position.set(0, -1.75 + 1.95 * grow, 0.3);
        if (rise === 1 && !revealed) {
          revealed = true;
          onReveal?.();
        }
      }
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      texture?.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [isLoading, variant]);

  return <div ref={ref} style={{ width: '100%', height: '100%' }} role="img" aria-label={variant === 'envelope' ? 'I am CEO bitch, vantachile' : 'smiling chewing gum character'} />;
}
