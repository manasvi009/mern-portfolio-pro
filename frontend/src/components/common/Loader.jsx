export default function Loader({ label = "Loading portfolio..." }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-cyan-400/30 border-t-cyan-400" />
      <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{label}</p>
    </div>
  );
}
