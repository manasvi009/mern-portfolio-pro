import { Download, FileText } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function ResumeSection({ profile }) {
  return (
    <section id="resume" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading eyebrow="Resume" title="A resume block that is recruiter-friendly and manageable from the admin panel." description="Swap resume assets any time from the dashboard without changing frontend code." />
          <div className="glass-panel rounded-[2rem] p-6">
            <div className="inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><FileText size={22} /></div>
            <h3 className="mt-5 font-display text-2xl font-semibold text-white">{profile?.resume?.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{profile?.resume?.updatedAtLabel}</p>
            <p className="mt-4 text-slate-300">Keep a polished one-page version ready for recruiters and a detailed version for clients or technical interviews.</p>
            <a href={profile?.resume?.fileUrl || "#"} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950">Download Resume <Download size={16} /></a>
          </div>
        </div>
        <div className="glass-panel rounded-[2rem] p-4"><img src={profile?.resume?.previewImage} alt="Resume preview" className="h-full min-h-[360px] w-full rounded-[1.5rem] object-cover" /></div>
      </div>
    </section>
  );
}
