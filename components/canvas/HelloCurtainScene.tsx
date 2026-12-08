"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@/components/canvas/ThreeCanvas";
import { useTheme } from "@/components/providers/ThemeProvider";
import type { ThreeSceneSetup } from "@/types";

const HELLO_SPECTRUM = [
  0x0e7490, // Teal
  0x34d399, // Mint
  0xfacc15, // Yellow
  0xfb923c, // Orange
  0xf43f5e, // Coral
  0xec4899, // Pink
  0x6366f1, // Violet
  0x38bdf8, // Sky
];

/**
 * Escena Three.js sutil para la cortinilla "hello":
 * partículas luminosas en el espectro Apple macOS flotando suavemente.
 */
export function HelloCurtainScene() {
  const { theme } = useTheme();

  const setup = useCallback<ThreeSceneSetup>(
    ({ scene, camera }) => {
      camera.position.set(0, 0, 5.2);

      const count = 96;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const color = new THREE.Color();

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const radius = 1.6 + ((i * 7) % 13) * 0.16;
        positions[i * 3] = Math.cos(angle) * radius * 1.45;
        positions[i * 3 + 1] = Math.sin(angle * 2) * 1.15;
        positions[i * 3 + 2] = ((i % 5) - 2) * 0.45;

        const hex = HELLO_SPECTRUM[i % HELLO_SPECTRUM.length];
        color.setHex(hex);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: theme === "dark" ? 0.55 : 0.42,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      return {
        onFrame: (elapsedTime) => {
          points.rotation.y = elapsedTime * 0.08;
          points.rotation.x = Math.sin(elapsedTime * 0.35) * 0.08;
        },
        dispose: () => {
          geometry.dispose();
          material.dispose();
        },
      };
    },
    [theme]
  );

  return (
    <ThreeCanvas
      setup={setup}
      className="pointer-events-none select-none"
      dprMax={1.5}
    />
  );
}
