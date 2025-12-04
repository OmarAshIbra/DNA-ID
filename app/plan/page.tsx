// FILE: app/plan/page.tsx
export default function PlanPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">My Plan / خطتي الصحية</h1>
      <p className="text-sm text-slate-300 max-w-2xl">
        A conceptual plan combining lifestyle, screening, medication and education. All items here are fictional and for
        demonstration only.
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h2 className="text-lg font-semibold">Lifestyle Plan</h2>
          <ul className="space-y-2 text-sm">
            <li>• Steps: target 8,000 per day, minimum 5 days/week.</li>
            <li>• Exercise: 3–4 sessions/week, 30–40 minutes moderate intensity.</li>
            <li>• Sleep: aim for 7–8 hours nightly with consistent bedtime.</li>
            <li>• Nutrition: Mediterranean-style pattern, limit sugary drinks.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h2 className="text-lg font-semibold">Screening & Medical Follow-up</h2>
          <ul className="space-y-2 text-sm">
            <li>• Annual fasting glucose, HbA1c and lipid panel.</li>
            <li>• Blood pressure: check at least twice per year.</li>
            <li>• Weight & waist circumference: track every 3 months.</li>
            <li>• Doctor review: comprehensive check every 12–24 months.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h2 className="text-lg font-semibold">Medications & Alerts (Concept)</h2>
          <p className="text-sm text-slate-300">
            In a real system, your doctor could mark medications that are recommended or to be avoided based on
            pharmacogenomic results.
          </p>
          <ul className="space-y-2 text-sm">
            <li>• Example: flag “Metformin – suitable if diabetes develops”.</li>
            <li>• Example: highlight gene–drug interaction alerts.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h2 className="text-lg font-semibold">Education & Family Planning</h2>
          <ul className="space-y-2 text-sm">
            <li>• Short articles about each condition and risk factor.</li>
            <li>• Family planning guidance for hereditary disorders.</li>
            <li>• Links to official Saudi guidelines and helplines.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
