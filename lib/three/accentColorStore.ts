let activeHexColor: number | null = null;

/**
 * Establece temporalmente un color de acento (hexadecimal) para la figura 3D
 * cuando el usuario interactúa con una tarjeta de proyecto, o null para volver al tema base.
 */
export function setSceneAccentColor(hex: number | null) {
  activeHexColor = hex;
}

export function getSceneAccentColor(): number | null {
  return activeHexColor;
}
