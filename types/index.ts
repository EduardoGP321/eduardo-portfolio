import type * as THREE from "three";

export type ThemeMode = "dark" | "light";
export type Locale = "es" | "en";

export interface ThreeSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  container: HTMLElement;
}

export type ThreeSceneSetup = (
  context: ThreeSceneContext
) =>
  | void
  | ((elapsedTime: number, delta: number) => void)
  | {
      onFrame?: (elapsedTime: number, delta: number) => void;
      onResize?: (width: number, height: number) => void;
      dispose?: () => void;
    };

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: readonly string[];
  url?: string;
}
