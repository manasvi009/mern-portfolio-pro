import { Star } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function TestimonialsSection({ testimonials }) {
  return (
    <section id="testimonials" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Testimonials" title="Third-party trust signals that strengthen the portfolio beyond self-description." description="Social proof matters. These testimonials add confidence around collaboration, delivery, and product quality." />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <article key={item._id || item.name} className="glass-panel rounded-[2rem] p-6">
              <div className="flex items-center gap-4">
                <img src={item.avatarUrl} alt={item.name} className="h-14 w-14 rounded-2xl object-cover" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{item.name}</h3>
                  <p className="text-sm text-slate-400">{item.role} • {item.company}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-1 text-cyan-300">{Array.from({ length: item.rating || 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}</div>
              <p className="mt-4 leading-7 text-slate-300">“{item.quote}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
