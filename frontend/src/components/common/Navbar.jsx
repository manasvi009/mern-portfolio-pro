import { Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "github-stats", label: "Stats" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" }
];

export default function Navbar({ activeId }) {
  const [open, setOpen] = useState(false);
  const navLinks = useMemo(() => links, []);
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-300/10 bg-[#07101f]/80 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-6">
        <button onClick={() => scrollToSection("hero")} className="font-display text-lg font-bold tracking-[0.25em] text-white">AARAV<span className="text-cyan-300">.DEV</span></button>
        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => <button key={link.id} onClick={() => scrollToSection(link.id)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeId === link.id ? "bg-cyan-400/15 text-cyan-300" : "text-slate-300 hover:text-white"}`}>{link.label}</button>)}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="#contact" className="hidden rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 lg:inline-flex">Hire Me</a>
          <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white lg:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open ? <div className="section-shell pb-5 lg:hidden"><div className="glass-panel rounded-3xl p-4">{navLinks.map((link) => <button key={link.id} onClick={() => scrollToSection(link.id)} className="block w-full rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-200 hover:bg-white/5">{link.label}</button>)}</div></div> : null}
    </header>
  );
}
