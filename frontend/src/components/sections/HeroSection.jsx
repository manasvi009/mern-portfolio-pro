import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";

export default function HeroSection({ profile }) {
  return (
    <section id="hero" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Open to full-time roles</span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              {profile?.developerName}
              <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-300 bg-clip-text text-transparent">{profile?.title}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{profile?.heroDescription}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5">View Projects <ArrowRight size={18} /></a>
            <a href={profile?.resume?.fileUrl || "#"} className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-cyan-300/50 hover:text-cyan-300">Download Resume <Download size={18} /></a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 px-6 py-3 font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200">Contact Me <Mail size={18} /></a>
          </motion.div>
          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">{[{ label: "Years", value: profile?.yearsExperience }, { label: "Projects", value: profile?.projectCount }, { label: "Clients", value: profile?.clientsServed }].map((item) => <div key={item.label} className="glass-panel rounded-3xl p-5"><p className="text-3xl font-bold text-white">{item.value}</p><p className="mt-1 text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p></div>)}</div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-400/30 via-sky-500/20 to-blue-600/25 blur-3xl" />
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-600/10" />
            <img src={profile?.avatarUrl} alt={profile?.developerName} className="relative h-[440px] w-full rounded-[1.5rem] object-cover" />
            <div className="relative mt-5 flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-[#07101f]/70 p-4"><div><p className="text-sm text-slate-400">Current focus</p><p className="font-semibold text-white">Scalable product engineering</p></div><div className="rounded-2xl bg-cyan-400/15 px-4 py-2 text-sm font-medium text-cyan-300">Navy + Cyan UI</div></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
