"use client";

import { useGLTF } from "@react-three/drei";
import { useRef, useMemo, useEffect } from "react";
import type { Object3D } from "three";
import { useConfiguratorStore } from "@/lib/store";
import {
  cloneAndApplyMaterials,
  updateMaterialColors,
  type SofaMaterials,
} from "./applySofaMaterials";
import { SOFA_MODEL_PATH } from "./types";

/** Preload the sofa model for faster subsequent mounts. */
export function preloadSofaModel(): void {
  useGLTF.preload(SOFA_MODEL_PATH);
}

interface SofaModelProps {
  onLoaded?: () => void;
}

/**
 * Loads the sofa GLB, clones it to avoid mutating the cache, classifies meshes
 * (fabric vs leg by name), and applies MeshStandardMaterials driven by Zustand.
 * Colors are updated in useEffect for smooth re-render without model reload.
 */
export function SofaModel({ onLoaded }: SofaModelProps) {
  const { scene } = useGLTF(SOFA_MODEL_PATH);
  const fabricColor = useConfiguratorStore((s) => s.fabricColor);
  const legMaterial = useConfiguratorStore((s) => s.legMaterial);

  const materialsRef = useRef<SofaMaterials | null>(null);
  const calledLoadedRef = useRef(false);

  const clonedScene = useMemo(() => {
    const { cloned, materials } = cloneAndApplyMaterials(
      scene,
      fabricColor,
      legMaterial
    );
    materialsRef.current = materials;
    return cloned;
  }, [scene]); // only re-clone when scene reference changes

  useEffect(() => {
    if (!materialsRef.current) return;
    updateMaterialColors(materialsRef.current, fabricColor, legMaterial);
  }, [fabricColor, legMaterial]);

  useEffect(() => {
    if (!calledLoadedRef.current && onLoaded) {
      calledLoadedRef.current = true;
      onLoaded();
    }
  }, [onLoaded]);

  useEffect(() => {
    const mat = materialsRef.current;
    return () => {
      if (mat) {
        mat.fabric.dispose();
        mat.leg.dispose();
      }
    };
  }, []);

  return <primitive object={clonedScene as Object3D} />;
}
