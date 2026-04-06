import { useColorScheme } from "react-native";
import colors, { ColorTokens } from "@/constants/colors";

export function useColors(): ColorTokens & { radius: number } {
  const scheme = useColorScheme();
  const palette = scheme === "dark" ? colors.dark : colors.light;
  return { ...palette, radius: colors.radius };
}
