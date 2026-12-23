import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const smooth = (value) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};

const circumcircleContains = (triangle, points, point) => {
  const a = points[triangle.a];
  const b = points[triangle.b];
  const c = points[triangle.c];
  const denominator = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (Math.abs(denominator) < 1e-10) return false;
  const aSquared = a.x * a.x + a.y * a.y;
  const bSquared = b.x * b.x + b.y * b.y;
  const cSquared = c.x * c.x + c.y * c.y;
  const centerX = (aSquared * (b.y - c.y) + bSquared * (c.y - a.y) + cSquared * (a.y - b.y)) / denominator;
  const centerY = (aSquared * (c.x - b.x) + bSquared * (a.x - c.x) + cSquared * (b.x - a.x)) / denominator;
  const radiusSquared = (centerX - a.x) ** 2 + (centerY - a.y) ** 2;
  const distanceSquared = (centerX - point.x) ** 2 + (centerY - point.y) ** 2;
  return distanceSquared <= radiusSquared + 1e-9;
};

const triangulateGlass = (points) => {
  const workingPoints = [...points, { x: -12, y: -8 }, { x: 13, y: -8 }, { x: 0.5, y: 16 }];
  const last = points.length;
  let triangles = [{ a: last, b: last + 1, c: last + 2 }];

  points.forEach((point, pointIndex) => {
    const badTriangles = triangles.filter((triangle) => circumcircleContains(triangle, workingPoints, point));
    const edgeCounts = new Map();
    badTriangles.forEach((triangle) => {
      [[triangle.a, triangle.b], [triangle.b, triangle.c], [triangle.c, triangle.a]].forEach((edge) => {
        const key = edge[0] < edge[1] ? `${edge[0]}:${edge[1]}` : `${edge[1]}:${edge[0]}`;
        const current = edgeCounts.get(key);
        if (current) current.count += 1;
        else edgeCounts.set(key, { edge, count: 1 });
      });
    });
    const badSet = new Set(badTriangles);
    triangles = triangles.filter((triangle) => !badSet.has(triangle));
    edgeCounts.forEach(({ edge, count }) => {
      if (count === 1) triangles.push({ a: edge[0], b: edge[1], c: pointIndex });
    });
  });

  return triangles.filter((triangle) => {
    if (triangle.a >= last || triangle.b >= last || triangle.c >= last) return false;
    const a = workingPoints[triangle.a];
    const b = workingPoints[triangle.b];
    const c = workingPoints[triangle.c];
    const centerX = (a.x + b.x + c.x) / 3;
    const centerY = (a.y + b.y + c.y) / 3;
    return centerX >= 0 && centerX <= 1 && centerY >= 0 && centerY <= 1;
  });
};

