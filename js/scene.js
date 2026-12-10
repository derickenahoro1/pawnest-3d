import * as THREE from "three";

// Bright, playful hero: floating colorful shapes that follow the cursor.
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.z = 9;

// Lighter scene on phones and low-power devices.
const isLowPower =
  window.matchMedia("(max-width: 720px)").matches ||
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
const COUNT = isLowPower ? 8 : 18;

scene.add(new THREE.AmbientLight(0xffffff, 0.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.1);
sun.position.set(3, 5, 6);
scene.add(sun);

const colors = [0xffd23f, 0xff5fa2, 0x20c9b1, 0xffffff, 0x5ab8ff];
const geometries = [
  new THREE.TorusKnotGeometry(0.45, 0.16, 96, 16),
  new THREE.SphereGeometry(0.5, 32, 32),
  new THREE.IcosahedronGeometry(0.55, 0),
  new THREE.TorusGeometry(0.4, 0.14, 24, 48)
];

const shapes = [];
for (let i = 0; i < COUNT; i++) {
  const material = new THREE.MeshStandardMaterial({
    color: colors[i % colors.length],
    roughness: 0.35,
    metalness: 0.05
  });
  const mesh = new THREE.Mesh(geometries[i % geometries.length], material);
  mesh.position.set(
    (Math.random() - 0.5) * 14,
    (Math.random() - 0.5) * 8,
    (Math.random() - 0.5) * 4
  );
  mesh.userData = {
    baseY: mesh.position.y,
    speed: 0.4 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.6
  };
  scene.add(mesh);
  shapes.push(mesh);
}

// Cursor parallax target
const pointer = { x: 0, y: 0 };
window.addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
  pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
});

function resize() {
  const { clientWidth, clientHeight } = canvas;
  renderer.setSize(clientWidth, clientHeight, false);
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

const clock = new THREE.Clock();
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animate() {
  const t = clock.getElapsedTime();

  camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
  camera.position.y += (-pointer.y * 0.4 - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);

  shapes.forEach((m) => {
    const { baseY, speed, phase, spin } = m.userData;
    if (!reduceMotion) {
      m.position.y = baseY + Math.sin(t * speed + phase) * 0.35;
      m.rotation.x += spin * 0.01;
      m.rotation.y += spin * 0.012;
    }
  });

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();
