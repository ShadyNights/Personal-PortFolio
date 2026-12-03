"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/** Progressive-enhancement 3D hero: pauses off-screen and degrades to CSS when WebGL is unavailable. */
export default function ThreeField() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const focusRef = useRef(false);
  const applyFocusRef = useRef<((value: boolean) => void) | null>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lowMemory = typeof navigator !== "undefined" && "deviceMemory" in navigator && Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory) <= 4;
    const particleCount = coarsePointer || lowMemory ? 330 : 680;
    const nodeCount = coarsePointer || lowMemory ? 84 : 132;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !coarsePointer && !lowMemory,
        powerPreference: "low-power",
        stencil: false,
        depth: true,
      });
    } catch {
      host.dataset.fallback = "true";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarsePointer || lowMemory ? 1.25 : 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8.9);

    const root = new THREE.Group();
    scene.add(root);

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x0a2927,
      emissive: 0x0b6a5d,
      emissiveIntensity: 1.25,
      metalness: 0.62,
      roughness: 0.28,
      transparent: true,
      opacity: 0.92,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.06, 4), coreMaterial);
    root.add(core);

    const innerWireMaterial = new THREE.MeshBasicMaterial({ color: 0x7bf0d2, wireframe: true, transparent: true, opacity: 0.22 });
    const innerWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.23, 2), innerWireMaterial);
    root.add(innerWire);

    const shellMaterial = new THREE.MeshBasicMaterial({ color: 0x70dbc6, wireframe: true, transparent: true, opacity: 0.1, depthWrite: false });
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.94, 2), shellMaterial);
    root.add(shell);

    const auraMaterial = new THREE.MeshBasicMaterial({ color: 0x36a995, transparent: true, opacity: 0.055, side: THREE.BackSide, depthWrite: false });
    const aura = new THREE.Mesh(new THREE.SphereGeometry(2.12, 40, 32), auraMaterial);
    root.add(aura);

    const nodePositions = new Float32Array(nodeCount * 3);
    const points: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let index = 0; index < nodeCount; index += 1) {
      const y = 1 - (index / Math.max(nodeCount - 1, 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * index;
      const variation = 1.88 + 0.07 * Math.sin(index * 2.17);
      const point = new THREE.Vector3(Math.cos(theta) * ring * variation, y * variation, Math.sin(theta) * ring * variation);
      points.push(point);
      nodePositions[index * 3] = point.x;
      nodePositions[index * 3 + 1] = point.y;
      nodePositions[index * 3 + 2] = point.z;
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    const nodeMaterial = new THREE.PointsMaterial({ color: 0xa6f5df, size: coarsePointer ? 0.045 : 0.052, sizeAttenuation: true, transparent: true, opacity: 0.92, depthWrite: false });
    root.add(new THREE.Points(nodeGeometry, nodeMaterial));

    const connectionPositions: number[] = [];
    const connectionThreshold = 0.84;
    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        if (points[i].distanceTo(points[j]) < connectionThreshold) {
          connectionPositions.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
        }
      }
    }
    const connectionGeometry = new THREE.BufferGeometry();
    connectionGeometry.setAttribute("position", new THREE.Float32BufferAttribute(connectionPositions, 3));
    const connectionMaterial = new THREE.LineBasicMaterial({ color: 0x62cdb6, transparent: true, opacity: 0.18, depthWrite: false });
    root.add(new THREE.LineSegments(connectionGeometry, connectionMaterial));

    const ringMeshes = [
      { radius: 2.62, tube: 0.008, rotation: [0.9, 0.25, -0.35] as [number, number, number], color: 0x83e9d1, opacity: 0.42 },
      { radius: 2.93, tube: 0.005, rotation: [0.3, -0.88, 0.2] as [number, number, number], color: 0x8296f2, opacity: 0.26 },
      { radius: 3.24, tube: 0.004, rotation: [1.25, 0.52, 0.7] as [number, number, number], color: 0xc2a0fb, opacity: 0.19 },
    ].map((spec) => {
      const material = new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(spec.radius, spec.tube, 5, 220), material);
      mesh.rotation.set(...spec.rotation);
      root.add(mesh);
      return mesh;
    });

    const satelliteGroup = new THREE.Group();
    root.add(satelliteGroup);
    const satelliteSpecs = [
      { radius: 2.65, phase: 0.15, speed: 0.34, y: 0.22, color: 0x9cf5dc, size: 0.075 },
      { radius: 2.94, phase: 2.3, speed: -0.22, y: -0.36, color: 0x98a9ff, size: 0.058 },
      { radius: 3.22, phase: 4.1, speed: 0.16, y: 0.5, color: 0xd0a7ff, size: 0.046 },
    ];
    const satellites = satelliteSpecs.map((spec) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(spec.size, 14, 12), new THREE.MeshBasicMaterial({ color: spec.color }));
      satelliteGroup.add(mesh);
      mesh.position.set(Math.cos(spec.phase) * spec.radius, spec.y, Math.sin(spec.phase) * spec.radius);
      return mesh;
    });

    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 3.5 + Math.random() * 3.2;
      const theta = Math.random() * Math.PI * 2;
      const z = Math.random() * 2 - 1;
      const planar = Math.sqrt(1 - z * z);
      particlePositions[index * 3] = Math.cos(theta) * planar * radius;
      particlePositions[index * 3 + 1] = z * radius;
      particlePositions[index * 3 + 2] = Math.sin(theta) * planar * radius;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: 0x8bbeb9, size: 0.018, transparent: true, opacity: 0.48, sizeAttenuation: true, depthWrite: false });
    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleField);

    const lightA = new THREE.PointLight(0x63e3c3, 22, 8);
    lightA.position.set(3.5, 3, 4);
    scene.add(lightA);
    const lightB = new THREE.PointLight(0x727ff1, 14, 8);
    lightB.position.set(-4, -2, 3);
    scene.add(lightB);
    scene.add(new THREE.AmbientLight(0x557c75, 0.95));

    const pointer = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerTarget.x = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 1.2;
      pointerTarget.y = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.8;
    };
    const onPointerLeave = () => { pointerTarget.x = 0; pointerTarget.y = 0; };
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let frame = 0;
    let visible = true;
    let pageVisible = document.visibilityState === "visible";
    let lastFrame = 0;
    const targetFpsInterval = coarsePointer || lowMemory ? 1000 / 30 : 1000 / 50;
    const render = (time: number) => {
      frame = 0;
      if (!visible || !pageVisible) return;
      if (time - lastFrame < targetFpsInterval) {
        frame = window.requestAnimationFrame(render);
        return;
      }
      const delta = Math.min((time - (lastFrame || time)) / 1000, 0.04);
      lastFrame = time;
      pointer.x += (pointerTarget.x - pointer.x) * 0.045;
      pointer.y += (pointerTarget.y - pointer.y) * 0.045;
      root.rotation.y += (0.14 + pointer.x * 0.12) * delta;
      root.rotation.x += (0.035 + pointer.y * 0.08) * delta;
      core.rotation.x += 0.045 * delta;
      core.rotation.y -= 0.08 * delta;
      innerWire.rotation.x -= 0.11 * delta;
      innerWire.rotation.y += 0.16 * delta;
      shell.rotation.y -= 0.035 * delta;
      ringMeshes[0].rotation.z += 0.09 * delta;
      ringMeshes[1].rotation.x -= 0.055 * delta;
      ringMeshes[2].rotation.y += 0.035 * delta;
      particleField.rotation.y -= 0.008 * delta;
      satelliteSpecs.forEach((spec, index) => {
        const angle = time * 0.0002 * spec.speed + spec.phase;
        satellites[index].position.set(Math.cos(angle) * spec.radius, spec.y + Math.sin(angle * 1.4) * 0.12, Math.sin(angle) * spec.radius);
      });
      const targetScale = focusRef.current ? 1.09 : 1;
      root.scale.setScalar(root.scale.x + (targetScale - root.scale.x) * 0.055);
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };

    applyFocusRef.current = (value) => {
      const scale = value ? 1.09 : 1;
      root.scale.setScalar(scale);
      shell.scale.setScalar(value ? 1.045 : 1);
      renderer.render(scene, camera);
    };

    const start = () => {
      if (frame || reducedMotion || !visible || !pageVisible) {
        if (reducedMotion && visible && pageVisible) renderer.render(scene, camera);
        return;
      }
      frame = window.requestAnimationFrame(render);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0.05 });
    intersectionObserver.observe(host);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (reducedMotion) renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      if (pageVisible) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      host.dataset.fallback = "true";
      stop();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

    resize();
    if (!reducedMotion) start();
    else renderer.render(scene, camera);

    return () => {
      stop();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      applyFocusRef.current = null;
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const toggleFocus = () => {
    focusRef.current = !focusRef.current;
    setFocused(focusRef.current);
    applyFocusRef.current?.(focusRef.current);
  };

  return (
    <div className="three-field" ref={hostRef} data-focus={focused ? "true" : "false"}>
      <div className="three-field-fallback" aria-hidden="true" />
      <div className="scene-hud scene-hud-top"><span><i /> INTERACTIVE FIELD / READY</span><span>WEBGL / 3D FIELD</span></div>
      <div className="scene-hud scene-hud-bottom"><span>NODE MESH · ORBITAL LAYERS · FIELD PARTICLES</span><button type="button" onClick={toggleFocus} aria-pressed={focused}>{focused ? "COLLAPSE FIELD" : "FOCUS FIELD"} <b>↗</b></button></div>
    </div>
  );
}
