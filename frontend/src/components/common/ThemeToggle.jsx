import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "../../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === "dark" ? SunMedium : MoonStar;
  return (
    <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300" aria-label="Toggle color theme">
      <Icon size={18} />
    </button>
  );
}
