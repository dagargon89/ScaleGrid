import * as THREE from "three";

// Rejilla 3D del hero: barras que crecen hacia la derecha, ondulan y se
// levantan bajo el cursor. Devuelve una función que libera todo, o null si el
// navegador no tiene WebGL (el hero conserva entonces su rejilla CSS).
const WIDTH = 42;      // ancho de la rejilla en unidades de escena
const DEPTH = 28;
const Z_START = -24;
const COLS = 46;

export function startHeroGrid(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const host = canvas.parentElement;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x12181f, 16, 44);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
  camera.position.set(-1, 8.5, 16);
  camera.lookAt(5, 0.5, -6);
  scene.add(new THREE.HemisphereLight(0xd9fff0, 0x0b1016, 2.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(-6, 14, 8);
  scene.add(sun);

  const step = WIDTH / COLS;
  const rows = Math.round(DEPTH / step);
  const geometry = new THREE.BoxGeometry(step * 0.66, 1, step * 0.66);
  geometry.translate(0, 0.5, 0); // la base queda en el piso: scale.y es la altura
  const material = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.15 });
  const mesh = new THREE.InstancedMesh(geometry, material, COLS * rows);
  scene.add(mesh);

  const base = new THREE.Color(0x202c38);
  const mint = new THREE.Color(0x10b981);
  const color = new THREE.Color();
  const dummy = new THREE.Object3D();

  // Cursor proyectado sobre el piso; `hit` lo sigue con retraso para suavizar.
  const target = new THREE.Vector3(50, 0, 50);
  const hit = target.clone();
  const raycaster = new THREE.Raycaster();
  const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ndc = new THREE.Vector2();
  let pointerOn = false;
  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    if (raycaster.ray.intersectPlane(ground, target)) pointerOn = true;
  };
  const onLeave = () => { pointerOn = false; };
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);

  const draw = (t, strength) => {
    let i = 0;
    for (let c = 0; c < COLS; c++) {
      const x = -WIDTH / 2 + (c + 0.5) * step;
      const ramp = 0.18 + Math.pow(c / (COLS - 1), 2.1) * 4.4;
      for (let r = 0; r < rows; r++) {
        const z = Z_START + (r + 0.5) * step;
        const wave = (Math.sin(x * 0.42 + t * 0.9) + Math.cos(z * 0.36 - t * 0.6)) * 0.5;
        const dx = x - hit.x, dz = z - hit.z;
        const bump = 2.6 * Math.exp(-(dx * dx + dz * dz) / 7) * strength;
        const h = Math.max(0.08, ramp * (0.6 + 0.4 * wave) + bump);
        dummy.position.set(x, 0, z);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        const k = Math.min(1, h / 5.4);
        mesh.setColorAt(i, color.copy(base).lerp(mint, k * k));
        i++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  };

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t = 0, strength = 0, last = performance.now(), raf = 0, visible = true;

  const resize = () => {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (still) draw(t, 0);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // Con "reducir movimiento" se dibuja un solo cuadro estático (en resize).
  const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; });
  if (!still) {
    io.observe(host);
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) { last = now; return; }
      t += Math.min(0.05, (now - last) / 1000);
      last = now;
      hit.lerp(target, 0.12);
      strength += ((pointerOn ? 1 : 0) - strength) * 0.08;
      draw(t, strength);
    };
    raf = requestAnimationFrame(frame);
  }

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    host.removeEventListener("pointermove", onMove);
    host.removeEventListener("pointerleave", onLeave);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
