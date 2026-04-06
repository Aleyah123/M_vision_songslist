import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Appearance, useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeMode = "system" | "light" | "dark";
export type ColorTheme = "purple" | "blue" | "green" | "orange" | "pink";

interface Settings {
  themeMode: ThemeMode;
  colorTheme: ColorTheme;
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (partial: Partial<Settings>) => void;
  effectiveScheme: "light" | "dark";
}

const SETTINGS_KEY = "@karaoke_settings";

const DEFAULT_SETTINGS: Settings = {
  themeMode: "system",
  colorTheme: "purple",
};

export const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const systemScheme = useColorScheme();

  const effectiveScheme: "light" | "dark" =
    settings.themeMode === "light"
      ? "light"
      : settings.themeMode === "dark"
      ? "dark"
      : (systemScheme ?? "light");

  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_KEY).then((val) => {
      if (val) {
        try {
          const parsed = { ...DEFAULT_SETTINGS, ...JSON.parse(val) };
          setSettings(parsed);
          if (parsed.themeMode !== "system") {
            Appearance.setColorScheme(parsed.themeMode);
          } else {
            Appearance.setColorScheme(null);
          }
        } catch {}
      }
    });
  }, []);

  const updateSettings = useCallback((partial: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      if (partial.themeMode !== undefined) {
        if (partial.themeMode === "light" || partial.themeMode === "dark") {
          Appearance.setColorScheme(partial.themeMode);
        } else {
          Appearance.setColorScheme(null);
        }
      }
      return next;
    });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, effectiveScheme }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
