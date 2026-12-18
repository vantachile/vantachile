import * as THREE from 'three';
import { useEffect, useRef } from 'react';
import { useStore } from '@src/store';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

const clamp = (v) => Math.max(0, Math.min(1, v));
const smooth = (v) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;
const PAGE_BACKGROUND = '#f0f4f1';

function makeStarField(count = 2200) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < count; i += 1) {
    const radius = 3 + Math.pow(Math.random(), .72) * 32;
    const arm = i % 3;
    const angle = arm * (Math.PI * 2 / 3) + radius * .19 + (Math.random() - .5) * .8;
    positions[i * 3] = Math.cos(angle) * radius + (Math.random() - .5) * 1.8;
    positions[i * 3 + 1] = Math.sin(angle) * radius + (Math.random() - .5) * 1.8;
    positions[i * 3 + 2] = -Math.random() * 78;
    color.setHSL(.52 + Math.random() * .28, .3 + Math.random() * .35, .38 + Math.random() * .28);
    colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({ size: .045, vertexColors: true, transparent: true, opacity: .82, sizeAttenuation: true, depthWrite: false });
  return new THREE.Points(geometry, material);
}

export default function ScrollChristmasTreeScene() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const isLoading = useStore((state) => state.isLoading);

  useEffect(() => {
    const host = hostRef.current;
    const canvasHost = canvasRef.current;
    if (isLoading || !host || !canvasHost) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (error) {
      host.classList.add('reality-world--fallback');
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    canvasHost.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(PAGE_BACKGROUND);
    scene.fog = new THREE.FogExp2(PAGE_BACKGROUND, .003);
    const camera = new THREE.PerspectiveCamera(58, 1, .1, 150);
    camera.position.set(0, 0, 10);
    scene.add(new THREE.HemisphereLight('#ffffff', '#aab6c9', 1.35));
    const key = new THREE.DirectionalLight('#ffffff', 2.1); key.position.set(5, 8, 7); scene.add(key);
    const fill = new THREE.PointLight('#a8c9ff', 85, 85); fill.position.set(-6, 2, -25); scene.add(fill);
    const rim = new THREE.PointLight('#d5baff', 75, 80); rim.position.set(5, -3, -58); scene.add(rim);
    const stars = makeStarField(1200); scene.add(stars);

    // Glass fragments converge into five chapter-shaped constellations.
    const shardGeometry = new THREE.OctahedronGeometry(.18, 0);
    const shardMaterials = [
      new THREE.MeshPhysicalMaterial({ color: '#a9c9ee', metalness: .72, roughness: .16, clearcoat: 1, clearcoatRoughness: .08, transmission: .08, thickness: .7, transparent: true, opacity: .94 }),
      new THREE.MeshPhysicalMaterial({ color: '#c4b5ee', metalness: .68, roughness: .18, clearcoat: 1, clearcoatRoughness: .08, transmission: .08, thickness: .8, transparent: true, opacity: .94 }),
      new THREE.MeshPhysicalMaterial({ color: '#e8c5d7', metalness: .62, roughness: .2, clearcoat: 1, clearcoatRoughness: .1, transmission: .06, thickness: .6, transparent: true, opacity: .94 }),
    ];
    const shardCount = 34;
    const clusters = [];
    const dummy = new THREE.Object3D();
    for (let chapter = 0; chapter < 5; chapter += 1) {
      const mesh = new THREE.InstancedMesh(shardGeometry, shardMaterials[chapter % 3], shardCount);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      scene.add(mesh);
      const pieces = Array.from({ length: shardCount }, (_, i) => {
        const angle = (i / shardCount) * Math.PI * 2;
        const radius = 2.2 + Math.random() * 3.2;
        return {
          scatter: new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, (Math.random() - .5) * 5),
          orbit: new THREE.Vector3(Math.cos(angle) * (.35 + Math.random() * .6), Math.sin(angle) * (.35 + Math.random() * .6), (Math.random() - .5) * .8),
          scale: .35 + Math.random() * 1.1, spin: Math.random() * Math.PI * 2,
        };
      });
      clusters.push({ mesh, pieces, chapter });
    }

    const resize = () => {
      const w = Math.max(1, canvasHost.clientWidth || window.innerWidth);
      const h = Math.max(1, canvasHost.clientHeight || window.innerHeight);
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.fov = w < 700 ? 66 : 58; camera.updateProjectionMatrix();
    };
    let observer;
    if (typeof ResizeObserver !== 'undefined') { observer = new ResizeObserver(resize); observer.observe(canvasHost); }
    window.addEventListener('resize', resize, { passive: true }); resize();
    let px = 0, py = 0, tx = 0, ty = 0, raf = 0, displayedProgress = 0;
    let scrollProgress = 0;
    const scroller = document.querySelector('main');
    const pinnedScene = host.querySelector('.reality-world__sticky');
    const snapTrigger = ScrollTrigger.create({
      trigger: host,
      scroller,
      start: 'top top',
      end: 'bottom bottom',
      pin: pinnedScene,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => { scrollProgress = self.progress; },
      snap: {
        snapTo: [0, .2, .4, .6, .8, 1],
        duration: { min: .75, max: 1.2 },
        delay: .18,
        ease: 'power2.inOut',
        directional: true,
      },
    });
    // Lenis uses <main> as its scroller; refresh after pin measurements settle.
    ScrollTrigger.refresh();
    const onPointer = (event) => {
      const rect = host.getBoundingClientRect();
      tx = ((event.clientX - rect.left) / Math.max(1, rect.width) - .5) * 2;
      ty = ((event.clientY - rect.top) / Math.max(1, rect.height) - .5) * 2;
    };
    host.addEventListener('pointermove', onPointer, { passive: true });
    const labels = [...host.querySelectorAll('[data-scene-copy]')];
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const delta = Math.min(clock.getDelta(), .05);
      const targetProgress = clamp(scrollProgress);
      // Frame-rate independent easing prevents the camera from lagging far behind the wheel.
      displayedProgress = mix(displayedProgress, targetProgress, 1 - Math.exp(-delta * 7));
      const progress = displayedProgress;
      const time = clock.elapsedTime * .16;
      px = mix(px, tx, .025); py = mix(py, ty, .025);
      camera.position.z = 10 - progress * 66;
      camera.position.x = Math.sin(progress * Math.PI * 3 + time) * .42 + px * .5;
      camera.position.y = Math.cos(progress * Math.PI * 2.4 + time * .7) * .34 - py * .35;
      camera.rotation.z = Math.sin(progress * Math.PI * 2) * .025 + px * .012;
      camera.rotation.x = py * .014;
      camera.rotation.y = Math.sin(progress * Math.PI * 2.5) * .035 - px * .018;
      camera.lookAt(Math.sin(progress * 12 + time) * .35, Math.cos(progress * 9 + time) * .25, camera.position.z - 13);
      // Keep the star field on the GPU; rotating the whole cloud is much cheaper
      // than rewriting thousands of vertex positions on every frame.
      stars.rotation.z = time * .012;
      stars.position.x = Math.sin(time * .25) * .16;
      clusters.forEach(({ mesh, pieces, chapter }) => {
        const center = chapter / 4;
        const assemble = smooth(1 - Math.abs(progress - center) / .19);
        mesh.position.set(Math.sin(time + chapter) * .5, Math.cos(time * .8 + chapter) * .35, 7 - center * 66);
        pieces.forEach((piece, i) => {
          const wobble = Math.sin(time * .9 + i * .7 + chapter) * .045;
          dummy.position.set(
            mix(piece.scatter.x, piece.orbit.x, assemble) + wobble,
            mix(piece.scatter.y, piece.orbit.y, assemble) + Math.cos(time + i) * .1,
            mix(piece.scatter.z, piece.orbit.z, assemble),
          );
          dummy.rotation.set(time * .22 + piece.spin, time * .16 + i, piece.spin + time * .12);
          const scale = piece.scale * (.28 + assemble * .85);
          dummy.scale.set(scale, scale * .72, scale * .45); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
      });
      labels.forEach((label) => {
        const start = Number(label.dataset.start), end = Number(label.dataset.end);
        const fade = Math.min(smooth((progress - start) / .055), 1 - smooth((progress - end + .09) / .09));
        label.style.opacity = String(Math.max(0, fade));
        const enter = smooth((progress - start) / .22), leave = smooth((progress - end + .14) / .14);
        const y = (1 - enter) * 30 - leave * 24;
        label.style.transform = `translate3d(-50%, ${y}px, 0) scale(${.97 + enter * .03})`;
        label.style.filter = `blur(${(1 - fade) * 5}px)`;
      });
      scene.background.set(PAGE_BACKGROUND); scene.fog.color.set(PAGE_BACKGROUND); renderer.render(scene, camera);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf); snapTrigger.kill(); if (observer) observer.disconnect();
      window.removeEventListener('resize', resize); host.removeEventListener('pointermove', onPointer);
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach((material) => material.dispose());
      });
      renderer.dispose(); renderer.domElement.remove(); host.classList.remove('reality-world--fallback');
    };
  }, [isLoading]);

  return (
    <section ref={hostRef} className="reality-world" aria-label="Reality is a playground interactive experience">
      <div className="reality-world__sticky">
        <div ref={canvasRef} className="reality-world__canvas" />
        <div className="reality-world__grain" />
        <div className="reality-world__topline"><span>VANTACHILE®</span><span>AN INTERACTIVE EXPERIENCE</span></div>
        <div className="reality-world__copy reality-world__copy--one" data-scene-copy data-start="0.015" data-end="0.22">
          <span className="reality-world__eyebrow">01 / ENTER THE UNKNOWN</span>
          <h2>REALITY IS<br/><em>A PLAYGROUND.</em></h2>
          <p>Curiosity is the only limit.</p>
        </div>
        <div className="reality-world__copy reality-world__copy--two" data-scene-copy data-start="0.19" data-end="0.43">
          <span className="reality-world__eyebrow">02 / THE WAY I THINK</span>
          <h2>IDEAS DON'T<br/><em>STAY IN LINE.</em></h2>
          <p>I question the obvious, explore the unexpected and turn complexity into clarity.</p>
        </div>
        <div className="reality-world__copy reality-world__copy--three" data-scene-copy data-start="0.40" data-end="0.65">
          <span className="reality-world__eyebrow">03 / THE WAY I BUILD</span>
          <h2>DESIGN THE FEELING.<br/><em>ENGINEER THE MAGIC.</em></h2>
          <p>From expressive interfaces to the systems beneath them, every layer belongs to the same experience.</p>
        </div>
        <div className="reality-world__copy reality-world__copy--four" data-scene-copy data-start="0.62" data-end="0.84">
          <span className="reality-world__eyebrow">04 / EXPERIENCE IN MOTION</span>
          <h2>THINK DEEP.<br/><em>BUILD FEARLESSLY.</em></h2>
          <p>Frontend. Backend. Product thinking. A decade of turning ambitious ideas into useful, memorable digital products.</p>
        </div>
        <div className="reality-world__copy reality-world__copy--five" data-scene-copy data-start="0.82" data-end="0.995">
          <span className="reality-world__eyebrow">05 / WHAT COMES NEXT</span>
          <h2>MAKE<br/><em>IT MATTER.</em></h2>
          <p>The next dimension starts below.</p>
        </div>
        <div className="reality-world__progress"><span>SCROLL TO DESCEND</span><span>01 — 05</span></div>
      </div>
    </section>
  );
}
