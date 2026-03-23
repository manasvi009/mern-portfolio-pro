/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  safelist: [
    "from-cyan-400", "to-blue-600",
    "from-sky-400", "to-cyan-600",
    "from-amber-400", "to-orange-600",
    "from-emerald-400", "to-green-600",
    "from-lime-400", "to-emerald-600",
    "from-green-400", "to-teal-600",
    "from-slate-400", "to-slate-700",
    "from-orange-400", "to-rose-500",
    "from-violet-400", "to-fuchsia-600",
    "from-indigo-400", "to-violet-600"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 80px rgba(56, 189, 248, 0.25)",
        panel: "0 20px 60px rgba(15, 23, 42, 0.18)"
      },
      colors: {
        base: {
          950: "#050816",
          900: "#0b1120",
          800: "#131c31"
        }
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
