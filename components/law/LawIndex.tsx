// components/law/LawIndex.tsx
// Lists of every DPDP Act section (by chapter) and every DPDP Rule, used on hub pages.
import Link from "next/link";
import {
  ACT_CHAPTERS,
  ACT_SECTIONS,
  PHASE_SHORT,
  RULES,
  ruleHref,
  sectionHref,
} from "@/data/dpdp-law";

const badge = "ml-2 shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-gray-300";

export function ActSectionIndex() {
  return (
    <section id="all-sections" aria-labelledby="all-sections-title" className="mb-16 scroll-mt-28">
      <h2 id="all-sections-title" className="text-2xl font-bold text-white mb-2">
        All 44 sections of the DPDP Act, explained
      </h2>
      <p className="text-gray-300 mb-6">
        Each section has its own page with a sub-section summary, what it means in practice, the DPDP Rules that apply,
        the penalty and FAQs.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {ACT_CHAPTERS.map((ch) => (
          <div key={ch.n} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-base font-semibold text-white">
              Chapter {ch.roman}: {ch.title}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {ACT_SECTIONS.filter((s) => s.chapter === ch.n).map((s) => (
                <li key={s.n} className="flex items-start justify-between text-sm">
                  <Link href={sectionHref(s.n)} className="text-cyan-400 hover:text-cyan-300 underline-offset-2 hover:underline">
                    Section {s.n}: {s.heading}
                  </Link>
                  <span className={badge}>{PHASE_SHORT[s.phase]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-gray-300">
        Looking for the detail behind the sections? Read the{" "}
        <Link href="/dpdp-rules" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
          DPDP Rules 2025, rule by rule
        </Link>
        .
      </p>
    </section>
  );
}

export function RuleList() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {RULES.map((r) => (
        <li key={r.n}>
          <Link
            href={ruleHref(r.n)}
            className="flex h-full items-start justify-between rounded-xl border border-white/15 bg-white/5 p-4 hover:bg-white/10 transition-colors"
          >
            <span>
              <span className="block text-sm font-semibold text-cyan-300">Rule {r.n}</span>
              <span className="block text-sm text-gray-200">{r.heading}</span>
            </span>
            <span className={badge}>{PHASE_SHORT[r.phase]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
