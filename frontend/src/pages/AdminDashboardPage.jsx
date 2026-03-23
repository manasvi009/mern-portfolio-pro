import { useEffect, useState } from "react";
import Loader from "../components/common/Loader.jsx";
import AdminHeader from "../components/admin/AdminHeader.jsx";
import ProfileManager from "../components/admin/ProfileManager.jsx";
import CollectionManager from "../components/admin/CollectionManager.jsx";
import { fetchDashboard } from "../services/api.js";

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "timeline", label: "Timeline" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blogPosts", label: "Blog" },
  { id: "messages", label: "Messages" }
];

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);
    try { setDashboard(await fetchDashboard()); } finally { setLoading(false); }
  };

  useEffect(() => { loadDashboard(); }, []);
  if (loading) return <div className="p-8"><Loader label="Loading dashboard..." /></div>;

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <AdminHeader />
        <div className="mb-6 flex flex-wrap gap-3">{tabs.map((tab) => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${activeTab === tab.id ? "bg-cyan-400 text-slate-950" : "border border-white/10 bg-white/5 text-slate-200"}`}>{tab.label}</button>)}</div>
        {activeTab === "profile" ? <ProfileManager profile={dashboard.profile} refresh={loadDashboard} /> : null}
        {activeTab === "projects" ? <CollectionManager collection="projects" items={dashboard.projects} refresh={loadDashboard} /> : null}
        {activeTab === "skills" ? <CollectionManager collection="skills" items={dashboard.skills} refresh={loadDashboard} /> : null}
        {activeTab === "certificates" ? <CollectionManager collection="certificates" items={dashboard.certificates} refresh={loadDashboard} /> : null}
        {activeTab === "timeline" ? <CollectionManager collection="timeline" items={dashboard.timeline} refresh={loadDashboard} /> : null}
        {activeTab === "testimonials" ? <CollectionManager collection="testimonials" items={dashboard.testimonials} refresh={loadDashboard} /> : null}
        {activeTab === "blogPosts" ? <CollectionManager collection="blogPosts" items={dashboard.blogPosts} refresh={loadDashboard} /> : null}
        {activeTab === "messages" ? <div className="grid gap-4">{dashboard.messages.map((message) => <article key={message._id} className="rounded-[1.75rem] border border-white/10 bg-slate-900/60 p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-display text-2xl font-semibold text-white">{message.subject}</h3><p className="mt-1 text-sm text-slate-400">{message.name} • {message.email}</p></div><span className="rounded-full bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-300">{message.status}</span></div><p className="mt-4 text-slate-300">{message.message}</p></article>)}</div> : null}
      </div>
    </div>
  );
}
