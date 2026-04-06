import React, { createContext, useContext, useState } from "react";
import { useColorScheme } from "react-native";

interface ThemeContextType {
  scheme: "light" | "dark";
  setScheme: (s: "light" | "dark") => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  scheme: "light",
  setScheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [override, setOverride] = useState<"light" | "dark" | null>(null);
  const scheme = override ?? (system === "dark" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ scheme, setScheme: setOverride }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
