"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@/components/canvas/ThreeCanvas";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getSceneAccentColor } from "@/lib/three/accentColorStore";
import type { ThreeSceneSetup } from "@/types";

const SECTION_IDS = [
  "inicio",
  "sobre-mi",
  "experiencia",
  "proyectos",
  "stack",
  "educacion",
  "contacto",
] as const;

const APPLE_SPECTRUM_HEX = [
  0x0e7490, // Teal
  0x34d399, // Mint
  0xfacc15, // Yellow
  0xfb923c, // Orange
  0xf43f5e, // Coral
  0xec4899, // Pink
  0x6366f1, // Indigo
  0x38bdf8, // Sky
] as const;

interface StagePose {
  xDesktop: number;
  xMobile: number;
  y: number;
  scale: number;
}

const STAGE_POSES: readonly StagePose[] = [
  { xDesktop: 1.9, xMobile: 0.35, y: 0.1, scale: 1.0 }, // Inicio: Icosaedro
  { xDesktop: -1.95, xMobile: -0.35, y: 0.05, scale: 0.92 }, // Sobre mí: Cubo
  { xDesktop: 1.95, xMobile: 0.35, y: 0.0, scale: 1.05 }, // Experiencia: Octaedro
  { xDesktop: -1.85, xMobile: -0.3, y: 0.05, scale: 0.95 }, // Proyectos: Toroide
  { xDesktop: 1.9, xMobile: 0.35, y: 0.0, scale: 0.95 }, // Stack: Prisma ondulado
  { xDesktop: -1.75, xMobile: -0.3, y: 0.05, scale: 0.9 }, // Educación: Esfera geodésica
  { xDesktop: 1.75, xMobile: 0.3, y: -0.05, scale: 0.88 }, // Contacto: Elipsoide
];

function buildSpectrumVertexColors(basePositions: Float32Array): Float32Array {
  const count = basePositions.length;
  const colors = new Float32Array(count);
  const palette = APPLE_SPECTRUM_HEX.map((hex) => new THREE.Color(hex));
  const cA = new THREE.Color();
  const cB = new THREE.Color();

  for (let i = 0; i < count; i += 3) {
    const x = basePositions[i];
    const y = basePositions[i + 1];
    const z = basePositions[i + 2];
    const len = Math.hypot(x, y, z) || 1;
    // Mapeo continuo [0, 1] basado en posición espacial para degradado suave
    const t = Math.max(0, Math.min(1, ((x / len) * 0.55 + (y / len) * 0.45 + 1) * 0.5));
    const scaled = t * (palette.length - 1);
    const idx = Math.floor(scaled);
    const nextIdx = Math.min(palette.length - 1, idx + 1);
    const frac = scaled - idx;

    cA.copy(palette[idx]);
    cB.copy(palette[nextIdx]);
    cA.lerp(cB, frac);

    colors[i] = cA.r;
    colors[i + 1] = cA.g;
    colors[i + 2] = cA.b;
  }

  return colors;
}

function buildMorphTargets(basePositions: Float32Array): Float32Array[] {
  const count = basePositions.length;
  const targets: Float32Array[] = Array.from(
    { length: STAGE_POSES.length },
    () => new Float32Array(count)
  );

  for (let i = 0; i < count; i += 3) {
    const x = basePositions[i];
    const y = basePositions[i + 1];
    const z = basePositions[i + 2];
    const len = Math.hypot(x, y, z) || 1;
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;

    // 0: Icosaedro geodésico original
    targets[0][i] = x;
    targets[0][i + 1] = y;
    targets[0][i + 2] = z;

    // 1: Cubo arquitectónico (norma L-infinito)
    const maxAxis = Math.max(Math.abs(nx), Math.abs(ny), Math.abs(nz)) || 1;
    const cubeRadius = 1.28;
    targets[1][i] = (nx / maxAxis) * cubeRadius;
    targets[1][i + 1] = (ny / maxAxis) * cubeRadius;
    targets[1][i + 2] = (nz / maxAxis) * cubeRadius;

    // 2: Octaedro / Diamante (norma L1)
    const l1 = Math.abs(nx) + Math.abs(ny) + Math.abs(nz) || 1;
    const octRadius = 1.85;
    targets[2][i] = (nx / l1) * octRadius;
    targets[2][i + 1] = (ny / l1) * octRadius;
    targets[2][i + 2] = (nz / l1) * octRadius;

    // 3: Toroide / Anillo orbital
    const theta = Math.atan2(nz, nx);
    const phi = Math.asin(Math.max(-1, Math.min(1, ny))) * 2;
    const majorR = 1.25;
    const minorR = 0.48;
    targets[3][i] = (majorR + minorR * Math.cos(phi)) * Math.cos(theta);
    targets[3][i + 1] = minorR * Math.sin(phi);
    targets[3][i + 2] = (majorR + minorR * Math.cos(phi)) * Math.sin(theta);

    // 4: Prisma / Hélice modular
    const twist = ny * 1.4;
    const cylR = 1.18 + 0.22 * Math.cos(ny * Math.PI * 2);
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);
    const rx = nx * cosT - nz * sinT;
    const rz = nx * sinT + nz * cosT;
    const horizLen = Math.hypot(rx, rz) || 1;
    targets[4][i] = (rx / horizLen) * cylR;
    targets[4][i + 1] = ny * 1.45;
    targets[4][i + 2] = (rz / horizLen) * cylR;

    // 5: Esfera armónica
    const ripple = 1.38 + 0.14 * Math.sin(nx * 4) * Math.cos(ny * 4);
    targets[5][i] = nx * ripple;
    targets[5][i + 1] = ny * ripple;
    targets[5][i + 2] = nz * ripple;

    // 6: Elipsoide sereno final
    targets[6][i] = nx * 1.55;
    targets[6][i + 1] = ny * 1.12;
    targets[6][i + 2] = nz * 1.35;
  }

  return targets;
}

