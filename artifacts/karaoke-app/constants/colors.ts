const colors = {
  light: {
    text: "#1a1a2e",
    tint: "#7c3aed",

    background: "#f8f7ff",
    foreground: "#1a1a2e",

    card: "#ffffff",
    cardForeground: "#1a1a2e",

    primary: "#7c3aed",
    primaryForeground: "#ffffff",

    secondary: "#ede9fe",
    secondaryForeground: "#5b21b6",

    muted: "#f3f0ff",
    mutedForeground: "#6b7280",

    accent: "#8b5cf6",
    accentForeground: "#ffffff",

    destructive: "#ef4444",
    destructiveForeground: "#ffffff",

    border: "#e8e4f3",
    input: "#e8e4f3",

    // Custom karaoke tokens
    midi: "#3b82f6",
    mp3: "#10b981",
    mtv: "#f59e0b",
    favorite: "#ef4444",
    surfaceHighlight: "#f0ebff",
    headerBg: "#7c3aed",
    searchBg: "#ffffff",
    tagBg: "#ede9fe",
    tagText: "#5b21b6",
    sectionHeader: "#f0ebff",
    sectionHeaderText: "#5b21b6",
  },

  dark: {
    text: "#f0eeff",
    tint: "#a78bfa",

    background: "#0f0e1a",
    foreground: "#f0eeff",

    card: "#1a1828",
    cardForeground: "#f0eeff",

    primary: "#8b5cf6",
    primaryForeground: "#ffffff",

    secondary: "#2d2545",
    secondaryForeground: "#c4b5fd",

    muted: "#1e1b2e",
    mutedForeground: "#9ca3af",

    accent: "#7c3aed",
    accentForeground: "#ffffff",

    destructive: "#ef4444",
    destructiveForeground: "#ffffff",

    border: "#2d2545",
    input: "#2d2545",

    // Custom karaoke tokens
    midi: "#60a5fa",
    mp3: "#34d399",
    mtv: "#fbbf24",
    favorite: "#f87171",
    surfaceHighlight: "#1e1b2e",
    headerBg: "#1a1828",
    searchBg: "#1e1b2e",
    tagBg: "#2d2545",
    tagText: "#c4b5fd",
    sectionHeader: "#1a1828",
    sectionHeaderText: "#a78bfa",
  },

  radius: 12,
} as const;

export type ColorTokens = typeof colors.light;
export default colors;
