import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NailCanvas3D({ activeFinish }) {
  const mountRef = useRef(null);
  const nailMaterialRef = useRef(null);
  const liquidMaterialRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth;
    const height = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd8a7a3, 1.5);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 0.9, 12);
    fillLight.position.set(0, -1.5, 4);
    scene.add(fillLight);

    // Shared root group for drag-to-orbit
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Shared reactive finish material for nail swatches
    const nailMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(activeFinish.color),
      metalness: activeFinish.metalness,
      roughness: activeFinish.roughness,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    nailMaterialRef.current = nailMat;

    // 1. Sculpted Nail Swatch Fan (shifted slightly right)
    const swatchGroup = new THREE.Group();
    swatchGroup.position.set(0.95, 0.15, -0.15);

    const offsets = [-1.15, -0.58, 0, 0.58, 1.15];
    offsets.forEach((x, i) => {
      const geo = new THREE.CapsuleGeometry(
        0.24,
        1.05 - Math.abs(i - 2) * 0.08,
        16,
        32
      );
      geo.scale(1, 1, 0.28);
      const tip = new THREE.Mesh(geo, nailMat);
      tip.position.set(
        x,
        Math.cos((i - 2) * 0.45) * 0.16 - 0.12,
        -Math.abs(i - 2) * 0.14
      );
      tip.rotation.z = -(i - 2) * 0.14;
      swatchGroup.add(tip);
    });
    rootGroup.add(swatchGroup);

    // 2. 3D Nail Polish Bottle (shifted slightly left)
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(-1.35, -0.35, 0.35);
    bottleGroup.rotation.z = 0.08;

    // Inner liquid lacquer (synced with activeFinish)
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(activeFinish.color),
      metalness: Math.min(activeFinish.metalness + 0.05, 1),
      roughness: Math.max(activeFinish.roughness, 0.1),
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    liquidMaterialRef.current = liquidMat;

    const liquidGeo = new THREE.CylinderGeometry(0.46, 0.5, 1.05, 48);
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = 0.08;
    bottleGroup.add(liquidMesh);

    // Outer clear glass body
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.0,
      roughness: 0.08,
      transmission: 0.65,
      thickness: 0.4,
      transparent: true,
      opacity: 0.36,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      ior: 1.5,
    });
    const glassGeo = new THREE.CylinderGeometry(0.56, 0.6, 1.32, 48);
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.y = 0.02;
    bottleGroup.add(glassMesh);

    // Thick glass base disc
    const baseGeo = new THREE.CylinderGeometry(0.6, 0.58, 0.18, 48);
    const baseMesh = new THREE.Mesh(baseGeo, glassMat);
    baseMesh.position.y = -0.58;
    bottleGroup.add(baseMesh);

    // Subtle cream editorial label band
    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xfbf7f4,
      roughness: 0.75,
      metalness: 0.05,
    });
    const labelGeo = new THREE.CylinderGeometry(
      0.578,
      0.59,
      0.46,
      48,
      1,
      true,
      -0.8,
      1.6
    );
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.02;
    bottleGroup.add(labelMesh);

    // Rose-gold metallic neck collar
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xc9a66b,
      metalness: 0.88,
      roughness: 0.22,
    });
    const collarGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.18, 36);
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.position.y = 0.74;
    bottleGroup.add(collarMesh);

    // Tall glossy espresso cap
    const capMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a1f1d,
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const capGeo = new THREE.CylinderGeometry(0.18, 0.22, 1.02, 36);
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 1.32;
    bottleGroup.add(capMesh);

    rootGroup.add(bottleGroup);

    // Drag-to-orbit interaction
    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.15;
    let currentRotY = -0.15;

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      targetRotY += (clientX - prevX) * 0.008;
      prevX = clientX;
    };
    const onUp = () => {
      isDragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    el.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) targetRotY += 0.0025;
      currentRotY += (targetRotY - currentRotY) * 0.08;

      rootGroup.rotation.y = currentRotY;
      rootGroup.rotation.x = Math.sin(t * 0.7) * 0.06;

      // Independent gentle bobbing for bottle vs swatches
      bottleGroup.position.y = -0.35 + Math.sin(t * 1.25) * 0.07;
      swatchGroup.position.y = 0.15 + Math.cos(t * 1.1) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      el.removeEventListener("touchstart", onDown);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync both nail swatches and inner lacquer when finish changes
  useEffect(() => {
    if (nailMaterialRef.current) {
      nailMaterialRef.current.color.set(activeFinish.color);
      nailMaterialRef.current.metalness = activeFinish.metalness;
      nailMaterialRef.current.roughness = activeFinish.roughness;
      nailMaterialRef.current.needsUpdate = true;
    }
    if (liquidMaterialRef.current) {
      liquidMaterialRef.current.color.set(activeFinish.color);
      liquidMaterialRef.current.metalness = Math.min(activeFinish.metalness + 0.05, 1);
      liquidMaterialRef.current.roughness = Math.max(activeFinish.roughness, 0.1);
      liquidMaterialRef.current.needsUpdate = true;
    }
  }, [activeFinish]);

  return (
    <div
      ref={mountRef}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
      aria-label="Interactive 3D nail polish bottle and swatch finish preview"
    />
  );
}