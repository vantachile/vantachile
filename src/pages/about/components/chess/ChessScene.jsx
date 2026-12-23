
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useEffect, useRef } from 'react';
import { useStore } from '@src/store';

const files = 'abcdefgh';
const initial = [
  'rnbqkbnr', 'pppppppp', '........', '........',
  '........', '........', 'PPPPPPPP', 'RNBQKBNR',
];
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => v * v * (3 - 2 * v);

function movesFor(board, from) {
  const piece = board[from.r][from.f];
  if (!piece || piece === '.') return [];
  const white = piece === piece.toUpperCase();
  const own = (p) => p !== '.' && (p === p.toUpperCase()) === white;
  const moves = [];
  const add = (f, r) => {
    if (f < 0 || f > 7 || r < 0 || r > 7 || own(board[r][f])) return false;
    moves.push({ f, r });
    return board[r][f] === '.';
  };
  const kind = piece.toLowerCase();
  if (kind === 'p') {
    const dir = white ? -1 : 1;
    if (board[from.r + dir]?.[from.f] === '.') {
      add(from.f, from.r + dir);
      const start = white ? 6 : 1;
      if (from.r === start && board[from.r + dir * 2]?.[from.f] === '.') add(from.f, from.r + dir * 2);
    }
    [-1, 1].forEach((df) => {
      const f = from.f + df; const r = from.r + dir;
      if (f >= 0 && f < 8 && r >= 0 && r < 8 && board[r][f] !== '.' && !own(board[r][f])) moves.push({ f, r });
    });
  } else if (kind === 'n') {
    [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(([df,dr]) => add(from.f + df, from.r + dr));
  } else {
    const dirs = kind === 'b' ? [[1,1],[1,-1],[-1,1],[-1,-1]]
      : kind === 'r' ? [[1,0],[-1,0],[0,1],[0,-1]]
        : kind === 'q' ? [[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]]
          : [[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    dirs.forEach(([df,dr]) => {
      const limit = kind === 'k' ? 1 : 7;
      for (let i = 1; i <= limit; i += 1) if (!add(from.f + df * i, from.r + dr * i)) break;
    });
  }
  return moves;
}

function isSquareAttacked(board, target, byWhite) {
  for (let r = 0; r < 8; r += 1) {
    for (let f = 0; f < 8; f += 1) {
      const piece = board[r][f];
      if (piece === '.' || (piece === piece.toUpperCase()) !== byWhite) continue;
      const kind = piece.toLowerCase();
      const df = target.f - f;
      const dr = target.r - r;
      if (kind === 'p') {
        const direction = byWhite ? -1 : 1;
        if (Math.abs(df) === 1 && dr === direction) return true;
      } else if (kind === 'n' && [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].some(([x, y]) => x === df && y === dr)) return true;
      else if (kind === 'k' && Math.max(Math.abs(df), Math.abs(dr)) === 1) return true;
      else if (kind === 'b' || kind === 'r' || kind === 'q') {
        const diagonal = Math.abs(df) === Math.abs(dr) && df !== 0;
        const straight = (df === 0) !== (dr === 0);
        if ((kind === 'b' && !diagonal) || (kind === 'r' && !straight) || (kind === 'q' && !diagonal && !straight)) continue;
        const steps = Math.max(Math.abs(df), Math.abs(dr));
        const stepF = Math.sign(df); const stepR = Math.sign(dr);
        let clear = true;
        for (let i = 1; i < steps; i += 1) if (board[r + stepR * i][f + stepF * i] !== '.') { clear = false; break; }
        if (clear) return true;
      }
    }
  }
  return false;
}

function legalMovesFor(board, from) {
  const piece = board[from.r][from.f];
  if (piece === '.') return [];
  const white = piece === piece.toUpperCase();
  return movesFor(board, from).filter((target) => {
    if (board[target.r][target.f].toLowerCase() === 'k') return false;
    const next = board.map((row) => row.slice());
    next[target.r][target.f] = next[from.r][from.f];
    next[from.r][from.f] = '.';
    let king = null;
    for (let r = 0; r < 8; r += 1) for (let f = 0; f < 8; f += 1) {
      if (next[r][f] === (white ? 'K' : 'k')) king = { f, r };
    }
    return !king || !isSquareAttacked(next, king, !white);
  });
}

export default function ChessScene({ onReveal }) {
  const ref = useRef(null);
  const isLoading = useStore((s) => s.isLoading);
  const revealRef = useRef(onReveal);
  revealRef.current = onReveal;

  useEffect(() => {
    if (isLoading || !ref.current) return undefined;
    const el = ref.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 9.1, 12.2);
    camera.lookAt(0, 0, 0);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    const light = new THREE.DirectionalLight('#fff1df', 3.3);
    light.position.set(-4, 8, 6);
    scene.add(light);
    scene.add(new THREE.AmbientLight('#ffffff', 0.8));
    const board = Array.from({ length: 8 }, (_, r) => initial[r].split(''));
    const boardGroup = new THREE.Group();
    scene.add(boardGroup);
    boardGroup.rotation.y = -0.18;
    const captureEffects = [];
    let dragStart = null;
    let dragged = false;
    let suppressClick = false;
    const playMoveSound = (capture) => {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        const audio = new AudioContextClass();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = capture ? 'triangle' : 'sine';
        oscillator.frequency.setValueAtTime(capture ? 230 : 520, audio.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(capture ? 90 : 310, audio.currentTime + 0.11);
        gain.gain.setValueAtTime(0.0001, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(capture ? 0.12 : 0.07, audio.currentTime + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.14);
        oscillator.connect(gain); gain.connect(audio.destination);
        oscillator.start(); oscillator.stop(audio.currentTime + 0.15);
        oscillator.onended = () => audio.close();
      } catch (error) { /* Audio is optional when the browser blocks it. */ }
    };
    const halves = [new THREE.Group(), new THREE.Group()];
    halves.forEach((h) => boardGroup.add(h));
    const squares = [];
    const squareMat = [new THREE.MeshStandardMaterial({ color: '#f5f2f8', roughness: 0.38 }), new THREE.MeshStandardMaterial({ color: '#a99abb', roughness: 0.34 })];
    for (let r = 0; r < 8; r += 1) for (let f = 0; f < 8; f += 1) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 0.16, 1), squareMat[(r + f) % 2]);
      mesh.position.set(f - 3.5, 0, r - 3.5);
      mesh.userData.square = { f, r };
      halves[r < 4 ? 0 : 1].add(mesh);
      squares.push(mesh);
    }
    const edge = new THREE.Mesh(new THREE.BoxGeometry(8.35, 0.2, 8.35), new THREE.MeshPhysicalMaterial({ color: '#e6deeb', roughness: 0.24, metalness: 0.12, clearcoat: 0.9 }));
    edge.position.y = -0.15;
    boardGroup.add(edge);

    const pieces = [];
    const pieceMaterial = (white) => new THREE.MeshPhysicalMaterial({ color: white ? '#ffffff' : '#594276', roughness: 0.2, metalness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 });
    const whiteMat = pieceMaterial(true); const blackMat = pieceMaterial(false);
    const makePiece = (type, white) => {
      const g = new THREE.Group();
      const mat = white ? whiteMat : blackMat;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.34, 0.12, 32), mat); base.position.y = 0.12; g.add(base);
      const stemH = type === 'p' ? 0.42 : type === 'n' ? 0.62 : 0.55;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(type === 'p' ? 0.13 : 0.19, 0.23, stemH, 28), mat); stem.position.y = 0.35 + stemH / 2; g.add(stem);
      const headGeo = type === 'p' ? new THREE.SphereGeometry(0.17, 28, 20)
        : type === 'r' ? new THREE.BoxGeometry(0.42, 0.22, 0.42)
          : type === 'b' ? new THREE.SphereGeometry(0.23, 28, 20)
            : type === 'q' ? new THREE.OctahedronGeometry(0.25, 1)
              : type === 'k' ? new THREE.CylinderGeometry(0.12, 0.2, 0.38, 6)
                : new THREE.ConeGeometry(0.24, 0.55, 5);
      const head = new THREE.Mesh(headGeo, mat); head.position.y = 0.35 + stemH + 0.13; g.add(head);
      if (type === 'k') {
        const cross = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.38, 0.09), mat); cross.position.y = 1.25; g.add(cross);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.08), mat); bar.position.y = 1.3; g.add(bar);
      }
      return g;
    };
    for (let r = 0; r < 8; r += 1) for (let f = 0; f < 8; f += 1) {
      const code = board[r][f];
      if (code === '.') continue;
      const group = makePiece(code.toLowerCase(), code === code.toUpperCase());
      group.position.set(f - 3.5, 0.05, r - 3.5);
      group.userData.square = { f, r };
      halves[r < 4 ? 0 : 1].add(group);
      pieces.push(group);
    }

    // Scroll-linked vapor is deterministic, so it reverses cleanly when scrolling upward.
    const scrollVapors = [];
    pieces.forEach((piece, pieceIndex) => {
      const vaporGroup = new THREE.Group();
      const puffMaterial = new THREE.MeshBasicMaterial({ color: '#c9bfd6', transparent: true, opacity: 0, depthWrite: false });
      const puffs = [];
      for (let puffIndex = 0; puffIndex < 7; puffIndex += 1) {
        const seed = pieceIndex * 17 + puffIndex * 11;
        const base = new THREE.Vector3(
          Math.sin(seed * 1.7) * 0.16,
          0.18 + (puffIndex % 3) * 0.12,
          Math.cos(seed * 1.3) * 0.16,
        );
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.075 + (puffIndex % 3) * 0.025, 9, 7), puffMaterial.clone());
        puff.position.copy(base);
        vaporGroup.add(puff);
        puffs.push({ mesh: puff, base });
      }
      piece.parent.add(vaporGroup);
      scrollVapors.push({ piece, group: vaporGroup, puffs });
    });

    const markerGroup = new THREE.Group(); boardGroup.add(markerGroup);
    const markerGeo = new THREE.CircleGeometry(0.16, 32);
    const markerMat = new THREE.MeshBasicMaterial({ color: '#b66bd1', transparent: true, opacity: 0.88, depthWrite: false });
    let selected = null;
    let legal = [];
    let whiteToMove = true;
    const clearMarkers = () => {
      markerGroup.clear();
      selected = null;
      legal = [];
    };
    const showMoves = (square) => {
      clearMarkers();
      const piece = board[square.r][square.f];
      if (piece === '.' || (piece === piece.toUpperCase()) !== whiteToMove) return;
      selected = square;
      legal = legalMovesFor(board, square);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 40), new THREE.MeshBasicMaterial({ color: '#b66bd1', side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(square.f - 3.5, 0.13, square.r - 3.5); markerGroup.add(ring);
      legal.forEach(({ f, r }) => {
        const dot = new THREE.Mesh(markerGeo, markerMat);
        dot.rotation.x = -Math.PI / 2; dot.position.set(f - 3.5, 0.14, r - 3.5);
        markerGroup.add(dot);
      });
    };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onClick = (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(squares, false)[0];
      if (!hit) return;
      const target = hit.object.userData.square;
      if (selected && legal.some((m) => m.f === target.f && m.r === target.r)) {
        const moving = pieces.find((p) => p.userData.square.f === selected.f && p.userData.square.r === selected.r);
        const captured = pieces.find((p) => p.userData.square.f === target.f && p.userData.square.r === target.r);
        if (captured) {
          const worldPosition = new THREE.Vector3();
          captured.getWorldPosition(worldPosition);
          const vapor = new THREE.Group();
          const vaporMaterial = new THREE.MeshBasicMaterial({ color: '#bca6cf', transparent: true, opacity: 0.62, depthWrite: false });
          for (let i = 0; i < 11; i += 1) {
            const puff = new THREE.Mesh(new THREE.SphereGeometry(0.09 + Math.random() * 0.09, 10, 8), vaporMaterial.clone());
            puff.position.set((Math.random() - 0.5) * 0.45, Math.random() * 0.5, (Math.random() - 0.5) * 0.45);
            puff.userData.velocity = new THREE.Vector3((Math.random() - 0.5) * 0.9, 0.65 + Math.random() * 0.7, (Math.random() - 0.5) * 0.9);
            vapor.add(puff);
          }
          vapor.position.copy(worldPosition);
          scene.add(vapor);
          captureEffects.push({ group: vapor, started: performance.now(), duration: 850 });
          halves[captured.userData.square.r < 4 ? 0 : 1].remove(captured);
          pieces.splice(pieces.indexOf(captured), 1);
        }
        playMoveSound(Boolean(captured));
        board[target.r][target.f] = board[selected.r][selected.f];
        board[selected.r][selected.f] = '.';
        if (board[target.r][target.f].toLowerCase() === 'p' && (target.r === 0 || target.r === 7)) {
          board[target.r][target.f] = whiteToMove ? 'Q' : 'q';
          const replacement = makePiece('q', whiteToMove);
          replacement.position.set(target.f - 3.5, 0.05, target.r - 3.5);
          replacement.userData.square = target;
          halves[target.r < 4 ? 0 : 1].add(replacement);
          moving.parent.remove(moving);
          pieces.splice(pieces.indexOf(moving), 1, replacement);
        }
        moving.userData.square = target;
        const destinationHalf = halves[target.r < 4 ? 0 : 1];
        if (moving.parent !== destinationHalf) {
          moving.parent.remove(moving);
          destinationHalf.add(moving);
        }
        moving.position.set(target.f - 3.5, 0.05, target.r - 3.5);
        whiteToMove = !whiteToMove;
        clearMarkers();
      } else showMoves(target);
    };
    const handleClick = (event) => {
      if (suppressClick) { suppressClick = false; return; }
      onClick(event);
    };
    renderer.domElement.addEventListener('click', handleClick);
    const onPointerDown = (event) => {
      dragStart = { x: event.clientX, y: event.clientY, rotation: boardGroup.rotation.y, tilt: boardGroup.rotation.x };
      dragged = false;
      renderer.domElement.setPointerCapture?.(event.pointerId);
    };
    const onPointerMove = (event) => {
      if (!dragStart) return;
      const dx = event.clientX - dragStart.x;
      const dy = event.clientY - dragStart.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) dragged = true;
      if (dragged) {
        boardGroup.rotation.y = dragStart.rotation + dx * 0.008;
        boardGroup.rotation.x = THREE.MathUtils.clamp(dragStart.tilt + dy * 0.004, -0.24, 0.34);
      }
    };
    const onPointerUp = () => { if (dragged) suppressClick = true; dragStart = null; };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    const resize = () => {
      const w = el.clientWidth || 1; const h = el.clientHeight || 1;
      renderer.setSize(w, h); camera.aspect = w / h;
      camera.position.z = w / h < 0.8 ? 16.8 : 11.6;
      camera.position.y = w / h < 0.8 ? 11.8 : 9.1;
      camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize); observer.observe(el); resize();
    let frame;
    let revealed = false;
    const introStarted = performance.now();
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const intro = ease(clamp((performance.now() - introStarted) / 1250));
      const rect = el.getBoundingClientRect(); const vh = window.innerHeight || 800;
      const progress = clamp((vh * 0.28 - rect.top) / (vh * 0.28 + el.clientHeight));
      const fold = ease(clamp((progress - 0.22) / 0.72));
      boardGroup.position.y = -fold * 1.8 - (1 - intro) * 0.55;
      const introScale = 0.84 + intro * 0.16;
      boardGroup.scale.set(introScale * (1 - fold * 0.22), introScale * (1 - fold * 0.3), introScale * (1 - fold * 0.22));
      halves[0].position.z = fold * -2.1;
      halves[1].position.z = fold * 2.1;
      halves[0].rotation.x = fold * 1.22;
      halves[1].rotation.x = -fold * 1.22;
      markerGroup.visible = fold < 0.2;
      const dissolve = ease(clamp((fold - 0.12) / 0.68));
      scrollVapors.forEach(({ piece, group, puffs }) => {
        if (!piece.parent) { group.visible = false; return; }
        if (group.parent !== piece.parent) {
          group.parent?.remove(group);
          piece.parent.add(group);
        }
        group.position.copy(piece.position);
        piece.visible = dissolve < 0.78;
        const pieceScale = Math.max(0.001, 1 - ease(clamp((dissolve - 0.08) / 0.68)));
        piece.scale.setScalar(pieceScale);
        group.visible = dissolve > 0.06 && dissolve < 0.98;
        puffs.forEach(({ mesh, base }, puffIndex) => {
          const spread = dissolve * (0.28 + puffIndex * 0.035);
          mesh.position.set(base.x + Math.sin(puffIndex * 2.2) * spread, base.y + dissolve * (0.7 + puffIndex * 0.06), base.z + Math.cos(puffIndex * 1.9) * spread);
          mesh.scale.setScalar(0.12 + dissolve * (0.8 + (puffIndex % 3) * 0.16));
          mesh.material.opacity = 0.58 * Math.sin(Math.PI * clamp(dissolve));
        });
      });
      captureEffects.forEach((effect, index) => {
        const t = clamp((performance.now() - effect.started) / effect.duration);
        effect.group.children.forEach((puff) => {
          puff.position.addScaledVector(puff.userData.velocity, 0.016);
          puff.scale.setScalar(1 + t * 1.2);
          puff.material.opacity = 0.62 * (1 - t);
        });
        if (t >= 1) {
          scene.remove(effect.group);
          effect.group.children.forEach((puff) => { puff.geometry.dispose(); puff.material.dispose(); });
          captureEffects.splice(index, 1);
        }
      });
      if (progress > 0.08 && !revealed) { revealed = true; revealRef.current?.(); }
      renderer.render(scene, camera);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      renderer.domElement.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      captureEffects.forEach(({ group }) => group.children.forEach((puff) => { puff.geometry.dispose(); puff.material.dispose(); }));
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material?.dispose();
      });
      squareMat.forEach((m) => m.dispose()); whiteMat.dispose(); blackMat.dispose(); markerMat.dispose();
      env.dispose(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [isLoading]);

  return <div ref={ref} style={{ width: '100%', height: '100%', minHeight: 520, cursor: 'grab', touchAction: 'pan-y' }} aria-label="Interactive 3D chessboard. Drag to rotate and select a piece to see available moves." />;
}
