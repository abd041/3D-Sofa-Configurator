import { MeshStandardMaterial, type Object3D, type Scene } from "three";
import type { LegMaterial } from "@/lib/store";
import { classifyMesh, isMesh, LEG_COLORS } from "./meshMaterials";

export interface SofaMaterials {
  fabric: MeshStandardMaterial;
  leg: MeshStandardMaterial;
}

/**
 * Clones the scene and assigns shared MeshStandardMaterials to fabric and leg
 * meshes based on name. Returns the cloned scene and material refs for later
 * color updates. Preserves lighting (MeshStandardMaterial responds to lights).
 */
export function cloneAndApplyMaterials(
  source: Scene | Object3D,
  initialFabricColor: string,
  initialLegMaterial: LegMaterial
): { cloned: Object3D; materials: SofaMaterials } {
  const cloned = source.clone(true);
  const fabricMaterial = new MeshStandardMaterial({
    color: initialFabricColor,
    roughness: 0.7,
    metalness: 0.05,
  });
  const legMaterial = new MeshStandardMaterial({
    color: LEG_COLORS[initialLegMaterial],
    roughness: initialLegMaterial === "chrome" ? 0.2 : 0.6,
    metalness:
      initialLegMaterial === "chrome" || initialLegMaterial === "metal"
        ? 0.9
        : 0.1,
  });

  cloned.traverse((obj) => {
    if (!isMesh(obj)) return;
    const role = obj.name ? classifyMesh(obj.name) : null;
    if (role === "leg") obj.material = legMaterial;
    else obj.material = fabricMaterial; // fabric or unknown → use fabric (so colors always apply)
  });

  return { cloned, materials: { fabric: fabricMaterial, leg: legMaterial } };
}

/**
 * Updates material colors from configurator state. Call when store changes;
 * mutates materials in place for smooth visual update without re-mount.
 */
export function updateMaterialColors(
  materials: SofaMaterials,
  fabricColor: string,
  legMaterial: LegMaterial
): void {
  materials.fabric.color.set(fabricColor);
  materials.leg.color.set(LEG_COLORS[legMaterial]);
  materials.leg.roughness =
    legMaterial === "chrome" ? 0.2 : legMaterial === "metal" ? 0.5 : 0.6;
  materials.leg.metalness =
    legMaterial === "chrome" || legMaterial === "metal" ? 0.9 : 0.1;
}
