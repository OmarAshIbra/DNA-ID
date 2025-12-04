// FILE: app/dashboard/page.tsx
import { demoUser, demoRisks, todayActions, riskColor } from "@/lib/demoData"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 md:p-6 grid gap-4 md:grid-cols-[2fr,1.4fr]">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-teal-400">Saudi Genome 2040 – Demo Profile</p>
          <h1 className="text-2xl font-semibold">{demoUser.name}</h1>
          <p className="text-sm text-slate-300">
            Age {demoUser.age}, {demoUser.sex} • Genome ID:{" "}
            <span className="font-mono text-teal-300">{demoUser.id}</span>
          </p>
          <p className="text-xs text-slate-400">This is fictional data for demonstration only.</p>
          <div className="flex flex-wrap gap-2 pt-2 text-xs">
            <span className="px-2 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40">
              Report Ready
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              Preventive mode / وضع وقائي
            </span>
          </div>
        </div>
        <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-3">
          <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">Today&apos;s Actions</p>
          <ul className="space-y-2 text-sm">
            {todayActions.map((a) => (
              <li key={a} className="flex items-center gap-2 text-slate-200 bg-slate-900/80 rounded-xl px-3 py-2">
                <span className="text-teal-400">•</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 flex justify-end">
            <Link href="/plan" className="text-xs text-teal-300 hover:text-teal-200">
              View full plan →
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-lg font-semibold">Risk Overview / نظرة عامة على الخطورة</h2>
          <Link href="/risks" className="text-xs text-slate-300 hover:text-teal-300">
            See all details →
          </Link>
        </div>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-3">
          {demoRisks.map((risk) => (
            <div key={risk.id} className={`rounded-2xl border px-3 py-3 bg-slate-900/70 ${riskColor(risk.level)}`}>
              <p className="text-xs uppercase tracking-wide text-slate-300">{risk.name}</p>
              <p className="text-[11px] text-slate-400">{risk.arabicName}</p>
              <p className="mt-2 text-sm font-semibold">Level: {risk.level}</p>
              <p className="mt-1 text-[11px] text-slate-300">
                Genetics: {risk.geneticsImpact} • Lifestyle: {risk.lifestyleImpact}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
