export default function StatCard({ icon: Icon, label, value, note, tone = "violet" }) {
  const tones = {
    violet: "bg-violet-50 text-violet-600",
    blue: "bg-sky-50 text-sky-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-emerald-50 text-emerald-600",
  };
  return (
    <div className="surface flex items-start justify-between p-5">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-2 font-display text-3xl font-extrabold tracking-tight">{value}</p>
        <p className="mt-2 text-xs text-slate-400">{note}</p>
      </div>
      <span className={`rounded-xl p-3 ${tones[tone]}`}><Icon size={20} /></span>
    </div>
  );
}
