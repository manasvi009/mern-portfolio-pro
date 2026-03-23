import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading.jsx";

export default function TimelineSection({ timeline }) {
  return (
    <section id="timeline" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Timeline" title="Education, internships, achievements, and professional milestones." description="Structured storytelling helps recruiters quickly understand the trajectory behind the work." />
        <div className="relative ml-4 border-l border-cyan-400/25 pl-8">
          {timeline.map((item, index) => (
            <motion.div key={item._id || `${item.title}-${index}`} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative mb-8 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 last:mb-0">
              <span className="absolute -left-[2.55rem] top-8 h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-400" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{item.type}</p><h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.title}</h3><p className="mt-1 text-sm text-slate-300">{item.organization}</p></div>
                <div className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">{item.duration}</div>
              </div>
              <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
              <p className="mt-3 text-sm text-slate-500">{item.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
