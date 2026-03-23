import { LogOut } from "lucide-react";
import { useAdminAuth } from "../../context/AdminAuthContext.jsx";

export default function AdminHeader() {
  const { user, logout } = useAdminAuth();
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Admin Dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white">Manage your portfolio content</h1>
        <p className="mt-2 text-sm text-slate-400">Signed in as {user?.email}</p>
      </div>
      <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white"><LogOut size={16} /> Logout</button>
    </div>
  );
}
