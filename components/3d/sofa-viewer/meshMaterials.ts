import type { Mesh } from "three";
import type { LegMaterial } from "@/lib/store";

/** Mesh role for material assignment. */
export type MeshRole = "fabric" | "leg";

/** Substrings in mesh name (case-insensitive) that identify fabric/upholstery. */
const FABRIC_KEYWORDS = [
  "fabric",
  "cushion",
  "seat",
  "back",
  "upholstery",
  "sofa",
  "body",
  "pad",
];

/** Substrings in mesh name (case-insensitive) that identify legs/frame. */
const LEG_KEYWORDS = ["leg", "legs", "frame", "foot", "feet", "base", "stand"];

/**
 * Classifies a mesh by name for material assignment.
 * Customize FABRIC_KEYWORDS / LEG_KEYWORDS to match your GLB naming.
 */
export function classifyMesh(name: string): MeshRole | null {
  const lower = name.toLowerCase();
  if (FABRIC_KEYWORDS.some((k) => lower.includes(k))) return "fabric";
  if (LEG_KEYWORDS.some((k) => lower.includes(k))) return "leg";
  return null;
}

/** Hex colors per leg material — preserve realism (slight metallic for chrome/metal). */
export const LEG_COLORS: Record<LegMaterial, string> = {
  wood: "#8b6914",
  metal: "#4a4a4a",
  chrome: "#c0c0c0",
  black: "#1a1a1a",
};

/** Default fabric color when store is not yet available. */
export const DEFAULT_FABRIC_COLOR = "#8b7355";

/**
 * Checks if an object is a Three.js Mesh (has geometry and material).
 */
export function isMesh(obj: unknown): obj is Mesh {
  return (
    typeof obj === "object" &&
    obj !== null &&
    "isMesh" in obj &&
    "geometry" in obj &&
    "material" in obj
  );
}
