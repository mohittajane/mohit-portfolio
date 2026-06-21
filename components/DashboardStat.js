export default function DashboardStat({ label, value }) {
  return (
    <div className="card p-5 border border-slate-200 bg-slate-50">
      <h3 className="text-3xl font-semibold text-slate-950">{value}</h3>
      <p className="mt-2 text-sm text-slate-600">{label}</p>
    </div>
  )
}
