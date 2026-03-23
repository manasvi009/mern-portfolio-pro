import { ArrowUpRight, Clock3 } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function BlogSection({ blogPosts }) {
  return (
    <section id="blog" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Blog" title="A writing section that signals communication skill and technical clarity." description="Sharing process, architecture, and UI thinking makes the portfolio feel more senior and more memorable." />
        <div className="grid gap-6 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post._id || post.slug} className="glass-panel overflow-hidden rounded-[2rem]">
              <img src={post.coverImage} alt={post.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-cyan-300"><span>{post.category}</span><span className="flex items-center gap-2 text-slate-400"><Clock3 size={14} /> {post.readTime}</span></div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between gap-4"><span className="text-sm text-slate-400">{post.publishedAt}</span><a href={post.articleUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">Read article <ArrowUpRight size={16} /></a></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
