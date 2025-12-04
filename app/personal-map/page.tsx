// FILE: app/personal-map/page.tsx
const stages = [
  {
    label: "Now (30–35)",
    focus: "Stabilise weight, control metabolic risk.",
    checks: ["Annual blood sugar & lipid panel", "Blood pressure every 6–12 months"],
    goals: ["Lose 5–7% of body weight", "Reach 8,000–10,000 steps/day"],
  },
  {
    label: "Mid-term (35–45)",
    focus: "Prevent progression to diabetes & heart disease.",
    checks: ["Consider coronary risk score every 3–5 years", "Eye and kidney screening if pre-diabetes develops"],
    goals: ["Maintain BMI < 27", "Consistent sleep 7–8h"],
  },
  {
    label: "Long-term (45+)",
    focus: "Detect complications as early as possible.",
    checks: ["More frequent blood sugar tests", "Cardiology review if symptoms or strong family history"],
    goals: ["Stay physically active", "Adherence to medications if started"],
  },
]

export default function PersonalMapPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Personal Health Map</h1>
      <p className="text-sm text-slate-300 max-w-2xl">
        This conceptual map shows how genomic risk, lifestyle and medical follow-up can be distributed across life
        stages. It is not a guideline, but a way to visualise prevention across time.
      </p>

      <div className="relative border-l border-slate-800 ml-4 mt-4 space-y-6">
        {stages.map((s, idx) => (
          <div key={s.label} className="relative pl-6">
            <div className="absolute -left-3 top-1.5 h-3 w-3 rounded-full bg-teal-400" />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <p className="text-xs uppercase tracking-wide text-teal-400">Stage {idx + 1}</p>
              <h2 className="text-lg font-semibold">{s.label}</h2>
              <p className="text-sm text-slate-200 mt-1">{s.focus}</p>
              <div className="grid md:grid-cols-2 gap-4 mt-3 text-sm">
                <div>
                  <p className="text-xs uppercase text-slate-400 mb-1">Suggested checks</p>
                  <ul className="space-y-1 text-slate-200">
                    {s.checks.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase text-slate-400 mb-1">Health goals</p>
                  <ul className="space-y-1 text-slate-200">
                    {s.goals.map((g) => (
                      <li key={g}>• {g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
