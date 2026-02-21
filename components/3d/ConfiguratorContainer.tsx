"use client";

import dynamic from "next/dynamic";

const ConfiguratorScene = dynamic(
  () => import("./ConfiguratorScene").then((m) => m.ConfiguratorScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-surface-muted">
        <span className="text-foreground-muted text-sm">Loading 3D…</span>
      </div>
    ),
  }
);

export function ConfiguratorContainer() {
  return (
    <div className="canvas-wrapper relative h-full w-full min-h-[400px]">
      <ConfiguratorScene />
    </div>
  );
}
