'use client';

import { useEffect, useRef } from 'react';
import type * as ThreeTypes from 'three';

/** A lightweight, decorative WebGL layer; the hero remains complete without WebGL. */
export function HeroAmbientCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Keep the hero's CSS ambient glow on phones. WebGL is decorative here and
    // can exhaust GPU memory on mobile browsers when combined with page motion.
    if (window.matchMedia('(max-width: 767px), (pointer: coarse)').matches) {
      host.dataset.webgl = 'mobile-disabled';
      return;
    }

    let disposed = false;
    let cleanup = () => {};
    const initialize = async () => {
      let THREE: typeof import('three');
      try {
        // Keep Three.js out of the initial portfolio bundle. The decorative
        // canvas is only requested on desktop pointers after the hero mounts.
        THREE = await import('three');
      } catch {
        host.dataset.webgl = 'unavailable';
        return;
      }
      if (disposed) return;

    let renderer: ThreeTypes.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      host.dataset.webgl = 'unavailable';
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 12;
    const field = new THREE.Group();
    scene.add(field);

    const positions: number[] = [];
    const colors: number[] = [];
    for (let index = 0; index < 300; index += 1) {
      const u = (index + 0.5) / 300;
      const phi = Math.acos(1 - 2 * u);
      const theta = Math.PI * (1 + Math.sqrt(5)) * index;
      const radius = 3.25 + (index % 5) * 0.035;
      positions.push(
        Math.cos(theta) * Math.sin(phi) * radius * 1.5,
        Math.cos(phi) * radius,
        Math.sin(theta) * Math.sin(phi) * radius * 0.38,
      );
      const color = new THREE.Color(index % 5 === 0 ? '#d88948' : '#8fa6b9');
      colors.push(color.r, color.g, color.b);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.68, depthWrite: false }),
    );
    field.add(particles);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: '#d88948', transparent: true, opacity: 0.17, wireframe: true, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.006, 4, 140), ringMaterial);
    ring.rotation.set(0.16, -0.22, 0.12);
    field.add(ring);
    const orbitMaterial = ringMaterial.clone();
    orbitMaterial.opacity = 0.1;
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(4.05, 0.004, 4, 140), orbitMaterial);
    orbit.rotation.set(-0.28, 0.34, -0.18);
    field.add(orbit);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    let frame = 0;
    let active = true;
    const pointer = { x: 0, y: 0 };
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 640 ? 14 : 12;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };
    const render = () => {
      if (disposed || !active) return;
      field.rotation.y += (pointer.x * 0.08 - field.rotation.y) * 0.025;
      field.rotation.x += (-pointer.y * 0.045 - field.rotation.x) * 0.025;
      particles.rotation.z += 0.00035;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      window.cancelAnimationFrame(frame);
      if (active && !reducedMotion) frame = window.requestAnimationFrame(render);
      else if (active) renderer.render(scene, camera);
    }, { threshold: 0 });
    observer.observe(host);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    resize();
    if (!reducedMotion) frame = window.requestAnimationFrame(render);
    else renderer.render(scene, camera);

    cleanup = () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
      resizeObserver.disconnect();
      particleGeometry.dispose();
      (particles.material as ThreeTypes.Material).dispose();
      ring.geometry.dispose();
      ring.material.dispose();
      orbit.geometry.dispose();
      orbitMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    };

    void initialize();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={hostRef} className="hero-ambient-canvas" aria-hidden="true" />;
}
