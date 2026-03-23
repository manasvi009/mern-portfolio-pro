export default function Footer({ profile }) {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-white">{profile?.developerName || "Developer Portfolio"}</p>
          <p className="mt-1 max-w-xl">Modern MERN stack portfolio built to showcase projects, skills, career story, and recruiter-ready contact paths.</p>
        </div>
        <div className="text-left md:text-right">
          <p>Designed for recruiters, clients, and hiring teams.</p>
          <p className="mt-1">Built with React, Node.js, Express, MongoDB, Tailwind CSS, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
