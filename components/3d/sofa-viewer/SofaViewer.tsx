"use client";

import { Canvas } from "@react-three/fiber";
import dynamic from "next/dynamic";
import { useCallback } from "react";
import { ModelErrorBoundary } from "./ModelErrorBoundary";
import type { SofaViewerProps } from "./types";

const FALLBACK_HEIGHT = "clamp(500px, 50vh, 700px)";

function ViewerLoader() {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-muted"
      aria-busy="true"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground" />
      <span className="text-sm text-foreground-muted">Loading sofa…</span>
    </div>
  );
}

function ErrorFallback({ error }: { error: Error }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-muted p-6 text-center">
      <span className="text-lg font-medium text-foreground">Couldn’t load model</span>
      <p className="max-w-sm text-sm text-foreground-muted">{error.message}</p>
    </div>
  );
}

/** Load Canvas+scene together so the loading spinner is never inside Canvas (avoids R3F Span error). */
const SofaViewerCanvas = dynamic(
  () =>
    import("./SofaViewerCanvas").then((m) => ({ default: m.SofaViewerCanvas })),
  { ssr: false, loading: () => <ViewerLoader /> }
);

export function SofaViewer({
  className = "",
  style,
  onLoaded,
  onError,
}: SofaViewerProps) {
  const handleError = useCallback(
    (error: Error) => {
      onError?.(error);
    },
    [onError]
  );

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`.trim()}
      style={{
        height: FALLBACK_HEIGHT,
        minHeight: 500,
        maxHeight: 700,
        ...style,
      }}
    >
      <ModelErrorBoundary
        fallback={(error) => <ErrorFallback error={error} />}
        onError={(err) => handleError(err)}
      >
        <SofaViewerCanvas onLoaded={onLoaded} />
      </ModelErrorBoundary>
    </div>
  );
}
