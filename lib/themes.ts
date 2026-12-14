// Color themes. The site uses the one named in content/site.yaml.
export const themes = {
  blue: { navy: "#103b60", accent: "#d18a29", cream: "#fffaf0", sky: "#eaf6fb" },
  sage: { navy: "#315c4c", accent: "#b47b43", cream: "#fbfaf2", sky: "#eaf4e8" },
  maroon: { navy: "#783d4a", accent: "#c58b38", cream: "#fff8f3", sky: "#f9e8e5" },
  purple: { navy: "#4c4078", accent: "#c19a42", cream: "#faf8ff", sky: "#eeeafb" },
  teal: { navy: "#12666a", accent: "#db8a55", cream: "#f7fcfa", sky: "#e5f6f4" },
} as const;
export type ThemeName = keyof typeof themes;
