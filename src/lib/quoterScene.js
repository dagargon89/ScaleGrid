import * as THREE from "three";
import gsap from "gsap";

// 1. Halo / ondas sutiles detrás del navegador realista cuando el usuario suelta un módulo.
export function startStageAura(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const host = canvas.parentElement;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.set(0, 0, 10);

  // Partículas flotantes muy sutiles alrededor del marco del navegador
  const count = 56;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3 - 1;
  }
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const ptsMat = new THREE.PointsMaterial({
    color: 0x10b981,
    size: 0.09,
    transparent: true,
    opacity: 0.45,
  });
  const points = new THREE.Points(ptsGeo, ptsMat);
  scene.add(points);

  const ringsGroup = new THREE.Group();
  scene.add(ringsGroup);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pulse(hex = "#10b981") {
    if (reduced) return;
    const rGeo = new THREE.RingGeometry(0.6, 0.78, 48);
    const rMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(hex),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const rMesh = new THREE.Mesh(rGeo, rMat);
    ringsGroup.add(rMesh);

    gsap.to(rMesh.scale, { x: 11, y: 7.5, duration: 0.85, ease: "power2.out" });
    gsap.to(rMat, {
      opacity: 0,
      duration: 0.85,
      ease: "power2.out",
      onComplete: () => {
        ringsGroup.remove(rMesh);
        rGeo.dispose();
        rMat.dispose();
      },
    });
  }

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let raf = 0;
  let visible = true;
  const io = new IntersectionObserver((e) => {
    visible = e[0]?.isIntersecting ?? true;
  });
  io.observe(host);

  if (!reduced) {
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      points.rotation.z = now * 0.00005;
      points.position.y = Math.sin(now * 0.0008) * 0.18;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);
  }

  return {
    pulse,
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      ptsGeo.dispose();
      ptsMat.dispose();
      while (ringsGroup.children.length) {
        const c = ringsGroup.children[0];
        c.geometry?.dispose();
        c.material?.dispose();
        ringsGroup.remove(c);
      }
      renderer.dispose();
    },
  };
}

// 2. Escena 3D interactiva real que se inserta DENTRO de la Landing Page cuando el cliente
//    agrega el módulo "Bloques extra o animaciones 3D / GSAP" (`lp-motion`).
export function startHeroInteractive3D(canvas, accentHex = "#10b981") {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const host = canvas.parentElement;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
  camera.position.set(0, 0, 5.2);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x0f172a, 2.2));
  const dir = new THREE.DirectionalLight(0xffffff, 2.5);
  dir.position.set(3, 5, 4);
  scene.add(dir);

  const group = new THREE.Group();
  scene.add(group);

  const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.28, 110, 18);
  const knotMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    roughness: 0.22,
    metalness: 0.65,
  });
  const knot = new THREE.Mesh(knotGeo, knotMat);
  group.add(knot);

  const wireGeo = new THREE.IcosahedronGeometry(1.55, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(accentHex),
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const wire = new THREE.Mesh(wireGeo, wireMat);
  group.add(wire);

  let targetX = 0;
  let targetY = 0;
  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    targetY = (((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1) * 0.8;
    targetX = (((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1) * 0.5;
  };
  host.addEventListener("pointermove", onMove);

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  if (!reduced) {
    gsap.from(group.scale, { x: 0.2, y: 0.2, z: 0.2, duration: 0.65, ease: "back.out(1.7)" });
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      knot.rotation.y = now * 0.0011 + targetY;
      knot.rotation.x = now * 0.0007 + targetX;
      wire.rotation.y = -now * 0.0005;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);
  }

  return {
    setColor(hex) {
      knotMat.color.set(hex);
      wireMat.color.set(hex);
      if (reduced) renderer.render(scene, camera);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
    },
  };
}
