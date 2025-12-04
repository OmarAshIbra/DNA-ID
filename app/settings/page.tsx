// FILE: app/settings/page.tsx
export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Settings & Consent</h1>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3 text-sm">
        <h2 className="text-lg font-semibold">Consent & Agreement</h2>
        <p>
          This prototype imagines a consent-first experience where the user clearly understands what the app does and
          does not do.
        </p>
        <ul className="space-y-2">
          <li>• For prevention only – not a medical diagnosis.</li>
          <li>• Always consult a doctor before changing medications.</li>
          <li>• Genomic data is sensitive and handled under strict regulation.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3 text-sm">
        <h2 className="text-lg font-semibold">Notifications & Data</h2>
        <ul className="space-y-2">
          <li>• Daily reminders for actions (steps, meals, check-ups).</li>
          <li>• Annual “Genome review” reminder to revisit risk and plan.</li>
          <li>• Option to contribute de-identified data to research projects with extra consent.</li>
        </ul>
      </section>
    </div>
  )
}
