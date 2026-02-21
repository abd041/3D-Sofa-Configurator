"use client";

import {
  useConfiguratorStore,
  type LegMaterial,
} from "@/lib/store";

const FABRIC_SWATCHES = [
  "#8b7355",
  "#2c1810",
  "#1a1a1a",
  "#c4a77d",
  "#6b5344",
  "#8b4513",
  "#4a4a4a",
  "#f5e6d3",
  "#5c4033",
  "#9c8b7a",
] as const;

const LEG_OPTIONS: { value: LegMaterial; label: string }[] = [
  { value: "wood", label: "Wood" },
  { value: "metal", label: "Metal" },
  { value: "chrome", label: "Chrome" },
  { value: "black", label: "Black" },
];

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function ConfiguratorPanel() {
  const fabricColor = useConfiguratorStore((s) => s.fabricColor);
  const legMaterial = useConfiguratorStore((s) => s.legMaterial);
  const price = useConfiguratorStore((s) => s.price);
  const setFabricColor = useConfiguratorStore((s) => s.setFabricColor);
  const setLegMaterial = useConfiguratorStore((s) => s.setLegMaterial);
  const reset = useConfiguratorStore((s) => s.reset);

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto w-full max-w-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
      role="region"
      aria-label="Configurator options"
    >
      <div className="rounded-2xl border border-white/20 bg-white/80 shadow-xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/80">
        <div className="border-b border-black/5 px-4 py-3 dark:border-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-foreground-muted">
              Your configuration
            </span>
            <button
              type="button"
              onClick={reset}
              className="text-xs font-medium text-foreground-muted transition hover:text-foreground"
            >
              Reset
            </button>
          </div>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {formatPrice(price)}
          </p>
        </div>

        <div className="space-y-4 p-4">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-foreground-muted">
              Fabric
            </label>
            <div className="flex flex-wrap gap-2">
              {FABRIC_SWATCHES.map((color) => {
                const isSelected =
                  fabricColor.toLowerCase() === color.toLowerCase();
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setFabricColor(color)}
                    className={`h-9 w-9 shrink-0 rounded-full shadow-sm transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-foreground/30 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 ${
                      isSelected
                        ? "ring-2 ring-foreground ring-offset-2 ring-offset-white dark:ring-offset-gray-900"
                        : "ring-2 ring-transparent ring-offset-2 ring-offset-white dark:ring-offset-gray-900"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-pressed={isSelected}
                    aria-label={`Fabric color ${color}`}
                  />
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-foreground-muted">
              Legs
            </label>
            <div className="flex flex-wrap gap-2">
              {LEG_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLegMaterial(value)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-foreground/20 ${
                    legMaterial === value
                      ? "border-foreground bg-foreground text-surface-elevated"
                      : "border-border bg-transparent text-foreground hover:border-foreground/50"
                  }`}
                  aria-pressed={legMaterial === value}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
