"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeField() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isCoarse, powerPreference: "low-power" });
    } catch {
      host.dataset.fallback = "true";
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 8.8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarse ? 1.25 : 1.65));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    const count = isCoarse ? 92 : 176;
    const positions = new Float32Array(count * 3);
    const nodes: THREE.Vector3[] = [];
    const radius = 2.25;
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      const jitter = 0.12 * Math.sin(i * 1.7);
      const point = new THREE.Vector3(
        Math.cos(theta) * ring * (radius + jitter),
        y * (radius + jitter),
        Math.sin(theta) * ring * (radius + jitter),
      );
      nodes.push(point);
      positions[i * 3] = point.x;
      positions[i * 3 + 1] = point.y;
      positions[i * 3 + 2] = point.z;
    }

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointMaterial = new THREE.PointsMaterial({
      color: 0x9cf2df,
      size: isCoarse ? 0.035 : 0.044,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const points = new THREE.Points(pointGeometry, pointMaterial);
    root.add(points);

    const linePositions: number[] = [];
    const threshold = isCoarse ? 0.83 : 0.76;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < threshold) {
          linePositions.push(
            nodes[i].x, nodes[i].y, nodes[i].z,
            nodes[j].x, nodes[j].y, nodes[j].z,
          );
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x58bda9, transparent: true, opacity: 0.16, depthWrite: false });
    root.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const haloMaterial = new THREE.MeshBasicMaterial({ color: 0x4e8fdf, transparent: true, opacity: 0.13, side: THREE.BackSide });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(2.26, 32, 24), haloMaterial);
    root.add(halo);

    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.006, 4, 180),
      new THREE.MeshBasicMaterial({ color: 0x8ce7d5, transparent: true, opacity: 0.25 }),
    );
    ringA.rotation.set(0.9, 0.22, -0.35);
    root.add(ringA);
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(3.08, 0.004, 4, 180),
      new THREE.MeshBasicMaterial({ color: 0x6a82e9, transparent: true, opacity: 0.18 }),
    );
    ringB.rotation.set(0.42, -0.82, 0.18);
    root.add(ringB);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.7;
      target.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let frame = 0;
    let visible = true;
    let last = 0;
    const render = (time: number) => {
      if (!visible) { frame = 0; return; }
      frame = window.requestAnimationFrame(render);
      if (time - last < 30 && isCoarse) return;
      last = time;
      pointer.x += (target.x - pointer.x) * 0.035;
      pointer.y += (target.y - pointer.y) * 0.035;
      root.rotation.y += 0.0018 + pointer.x * 0.002;
      root.rotation.x += 0.00045 + pointer.y * 0.0016;
      ringA.rotation.z += 0.00065;
      ringB.rotation.x -= 0.00045;
      renderer.render(scene, camera);
    };

    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion && frame === 0) frame = window.requestAnimationFrame(render);
      if (!visible && frame !== 0) { window.cancelAnimationFrame(frame); frame = 0; }
    }) : null;
    observer?.observe(host);
    const updateSize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateSize) : null;
    resize?.observe(host);
    if (!resize) window.addEventListener("resize", updateSize, { passive: true });
    if (reducedMotion) renderer.render(scene, camera);
    else frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      observer?.disconnect();
      resize?.disconnect();
      if (!resize) window.removeEventListener("resize", updateSize);
      pointGeometry.dispose();
      pointMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      halo.geometry.dispose();
      haloMaterial.dispose();
      ringA.geometry.dispose();
      (ringA.material as THREE.Material).dispose();
      ringB.geometry.dispose();
      (ringB.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="three-field" ref={hostRef} aria-hidden="true"><div className="three-field-fallback" /></div>;
}
