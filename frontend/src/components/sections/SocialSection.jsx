import IconBadge from "../common/IconBadge.jsx";

export default function SocialSection({ profile }) {
  return (
    <section className="pb-8 pt-2">
      <div className="section-shell grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(profile?.socials || []).map((item) => (
          <a key={item.label} href={item.url} target="_blank" rel="noreferrer" className="glass-panel flex items-center gap-4 rounded-[1.75rem] p-5 transition hover:-translate-y-1 hover:border-cyan-400/40">
            <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><IconBadge name={item.icon} className="h-5 w-5" /></div>
            <div><p className="text-xs uppercase tracking-[0.3em] text-slate-500">Social</p><p className="mt-1 font-semibold text-white">{item.label}</p></div>
          </a>
        ))}
      </div>
    </section>
  );
}
