import { useState, memo } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { Sun, Moon, ChevronDown, ChevronUp } from "lucide-react";

export const ThemePicker = memo(function ThemePicker() {
  const { theme, setTheme, themes, mode, toggleMode } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-slate-800/80 pt-4 space-y-3">
      <button onClick={() => setOpen(o => !o)} className="flex items-center justify-between w-full">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Theme</span>
        {open ? <ChevronUp size={14} className="text-slate-500" /> : <ChevronDown size={14} className="text-slate-500" />}
      </button>

      {open && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleMode}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all"
              title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            >
              {mode === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              {mode === "dark" ? "Light" : "Dark"}
            </button>
            <span className="text-[9px] text-slate-500 font-semibold">{mode === "dark" ? "Dark" : "Light"} Mode</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {themes.map(t => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                  theme === t.id ? "scale-125 border-white shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                }`}
                style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                title={t.label}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
