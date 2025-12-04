// FILE: app/risks/page.tsx
import { demoRisks, riskColor } from "@/lib/demoData"

export default function RisksPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Risk Details</h1>
      <p className="text-sm text-slate-300 max-w-2xl">
        Example conditions linked to this fictional profile. In a real system, these would be generated from validated
        genomic and clinical algorithms.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {demoRisks.map((risk) => (
          <article
            key={risk.id}
            className={`rounded-2xl border bg-slate-900/60 p-4 space-y-3 ${riskColor(risk.level)}`}
          >
            <header>
              <h2 className="text-lg font-semibold">{risk.name}</h2>
              <p className="text-xs text-slate-300">{risk.arabicName}</p>
              <p className="mt-1 text-xs text-slate-200">
                Level: <span className="font-semibold">{risk.level}</span>
              </p>
            </header>
            <section className="space-y-2 text-sm text-slate-100">
              <p>
                Genomic data suggests {risk.geneticsImpact.toLowerCase()} genetic influence. Lifestyle has{" "}
                {risk.lifestyleImpact.toLowerCase()} potential to modify risk.
              </p>
              <p className="text-slate-300 text-xs">
                Note: this is a fictional representation. Real risk estimates must be confirmed and explained by a
                clinician.
              </p>
            </section>
          </article>
        ))}
      </div>
    </div>
  )
}
