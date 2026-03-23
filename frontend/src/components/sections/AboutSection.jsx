import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading.jsx";

export default function AboutSection({ profile }) {
  return (
    <section id="about" className="py-20">
      <div className="section-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading eyebrow="About" title="A developer story with product thinking and technical depth." description={profile?.tagline} />
          <div className="space-y-5 text-slate-300">
            <p>{profile?.about}</p>
            <p>{profile?.careerGoal}</p>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel rounded-[2rem] p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Career Snapshot</p>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">{(profile?.highlights || []).map((item) => <li key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">{item}</li>)}</ul>
          </div>
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Education</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">{(profile?.education || []).map((item) => <li key={item} className="rounded-2xl bg-slate-900/60 p-4">{item}</li>)}</ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
