export const lightColors = {
  forest: "#183D35",
  gold: "#D5B46A",
  parchment: "#F7F3E9",
  ink: "#242824",
  terracotta: "#A65E45",
  stone: "#EAE5D8",
  muted: "#5B625C",
  white: "#FFFFFF",
  forestTint: "#E7EDE8",
} as const;

export const darkColors = {
  forest: "#B7D9CE",
  gold: "#E7C978",
  parchment: "#171D19",
  ink: "#F3F0E7",
  terracotta: "#D58B72",
  stone: "#39433D",
  muted: "#B5BDB7",
  white: "#242B26",
  forestTint: "#293C34",
} as const;

export type ThemeColors = Record<keyof typeof lightColors, string>;

export const colors = lightColors;

export const spacing = {
  xs: 6,
  sm: 12,
  md: 20,
  lg: 28,
  xl: 40,
  xxl: 64,
} as const;

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const typeScale = {
  label: 10,
  caption: 12,
  body: 15,
  subtitle: 19,
  heading: 26,
  title: 38,
  display: 48,
} as const;

export const breakpoints = {
  navigation: 720,
  homeLayout: 720,
  profileLayout: 820,
} as const;

export const typography = {
  display: "PlayfairDisplay_700Bold",
  displaySemibold: "PlayfairDisplay_600SemiBold",
  displayItalic: "PlayfairDisplay_700Bold_Italic",
  body: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  bodySemibold: "Inter_600SemiBold",
  bodyBold: "Inter_700Bold",
} as const;
