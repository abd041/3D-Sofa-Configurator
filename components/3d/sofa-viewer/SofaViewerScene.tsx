"use client";

import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";
import { SofaModel } from "./SofaModel";
import type { SofaViewerProps } from "./types";

interface SofaViewerSceneProps extends Pick<SofaViewerProps, "onLoaded" | "onError"> {}

function SceneFallback() {
  return null;
}

export function SofaViewerScene({
  onLoaded,
}: Pick<SofaViewerSceneProps, "onLoaded">) {
  return (
    <>
      <color attach="background" args={["#fafafa"]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-5, 6, -4]} intensity={0.4} />
      <Suspense fallback={<SceneFallback />}>
        <SofaModel onLoaded={onLoaded} />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls
        makeDefault
        enablePan
        enableZoom
        enableRotate
        minDistance={1.2}
        maxDistance={10}
        target={[0, 0.5, 0]}
      />
    </>
  );
}
