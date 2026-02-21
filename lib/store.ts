import { create } from "zustand";

/** Leg/frame material options — map these to 3D material names in your model. */
export type LegMaterial = "wood" | "metal" | "chrome" | "black";

/** Module/section selection — for multi-part sofa configurator. */
export type SelectedModule = "base" | "chaise" | "corner" | "ottoman" | null;

/** Defaults for reset. */
export const CONFIGURATOR_DEFAULTS = {
  fabricColor: "#8b7355",
  legMaterial: "wood" as LegMaterial,
  price: 999,
};

/** Base price; leg material can add to it. */
const BASE_PRICE = 999;
const LEG_PRICE_DELTA: Record<LegMaterial, number> = {
  wood: 0,
  metal: 49,
  chrome: 99,
  black: 29,
};

export function computePrice(legMaterial: LegMaterial): number {
  return BASE_PRICE + LEG_PRICE_DELTA[legMaterial];
}

export interface ConfiguratorState {
  fabricColor: string;
  legMaterial: LegMaterial;
  price: number;
  selectedModule: SelectedModule;

  setFabricColor: (color: string) => void;
  setLegMaterial: (material: LegMaterial) => void;
  setPrice: (price: number) => void;
  setSelectedModule: (module: SelectedModule) => void;
  reset: () => void;
}

export const useConfiguratorStore = create<ConfiguratorState>((set) => ({
  fabricColor: CONFIGURATOR_DEFAULTS.fabricColor,
  legMaterial: CONFIGURATOR_DEFAULTS.legMaterial,
  price: computePrice(CONFIGURATOR_DEFAULTS.legMaterial),
  selectedModule: null,

  setFabricColor: (fabricColor) => set({ fabricColor }),
  setLegMaterial: (legMaterial) =>
    set({ legMaterial, price: computePrice(legMaterial) }),
  setPrice: (price) => set({ price }),
  setSelectedModule: (selectedModule) => set({ selectedModule }),
  reset: () =>
    set({
      fabricColor: CONFIGURATOR_DEFAULTS.fabricColor,
      legMaterial: CONFIGURATOR_DEFAULTS.legMaterial,
      price: CONFIGURATOR_DEFAULTS.price,
    }),
}));
