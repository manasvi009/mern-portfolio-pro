import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAdminAuth } from "../context/AdminAuthContext.jsx";

export default function AdminLoginPage() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(credentials);
      toast.success("Welcome back");
      navigate("/admin");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="glass-panel w-full max-w-md rounded-[2rem] p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Secure Admin</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">Portfolio dashboard login</h1>
        <p className="mt-2 text-sm text-slate-400">Use your seeded admin credentials to manage projects, skills, certificates, resume, and profile content.</p>
        <div className="mt-6 space-y-4">
          <input type="email" value={credentials.email} onChange={(event) => setCredentials((current) => ({ ...current, email: event.target.value }))} placeholder="Admin email" className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/60 px-5 py-4 text-sm text-white outline-none" />
          <input type="password" value={credentials.password} onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))} placeholder="Password" className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/60 px-5 py-4 text-sm text-white outline-none" />
        </div>
        <button type="submit" disabled={loading} className="mt-6 w-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950 disabled:opacity-50">{loading ? "Signing in..." : "Login"}</button>
      </form>
    </div>
  );
}