function getTargetStageFromDOM(): number {
  const viewportMid = window.innerHeight * 0.48;
  const tops: number[] = [];

  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) {
      tops.push(
        tops.length > 0 ? tops[tops.length - 1] + window.innerHeight : 0
      );
      continue;
    }
    tops.push(el.getBoundingClientRect().top);
  }

  if (tops.length <= 1) return 0;

  for (let i = 0; i < tops.length - 1; i++) {
    const currentTop = tops[i];
    const nextTop = tops[i + 1];
    if (viewportMid <= nextTop) {
      const span = Math.max(nextTop - currentTop, 1);
      const localProgress = Math.max(
        0,
        Math.min(1, (viewportMid - currentTop) / span)
      );
      return i + localProgress;
    }
  }

  return tops.length - 1;
}

/**
 * Malla wireframe 3D con el espectro de colores Apple macOS que acompaña el scroll,
 * transformándose por sección y adaptando su tinte al interactuar con proyectos.
 */
export function SubtleBackdropScene() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();

  const setup = useCallback<ThreeSceneSetup>(
    ({ scene, camera }) => {
      camera.position.set(0, 0, 5.6);

      const defaultTint = new THREE.Color(0xffffff);
      const targetColor = new THREE.Color(0xffffff);

      const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
      const directionalLight = new THREE.DirectionalLight(0xffffff, 1.8);
      directionalLight.position.set(3, 4, 5);
      scene.add(ambientLight, directionalLight);

      const geometry = new THREE.IcosahedronGeometry(1.45, 2);
      const positionAttr = geometry.attributes
        .position as THREE.BufferAttribute;
      const basePositions = new Float32Array(
        positionAttr.array as Float32Array
      );

      const vertexColors = buildSpectrumVertexColors(basePositions);
      geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(vertexColors, 3)
      );

      const targets = buildMorphTargets(basePositions);
      const liveArray = positionAttr.array as Float32Array;

      const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        wireframe: true,
        transparent: true,
        opacity: theme === "dark" ? 0.3 : 0.24,
        roughness: 0.35,
        metalness: 0.45,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      let currentStage = 0;
      const pointer = { x: 0, y: 0 };
      const targetPointer = { x: 0, y: 0 };

      const handlePointerMove = (event: PointerEvent) => {
        targetPointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
        targetPointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
      };

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });

      return {
        onFrame: (elapsedTime, delta) => {
          const dt = Math.min(delta, 0.05);
          const smooth = 1 - Math.exp(-5.5 * dt);

          const targetStage = getTargetStageFromDOM();
          currentStage += (targetStage - currentStage) * smooth;

          const clamped = Math.max(
            0,
            Math.min(STAGE_POSES.length - 1, currentStage)
          );
          const idxA = Math.floor(clamped);
          const idxB = Math.min(STAGE_POSES.length - 1, idxA + 1);
          const frac = clamped - idxA;

          const targetA = targets[idxA];
          const targetB = targets[idxB];
          for (let i = 0; i < liveArray.length; i++) {
            liveArray[i] = targetA[i] + (targetB[i] - targetA[i]) * frac;
          }
          positionAttr.needsUpdate = true;

          const isMobile = window.innerWidth < 768;
          const poseA = STAGE_POSES[idxA];
          const poseB = STAGE_POSES[idxB];
          const xA = isMobile ? poseA.xMobile : poseA.xDesktop;
          const xB = isMobile ? poseB.xMobile : poseB.xDesktop;
          const scaleFactor = isMobile ? 0.72 : 1;

          mesh.position.x = xA + (xB - xA) * frac;
          mesh.position.y = poseA.y + (poseB.y - poseA.y) * frac;
          const nextScale =
            (poseA.scale + (poseB.scale - poseA.scale) * frac) * scaleFactor;
          mesh.scale.setScalar(nextScale);

          const pointerLerp = 1 - Math.exp(-3.5 * dt);
          pointer.x += (targetPointer.x - pointer.x) * pointerLerp;
          pointer.y += (targetPointer.y - pointer.y) * pointerLerp;

          const overrideHex = getSceneAccentColor();
          if (overrideHex !== null) {
            targetColor.setHex(overrideHex);
          } else {
            targetColor.copy(defaultTint);
          }
          const colorLerp = 1 - Math.exp(-5.0 * dt);
          material.color.lerp(targetColor, colorLerp);
          directionalLight.color.lerp(targetColor, colorLerp);

          mesh.rotation.x =
            elapsedTime * 0.18 + clamped * 0.45 - pointer.y * 0.12;
          mesh.rotation.y =
            elapsedTime * 0.26 + clamped * 0.6 + pointer.x * 0.16;
        },
        dispose: () => {
          window.removeEventListener("pointermove", handlePointerMove);
          geometry.dispose();
          material.dispose();
        },
      };
    },
    [theme]
  );

  if (reducedMotion) {
    return null;
  }

  return (
    <ThreeCanvas
      setup={setup}
      className="pointer-events-none select-none"
      dprMax={1.5}
    />
  );
}
