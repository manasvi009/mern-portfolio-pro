import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading.jsx";
import IconBadge from "../common/IconBadge.jsx";

export default function SkillsSection({ skills }) {
  const grouped = skills.reduce((acc, skill) => {
    acc[skill.category] = [...(acc[skill.category] || []), skill];
    return acc;
  }, {});

  return (
    <section id="skills" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Skills" title="Core technologies across frontend, backend, database, tooling, and deployment." description="Each capability is backed by real-world project work and production-minded implementation patterns." />
        <div className="grid gap-6 xl:grid-cols-2">
          {Object.entries(grouped).map(([category, list]) => (
            <motion.div key={category} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel rounded-[2rem] p-6">
              <div className="mb-6 flex items-center justify-between"><h3 className="font-display text-2xl font-semibold text-white">{category}</h3><span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-300">{list.length} skills</span></div>
              <div className="space-y-4">
                {list.map((skill) => (
                  <div key={skill._id || skill.name} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-2xl bg-gradient-to-br ${skill.accent} p-3 text-slate-950`}><IconBadge name={skill.icon} className="h-5 w-5" /></div>
                        <div><p className="font-semibold text-white">{skill.name}</p><p className="text-sm text-slate-400">Production-ready proficiency</p></div>
                      </div>
                      <span className="text-sm font-semibold text-cyan-300">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className={`h-full rounded-full bg-gradient-to-r ${skill.accent}`} style={{ width: `${skill.level}%` }} /></div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
