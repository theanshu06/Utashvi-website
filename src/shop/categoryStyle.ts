/* The look of the picture tile shown when a product has no photo yet.
   Each category gets its own colour, so the shop looks designed instead
   of empty. Change a colour pair here and every card in that category
   changes with it. */

type Style = { from: string; to: string; accent: string };

const STYLES: Record<string, Style> = {
  // ---- stationery store ----
  paper: { from: "#1e3a5f", to: "#0d1b2a", accent: "#7fb3e8" },
  notebook: { from: "#2d2a5e", to: "#14122e", accent: "#9b96e8" },
  pen: { from: "#0f4c4c", to: "#06231f", accent: "#5fd6c4" },
  folder: { from: "#5c3a12", to: "#2a1a06", accent: "#f0b45e" },
  office: { from: "#44265c", to: "#1f0f2b", accent: "#c08ae8" },
  printer: { from: "#124a52", to: "#07212a", accent: "#5ec8d6" },
  computer: { from: "#1b3b6b", to: "#0a1830", accent: "#6fa8f0" },
  cleaning: { from: "#1d4a2b", to: "#0a2213", accent: "#6fd68a" },
  school: { from: "#5c1f3f", to: "#2a0c1c", accent: "#f06fa8" },
  furniture: { from: "#4a3520", to: "#22180d", accent: "#d6a86f" },

  // ---- 99 store ----
  plastic: { from: "#13496b", to: "#07202f", accent: "#66bde8" },
  kitchen: { from: "#5e2415", to: "#2b0f08", accent: "#f08a66" },
  decor: { from: "#4a1f5c", to: "#200b29", accent: "#d68ae8" },
  daily: { from: "#3d4a14", to: "#1a2008", accent: "#c2d66f" },
  storage: { from: "#2b3b4a", to: "#111a22", accent: "#8aa8bd" },
  toys: { from: "#5c143f", to: "#29061c", accent: "#f066b3" },
  festive: { from: "#5c4410", to: "#291e06", accent: "#f0cf5e" },
};

const FALLBACK: Style = { from: "#2a2a2a", to: "#121212", accent: "#9e9e9e" };

export const styleForIcon = (iconKey: string | undefined): Style =>
  (iconKey && STYLES[iconKey]) || FALLBACK;
