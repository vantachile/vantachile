
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useEffect, useRef } from 'react';
import { useStore } from '@src/store';

const clamp = (v) => Math.max(0, Math.min(1, v));
const smooth = (v) => v * v * (3 - 2 * v);

function makeCardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 1200, 720);
  ctx.fillStyle = '#17151a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 104px Arial, sans-serif';
  ctx.fillText('I am CEO bitch', 600, 300);
  ctx.fillStyle = '#8f7890';
  ctx.font = 'italic 58px Georgia, serif';
  ctx.fillText('vantachile', 600, 410);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export default function ScrollLetterScene() {
  const ref = useRef(null);
  const isLoading = useStore((s) => s.isLoading);

  useEffect(() => {
    if (isLoading || !ref.current) return undefined;
    const el = ref.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
    camera.position.set(0, 0.15, 9.6);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    const key = new THREE.DirectionalLight('#fff4df', 3.2);
    key.position.set(-3, 5, 7);
    scene.add(key);
    const fill = new THREE.PointLight('#d9a5ff', 35, 20);
    fill.position.set(4, 1, 4);
    scene.add(fill);
    scene.add(new THREE.AmbientLight('#ffffff', 0.65));

    const envelope = new THREE.Group();
    scene.add(envelope);
    const paper = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.2, metalness: 0.04, clearcoat: 1, clearcoatRoughness: 0.08 });
    const inner = new THREE.MeshPhysicalMaterial({ color: '#eee7f2', roughness: 0.26, clearcoat: 0.9 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.35, 0.12), paper);
    envelope.add(base);
    const flapShape = new THREE.Shape();
    flapShape.moveTo(-1.9, 0);
    flapShape.lineTo(1.9, 0);
    flapShape.lineTo(0, -1.25);
    flapShape.closePath();
    const flap = new THREE.Mesh(new THREE.ShapeGeometry(flapShape), inner);
    flap.position.set(0, 1.18, 0.14);
    flap.rotation.x = -Math.PI / 2;
    flap.rotation.x = 0;
    envelope.add(flap);
    const frontShape = new THREE.Shape();
    frontShape.moveTo(-1.9, -1.17);
    frontShape.lineTo(0, 0.2);
    frontShape.lineTo(1.9, -1.17);
    frontShape.lineTo(1.9, -1.18);
    frontShape.lineTo(-1.9, -1.18);
    const front = new THREE.Mesh(new THREE.ShapeGeometry(frontShape), new THREE.MeshPhysicalMaterial({ color: '#faf9fc', roughness: 0.3, side: THREE.DoubleSide, clearcoat: 0.6 }));
    front.position.z = 0.19;
    envelope.add(front);

    const cardGroup = new THREE.Group();
    envelope.add(cardGroup);
    const cardTexture = makeCardTexture();
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(3.25, 1.95, 0.035),
      new THREE.MeshPhysicalMaterial({ map: cardTexture, roughness: 0.42, clearcoat: 0.25 }),
    );
    cardGroup.add(card);
    cardGroup.position.z = 0.12;
    const seal = new THREE.Mesh(new THREE.SphereGeometry(0.22, 40, 32), new THREE.MeshPhysicalMaterial({ color: '#b76cc7', roughness: 0.22, clearcoat: 1 }));
    seal.position.set(0, 0.1, 0.3);
    envelope.add(seal);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.8 ? 13.2 : 10.2;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    let frame;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = clamp((vh * 0.88 - rect.top) / (vh * 1.05));
      const arrival = smooth(clamp(progress / 0.34));
      const opening = smooth(clamp((progress - 0.34) / 0.32));
      const reveal = smooth(clamp((progress - 0.62) / 0.34));
      envelope.visible = progress > 0.015;
      envelope.position.set(-0.45 - 1.8 * (1 - arrival), -0.18 + 0.12 * arrival, 0);
      envelope.rotation.set(0.12 * (1 - arrival), -0.28 * (1 - arrival), 0.06 * (1 - arrival));
      envelope.scale.setScalar(0.82 + 0.18 * arrival);
      flap.rotation.x = -opening * 2.75;
      flap.position.y = 1.18 + opening * 0.1;
      seal.scale.setScalar(1 - opening);
      cardGroup.position.y = -0.05 + reveal * 1.7;
      cardGroup.position.z = 0.12 + reveal * 0.8;
      cardGroup.rotation.x = -0.12 * reveal;
      cardGroup.scale.setScalar(0.88 + reveal * 0.12);
      front.visible = true;
      renderer.render(scene, camera);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material?.dispose();
      });
      cardTexture.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [isLoading]);

  return <div ref={ref} style={{ width: '100%', height: '100%', minHeight: 280 }} aria-label="3D envelope revealing a business card" role="img" />;
}
