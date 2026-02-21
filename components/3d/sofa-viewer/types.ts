/** Props for the SofaViewer container (styling and behavior). */
export interface SofaViewerProps {
  /** Optional CSS class for the wrapper. */
  className?: string;
  /** Optional inline styles for the wrapper. */
  style?: React.CSSProperties;
  /** Callback when the model has loaded successfully. */
  onLoaded?: () => void;
  /** Callback when the model fails to load. */
  onError?: (error: Error) => void;
}

/** Default model path (from public folder). */
export const SOFA_MODEL_PATH = "/models/sofa.glb" as const;
