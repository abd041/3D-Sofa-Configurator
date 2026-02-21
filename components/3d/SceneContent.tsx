"use client";

import { useConfiguratorStore } from "@/lib/store";

/**
 * Placeholder scene content. Wire to useConfiguratorStore() for material switching:
 * - fabricColor → upholstery material color
 * - legMaterial → leg/frame material (map to model material names)
 */
export function SceneContent() {
  const fabricColor = useConfiguratorStore((s) => s.fabricColor);
  const legMaterial = useConfiguratorStore((s) => s.legMaterial);
  return (
    <group position={[0, 0, 0]}>
      {/* Upholstery: use fabricColor */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.5, 0.9]} />
        <meshStandardMaterial color={fabricColor} />
      </mesh>
      {/* Legs: in a real model, switch material by legMaterial (wood | metal | chrome | black) */}
      <mesh castShadow receiveShadow position={[0, -0.35, 0]}>
        <boxGeometry args={[0.1, 0.15, 0.1]} />
        <meshStandardMaterial
          color={legMaterial === "chrome" ? "#c0c0c0" : legMaterial === "black" ? "#1a1a1a" : "#8b6914"}
        />
      </mesh>
    </group>
  );
}
