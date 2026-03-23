import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function CodingProfilesSection({ profile }) {
  return (
    <section id="coding-profiles" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Coding Profiles" title="LeetCode and Codeforces visibility for problem-solving credibility." description="This adds an extra signal for hiring teams that care about algorithmic thinking and steady competitive programming progress." />
        <div className="grid gap-6 md:grid-cols-2">
          {(profile?.codingProfiles || []).map((item) => (
            <article key={item.platform} className="glass-panel rounded-[2rem] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{item.platform}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.username}</h3>
                </div>
                <a href={item.url} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-300/20 p-3 text-cyan-300"><ArrowUpRight size={18} /></a>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4"><p className="text-xs uppercase tracking-[0.3em] text-slate-500">Rating</p><p className="mt-2 text-lg font-semibold text-white">{item.rating}</p></div>
                <div className="rounded-2xl bg-white/5 p-4"><p className="text-xs uppercase tracking-[0.3em] text-slate-500">Progress</p><p className="mt-2 text-lg font-semibold text-white">{item.solved}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
