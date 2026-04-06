import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "@/context/ThemeContext";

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
  const { setScheme } = useTheme();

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
          const parsed: Settings = { ...DEFAULT_SETTINGS, ...JSON.parse(val) };
          setSettings(parsed);
          if (parsed.themeMode === "light" || parsed.themeMode === "dark") {
            setScheme(parsed.themeMode);
          }
        } catch {}
      }
    });
  }, []);

  const updateSettings = useCallback(
    (partial: Partial<Settings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...partial };
        AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
        if (partial.themeMode === "light" || partial.themeMode === "dark") {
          setScheme(partial.themeMode);
        } else if (partial.themeMode === "system") {
          setScheme(systemScheme === "dark" ? "dark" : "light");
        }
        return next;
      });
    },
    [setScheme, systemScheme]
  );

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
