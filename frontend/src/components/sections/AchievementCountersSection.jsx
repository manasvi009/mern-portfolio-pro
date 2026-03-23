import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading.jsx";

export default function AchievementCountersSection({ profile }) {
  return (
    <section id="achievement-counters" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Achievements" title="Numbers that quickly communicate momentum, consistency, and engineering output." description="These counters help recruiters understand impact at a glance before they dive into deeper case studies." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {(profile?.achievementCounters || []).map((item) => (
            <motion.article key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel rounded-[2rem] p-6 text-center">
              <p className="font-display text-5xl font-bold text-cyan-300">{item.value}{item.suffix}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
