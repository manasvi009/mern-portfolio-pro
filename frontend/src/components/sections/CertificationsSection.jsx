import { ExternalLink } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function CertificationsSection({ certificates }) {
  return (
    <section id="certifications" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Certifications" title="Dynamic certificates that reinforce credibility, continuous learning, and specialization." description="Useful for recruiters who want fast validation of focused upskilling and technical depth." />
        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((item) => (
            <article key={item._id || item.title} className="glass-panel overflow-hidden rounded-[2rem]">
              <img src={item.imageUrl} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{item.provider}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.summary}</p>
                <div className="mt-5 flex items-center justify-between gap-4"><span className="text-sm text-slate-400">{item.issueDate}</span><a href={item.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">View Credential <ExternalLink size={16} /></a></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
