"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { SofaViewerScene } from "./SofaViewerScene";
import type { SofaViewerProps } from "./types";

/** In-canvas fallback while the GLB suspends (must be R3F primitives only). */
function SceneLoaderFallback() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1, 0.4, 0.5]} />
        <meshStandardMaterial color="#e5e5e5" />
      </mesh>
    </group>
  );
}

interface SofaViewerCanvasProps extends Pick<SofaViewerProps, "onLoaded"> {}

/**
 * Canvas + scene in one component. Load this via dynamic() so the loading
 * state is never inside Canvas (avoids R3F "Span is not part of THREE").
 */
export function SofaViewerCanvas({ onLoaded }: SofaViewerCanvasProps) {
  return (
    <Canvas
      className="!block !h-full !w-full"
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      camera={{
        position: [2.2, 1.2, 2.2],
        fov: 42,
      }}
      dpr={[1, 2]}
    >
      <Suspense fallback={<SceneLoaderFallback />}>
        <SofaViewerScene onLoaded={onLoaded} />
      </Suspense>
    </Canvas>
  );
}
