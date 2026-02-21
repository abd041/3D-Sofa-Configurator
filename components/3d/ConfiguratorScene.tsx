"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Grid } from "@react-three/drei";
import { Suspense } from "react";
import { SceneContent } from "./SceneContent";

function CanvasFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-surface-muted">
      <span className="text-foreground-muted text-sm">Initializing canvas…</span>
    </div>
  );
}

export function ConfiguratorScene() {
  return (
    <Canvas
      className="!absolute inset-0"
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [4, 2, 4], fov: 45 }}
      dpr={[1, 2]}
    >
      <Suspense fallback={<CanvasFallback />}>
        <color attach="background" args={["#fafafa"]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <directionalLight position={[-5, 5, -5]} intensity={0.4} />
        <SceneContent />
        <OrbitControls
          makeDefault
          enablePan
          enableZoom
          enableRotate
          minDistance={2}
          maxDistance={20}
        />
        <Grid
          args={[20, 20]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#e5e5e5"
          sectionSize={2}
          sectionThickness={1}
          sectionColor="#d4d4d4"
          fadeDistance={25}
          fadeStrength={1}
          infiniteGrid
        />
        <Environment preset="studio" />
      </Suspense>
    </Canvas>
  );
}
