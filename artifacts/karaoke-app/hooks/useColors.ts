import { useContext } from "react";
import colors, { ColorTokens } from "@/constants/colors";
import { ThemeContext } from "@/context/ThemeContext";

export function useColors(): ColorTokens & { radius: number } {
  const { scheme } = useContext(ThemeContext);
  const palette = scheme === "dark" ? colors.dark : colors.light;
  return { ...palette, radius: colors.radius };
}
