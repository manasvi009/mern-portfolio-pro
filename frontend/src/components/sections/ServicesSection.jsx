import SectionHeading from "../common/SectionHeading.jsx";
import IconBadge from "../common/IconBadge.jsx";

export default function ServicesSection({ profile }) {
  return (
    <section id="services" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Services" title="Professional services presented with clarity for clients, recruiters, and collaborators." description="A clean overview of the work areas this developer can own end to end." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {(profile?.services || []).map((service) => (
            <article key={service.title} className="glass-panel rounded-[2rem] p-6">
              <div className="inline-flex rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 p-3 text-slate-950"><IconBadge name={service.icon} className="h-5 w-5" /></div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
