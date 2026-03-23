import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">404</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">Page not found</h1>
      <p className="mt-4 max-w-lg text-slate-400">The page you are looking for does not exist. Return to the portfolio homepage and continue exploring the work.</p>
      <Link to="/" className="mt-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950">Go Home</Link>
    </div>
  );
}
