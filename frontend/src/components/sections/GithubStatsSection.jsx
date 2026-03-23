import SectionHeading from "../common/SectionHeading.jsx";

export default function GithubStatsSection({ profile }) {
  const stats = profile?.githubStats;
  if (!stats?.username) return null;

  return (
    <section id="github-stats" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="GitHub" title="Live GitHub visuals that reinforce activity, consistency, and language depth." description="Useful for recruiters who want a quick signal on public work, commit discipline, and technical breadth." />
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-panel rounded-[2rem] p-4"><img src={stats.overviewImage} alt="GitHub overview" className="w-full rounded-[1.5rem]" /></article>
          <article className="glass-panel rounded-[2rem] p-4"><img src={stats.streakImage} alt="GitHub streak" className="w-full rounded-[1.5rem]" /></article>
        </div>
        <article className="glass-panel mt-6 rounded-[2rem] p-4"><img src={stats.topLangsImage} alt="Top languages" className="w-full rounded-[1.5rem]" /></article>
      </div>
    </section>
  );
}