function GlassShatter({ onReady }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smallScreen = window.matchMedia('(max-width: 768px)').matches;
    if (reducedMotion || smallScreen) return undefined;

    let disposed = false;
    let isVisible = false;
    let frameId = 0;
    let progress = 0;
    let width = 1;
    let height = 1;
    const clock = new THREE.Clock();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(0, 0, 7.9);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onReady?.(null);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setClearColor(0xffffff, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xe6edf5, 1.65));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
    keyLight.position.set(-3.8, 4.5, 5.5);
    scene.add(keyLight);
    const coldLight = new THREE.DirectionalLight(0x9bbce8, 2.7);
    coldLight.position.set(4.5, -2.2, 3.2);
    scene.add(coldLight);
    const rimLight = new THREE.PointLight(0xc8dfff, 4.2, 18);
    rimLight.position.set(0.2, 0.4, 4.2);
    scene.add(rimLight);

    const glassGroup = new THREE.Group();
    scene.add(glassGroup);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xcbd9e8,
      vertexColors: true,
      metalness: 0.2,
      roughness: 0.035,
      transmission: 0.18,
      thickness: 1.15,
      ior: 1.52,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x8495aa,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const columns = 17;
    const rows = 11;
    const nodes = [];
    for (let x = 0; x <= columns; x += 1) {
      nodes.push({ x: x / columns, y: 0 });
      nodes.push({ x: x / columns, y: 1 });
    }
    for (let y = 1; y < rows; y += 1) {
      nodes.push({ x: 0, y: y / rows });
      nodes.push({ x: 1, y: y / rows });
    }
    for (let i = 0; i < 142; i += 1) {
      const clustered = Math.random() > 0.57;
      nodes.push({
        x: clustered ? 0.505 + (Math.random() - 0.5) * 0.58 : 0.035 + Math.random() * 0.93,
        y: clustered ? 0.485 + (Math.random() - 0.5) * 0.62 : 0.035 + Math.random() * 0.93,
      });
    }
    const triangles = triangulateGlass(nodes);

    const fragments = [];
    const addTriangle = (a, b, c, index) => {
      const cx = (a.x + b.x + c.x) / 3;
      const cy = (a.y + b.y + c.y) / 3;
      const vertices = [a, b, c];
      const positions = [];
      const colors = [];
      const tint = 0.9 + Math.random() * 0.18;
      vertices.forEach((point, vertexIndex) => {
        positions.push(point.x - cx, -(point.y - cy), (vertexIndex - 1) * 0.002);
        const shade = tint * (vertexIndex === 1 ? 1 : 0.92);
        colors.push(shade, Math.min(1, shade * 1.025), Math.min(1, shade * 1.08));
      });
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.computeVertexNormals();

      const mesh = new THREE.Mesh(geometry, glassMaterial);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial);
      mesh.add(edges);
      glassGroup.add(mesh);

      const dx = cx - 0.505;
      const dy = cy - 0.485;
      const length = Math.max(0.08, Math.hypot(dx, dy));
      const force = 0.42 + Math.random() * 1.05;
      fragments.push({
        mesh,
        cx,
        cy,
        vx: (dx / length) * force + (Math.random() - 0.5) * 0.55,
        vy: (dy / length) * force + (Math.random() - 0.5) * 0.5,
        vz: 0.35 + Math.random() * 1.75,
        rx: (Math.random() - 0.5) * 2.1,
        ry: (Math.random() - 0.5) * 2.4,
        rz: (Math.random() - 0.5) * 2.6,
        phase: Math.random() * Math.PI * 2,
        index,
      });
    };

    triangles.forEach((triangle, index) => {
      addTriangle(nodes[triangle.a], nodes[triangle.b], nodes[triangle.c], index);
    });

    // A dense cloud of glass dust catches the light as the main shards leave the pane.
    const dustCount = 680;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustVelocities = [];
    const dustGeometry = new THREE.BufferGeometry();
    for (let i = 0; i < dustCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.25 + Math.pow(Math.random(), 1.7) * 2.5;
      dustPositions[i * 3] = 0.505 + (Math.random() - 0.5) * 0.012;
      dustPositions[i * 3 + 1] = 0.485 + (Math.random() - 0.5) * 0.012;
      dustPositions[i * 3 + 2] = 0.03 + Math.random() * 0.12;
      dustVelocities.push({
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
        z: (Math.random() - 0.35) * 2.1,
        twinkle: Math.random() * Math.PI * 2,
      });
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0x9bb8d8,
      size: 2.1,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    dust.scale.set(1, 1, 1);
    scene.add(dust);

    // Fine radial fracture lines remain visible on the pane before it bursts apart.
    const crackPoints = [];
    const impactX = 0.505;
    const impactY = 0.485;
    for (let ray = 0; ray < 27; ray += 1) {
      const angle = (ray / 27) * Math.PI * 2 + (Math.random() - 0.5) * 0.17;
      const length = 0.14 + Math.random() * 0.46;
      const bends = 3 + Math.floor(Math.random() * 4);
      let previous = { x: impactX, y: impactY };
      for (let part = 1; part <= bends; part += 1) {
        const distance = (length * part) / bends;
        const jitter = (Math.random() - 0.5) * 0.045;
        const next = {
          x: impactX + Math.cos(angle + jitter) * distance,
          y: impactY + Math.sin(angle + jitter) * distance,
        };
        crackPoints.push(previous.x, -previous.y, 0.045, next.x, -next.y, 0.045);
        previous = next;
      }
    }
    const crackGeometry = new THREE.BufferGeometry();
    crackGeometry.setAttribute('position', new THREE.Float32BufferAttribute(crackPoints, 3));
    const crackMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cracks = new THREE.LineSegments(crackGeometry, crackMaterial);
    scene.add(cracks);

    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const updateProgress = (nextProgress) => {
      progress = clamp01(nextProgress);
    };
    onReady?.({ setProgress: updateProgress });

    const render = () => {
      if (disposed || !isVisible) return;
      const time = clock.getElapsedTime();
      const burst = smooth((progress - 0.035) / 0.31);
      const settle = smooth((progress - 0.64) / 0.27);
      const shardVisibility = 1 - settle;
      const viewportHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const viewportWidth = viewportHeight * camera.aspect;

      fragments.forEach((fragment) => {
        const { mesh } = fragment;
        mesh.position.set(
          (fragment.cx - 0.5) * viewportWidth + fragment.vx * burst * viewportWidth * 0.42,
          (0.5 - fragment.cy) * viewportHeight + fragment.vy * burst * viewportHeight * 0.42,
          -0.04 + fragment.vz * burst + Math.sin(time * 1.5 + fragment.phase) * 0.018 * (1 - burst),
        );
        mesh.scale.set(viewportWidth, viewportHeight, 1);
        mesh.rotation.set(
          fragment.rx * burst + Math.sin(time + fragment.phase) * 0.012 * (1 - burst),
          fragment.ry * burst,
          fragment.rz * burst,
        );
        mesh.visible = shardVisibility > 0.015;
      });
      glassMaterial.opacity = 0.34 * (1 - settle) * (1 - burst * 0.23);
      edgeMaterial.opacity = (0.9 * (1 - settle)) + 0.08;
      crackMaterial.opacity = 0.48 * (1 - burst) * (1 - settle);

      const positions = dustGeometry.attributes.position.array;
      for (let i = 0; i < dustCount; i += 1) {
        const velocity = dustVelocities[i];
        const travel = burst * (0.22 + progress * 0.42);
        positions[i * 3] = 0.505 + velocity.x * travel * 0.24;
        positions[i * 3 + 1] = -(0.485 + velocity.y * travel * 0.24);
        positions[i * 3 + 2] = 0.08 + velocity.z * travel * 0.46;
      }
      dustGeometry.attributes.position.needsUpdate = true;
      dust.scale.set(viewportWidth, viewportHeight, 1);
      cracks.scale.set(viewportWidth, viewportHeight, 1);
      dustMaterial.opacity = 0.72 * burst * (1 - settle) * (0.82 + Math.sin(time * 7) * 0.08);
      rimLight.position.x = Math.sin(time * 0.4) * 1.8;
      rimLight.position.y = Math.cos(time * 0.55) * 1.1;
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(render);
    };
    const visibilityObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting || false;
      if (isVisible && !frameId) {
        render();
      } else if (!isVisible) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });
    visibilityObserver.observe(host);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      onReady?.(null);
      fragments.forEach(({ mesh }) => {
        mesh.geometry.dispose();
        mesh.children.forEach((child) => child.geometry?.dispose());
      });
      dustGeometry.dispose();
      dustMaterial.dispose();
      crackGeometry.dispose();
      crackMaterial.dispose();
      glassMaterial.dispose();
      edgeMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={hostRef} className="glass-shatter-canvas" />;
}

export default GlassShatter;
