import { useContext } from "react";
import { useColorScheme } from "react-native";
import colors, { ColorTokens } from "@/constants/colors";
import { SettingsContext } from "@/context/SettingsContext";

export function useColors(): ColorTokens & { radius: number } {
  const settings = useContext(SettingsContext);
  const systemScheme = useColorScheme();
  const effectiveScheme =
    settings?.effectiveScheme ?? (systemScheme === "dark" ? "dark" : "light");
  const palette = effectiveScheme === "dark" ? colors.dark : colors.light;
  return { ...palette, radius: colors.radius };
}
