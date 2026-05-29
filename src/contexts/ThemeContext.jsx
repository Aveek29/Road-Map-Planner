import { createContext, useContext, useState, useEffect } from "react";

const themes = [
  { id: "ocean", label: "Ocean", from: "#22d3ee", to: "#6366f1", via: "#a78bfa", color: "#22d3ee" },
  { id: "sunset", label: "Sunset", from: "#f97316", to: "#ef4444", via: "#f59e0b", color: "#fb923c" },
  { id: "forest", label: "Forest", from: "#34d399", to: "#059669", via: "#10b981", color: "#34d399" },
  { id: "aurora", label: "Aurora", from: "#c084fc", to: "#6366f1", via: "#818cf8", color: "#a78bfa" },
  { id: "ruby", label: "Ruby", from: "#f43f5e", to: "#e11d48", via: "#fb7185", color: "#f43f5e" },
  { id: "amber", label: "Amber", from: "#f59e0b", to: "#d97706", via: "#fbbf24", color: "#f59e0b" },
  { id: "sky", label: "Sky", from: "#0ea5e9", to: "#0284c7", via: "#38bdf8", color: "#0ea5e9" },
  { id: "lime", label: "Lime", from: "#84cc16", to: "#65a30d", via: "#a3e635", color: "#84cc16" },
  { id: "rose", label: "Rose", from: "#f472b6", to: "#db2777", via: "#f9a8d4", color: "#f472b6" },
  { id: "violet", label: "Violet", from: "#8b5cf6", to: "#6d28d9", via: "#a78bfa", color: "#8b5cf6" },
  { id: "teal", label: "Teal", from: "#14b8a6", to: "#0d9488", via: "#2dd4bf", color: "#14b8a6" },
  { id: "coral", label: "Coral", from: "#fb7185", to: "#e11d48", via: "#fda4af", color: "#fb7185" },
  { id: "cyan", label: "Cyan", from: "#06b6d4", to: "#0891b2", via: "#22d3ee", color: "#06b6d4" },
  { id: "emerald", label: "Emerald", from: "#10b981", to: "#047857", via: "#34d399", color: "#10b981" },
  { id: "indigo", label: "Indigo", from: "#6366f1", to: "#4338ca", via: "#818cf8", color: "#6366f1" },
  { id: "gold", label: "Gold", from: "#eab308", to: "#ca8a04", via: "#facc15", color: "#eab308" },
  { id: "mono", label: "Mono", from: "#94a3b8", to: "#64748b", via: "#cbd5e1", color: "#94a3b8" },
];

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("cp-theme") || "ocean";
  });
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("cp-mode") || "dark";
  });

  const toggleMode = () => setMode(m => m === "dark" ? "light" : "dark");

  useEffect(() => {
    localStorage.setItem("cp-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("cp-mode", mode);
    document.documentElement.setAttribute("data-mode", mode);
  }, [mode]);

  const current = themes.find(t => t.id === theme) || themes[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes, current, mode, setMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
