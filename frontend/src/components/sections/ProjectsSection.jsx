import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function ProjectsSection({ projects, categories }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const filteredProjects = useMemo(() => projects.filter((project) => {
    const categoryMatch = activeCategory === "All" || project.category === activeCategory;
    const queryText = `${project.title} ${project.description} ${project.techStack.join(" ")}`.toLowerCase();
    return categoryMatch && queryText.includes(query.toLowerCase());
  }), [activeCategory, projects, query]);

  return (
    <section id="projects" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Projects" title="Dynamic portfolio projects powered by the backend and ready for admin updates." description="Search, filter, and explore real project cards that can be managed from the admin dashboard." />
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">{(categories || ["All"]).map((category) => <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeCategory === category ? "bg-cyan-400 text-slate-950" : "border border-white/10 bg-white/5 text-slate-200"}`}>{category}</button>)}</div>
          <label className="flex max-w-sm items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-slate-300"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search project, stack, category..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" /></label>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <motion.article key={project._id || project.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/60 shadow-panel transition hover:-translate-y-1">
              <div className="relative h-56 overflow-hidden"><img src={project.imageUrl} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" /><span className="absolute left-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-300">{project.category}</span></div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{project.description}</p>
                <div className="mb-5 mt-4 flex flex-wrap gap-2">{project.techStack.map((item) => <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{item}</span>)}</div>
                <div className="flex gap-3">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-300"><Github size={16} /> GitHub</a>
                  <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">Details <ExternalLink size={16} /></button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedProject ? <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"><motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-slate-950 p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{selectedProject.category}</p><h3 className="mt-2 font-display text-3xl font-semibold text-white">{selectedProject.title}</h3></div><button type="button" onClick={() => setSelectedProject(null)} className="rounded-full border border-white/10 p-2 text-slate-300"><X size={18} /></button></div><img src={selectedProject.imageUrl} alt={selectedProject.title} className="mb-6 h-72 w-full rounded-[1.5rem] object-cover" /><p className="text-base leading-7 text-slate-300">{selectedProject.longDescription}</p><div className="mt-6 grid gap-4 md:grid-cols-3">{selectedProject.metrics?.map((metric) => <div key={metric} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">{metric}</div>)}</div><div className="mt-6 flex flex-wrap gap-2">{selectedProject.techStack.map((item) => <span key={item} className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">{item}</span>)}</div><div className="mt-8 flex flex-wrap gap-4"><a href={selectedProject.liveUrl} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 font-semibold text-slate-950">Live Demo</a><a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-5 py-3 font-semibold text-white">Source Code</a></div></motion.div></motion.div> : null}
      </AnimatePresence>
    </section>
  );
}
