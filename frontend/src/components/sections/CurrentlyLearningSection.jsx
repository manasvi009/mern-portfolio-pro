import { BookOpenText } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function CurrentlyLearningSection({ profile }) {
  return (
    <section id="currently-learning" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Currently Learning" title="What I am actively sharpening right now." description="This section shows growth mindset, current technical curiosity, and the topics I am leveling up beyond day-to-day delivery." />
        </div>
        <div className="grid gap-4">
          {(profile?.currentlyLearning || []).map((item) => (
            <article key={item} className="glass-panel flex items-start gap-4 rounded-[1.75rem] p-5">
              <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><BookOpenText size={20} /></div>
              <div>
                <p className="font-semibold text-white">{item}</p>
                <p className="mt-2 text-sm text-slate-400">Focused practice with hands-on implementation and portfolio-ready output.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
