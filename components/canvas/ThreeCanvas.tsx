"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { disposeObject3D } from "@/lib/three/dispose";
import { cn } from "@/lib/utils";
import type { ThreeSceneSetup } from "@/types";

interface ThreeCanvasProps {
  setup: ThreeSceneSetup;
  className?: string;
  fov?: number;
  near?: number;
  far?: number;
  dprMax?: number;
}

/**
 * Contenedor reutilizable para escenas Three.js con manejo automático de resize,
 * pixel ratio, fallback silencioso si WebGL no está soportado y limpieza de recursos.
 */
export function ThreeCanvas({
  setup,
  className,
  fov = 45,
  near = 0.1,
  far = 100,
  dprMax = 1.5,
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fov, width / height, near, far);
    camera.position.z = 5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, dprMax));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const result = setup({ scene, camera, renderer, container });
    const callbacks =
      typeof result === "function" ? { onFrame: result } : (result ?? {});

    const handleResize = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (nextWidth === 0 || nextHeight === 0) return;

      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, dprMax));
      renderer.setSize(nextWidth, nextHeight);
      callbacks.onResize?.(nextWidth, nextHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const timer = new THREE.Timer();
    let frameId = 0;

    const animate = (timestamp: number) => {
      timer.update(timestamp);
      const delta = timer.getDelta();
      const elapsedTime = timer.getElapsed();

      callbacks.onFrame?.(elapsedTime, delta);
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      callbacks.dispose?.();
      disposeObject3D(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [setup, fov, near, far, dprMax]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      aria-hidden="true"
    />
  );
}
