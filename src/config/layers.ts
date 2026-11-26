/**
 * Scene layering architecture — avoid arbitrary z-index values in components.
 */

export const sceneLayers = {
  baseBackground: 0,
  ambientIllumination: 1,
  architecturalBackground: 2,
  distantDecoration: 3,
  mainSubject: 4,
  architecturalForeground: 5,
  curtains: 6,
  floralGarlands: 7,
  brassLamps: 8,
  ambientEffects: 9,
  readabilityOverlay: 10,
  mainContent: 20,
  interactiveControls: 30,
  floatingUtilities: 40,
  modalAccessibility: 50,
} as const;

export type SceneLayerName = keyof typeof sceneLayers;

export function layerStyle(name: SceneLayerName): { zIndex: number } {
  return { zIndex: sceneLayers[name] };
}
