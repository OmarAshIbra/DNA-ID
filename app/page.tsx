// FILE: app/page.tsx
import Link from "next/link"

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="grid md:grid-cols-[2fr,1.5fr] gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold">
            The future of medicine is <span className="text-teal-400">personal & preventive</span>.
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            My Genome ID imagines a world where every citizen in Saudi Arabia has a secure genome profile, a clear risk
            overview, and a personal prevention plan – all in one bilingual app.
          </p>
          <p className="text-slate-400 text-xs md:text-sm">
            This is a design prototype for educational and research purposes only. It does not provide medical
            diagnosis.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 text-sm font-semibold hover:bg-teal-400 transition-colors"
            >
              Open demo dashboard
            </Link>
            <Link
              href="/assistant"
              className="px-4 py-2 rounded-xl border border-slate-600 text-sm hover:border-teal-400 hover:text-teal-300 transition-colors"
            >
              Talk to Genome Assistant
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 shadow-xl">
          <p className="text-xs uppercase tracking-wide text-teal-400 mb-2">Concept features</p>
          <ul className="space-y-2 text-sm text-slate-200">
            <li>• Genome-based risk cards for major conditions</li>
            <li>• Personal health map showing lifetime risk trajectories</li>
            <li>• Lifestyle, screening and medication plan in one view</li>
            <li>• AI Genome Assistant for education and Q&amp;A</li>
            <li>• Consent-first, privacy-aware design</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
