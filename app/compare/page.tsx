// app/compare/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Scale, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Compare Global Data Protection Laws",
  description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws: consent, penalties and data subject rights side by side.",
  alternates: { canonical: "/compare" },
  openGraph: {
    type: "website",
    title: "Compare Global Data Protection Laws | Legal Galaxy",
    description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws: consent, penalties and data subject rights side by side.",
    url: "/compare",
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Compare Global Data Protection Laws" }],
  },
  twitter: { card: "summary_large_image", title: "Compare Global Data Protection Laws", description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws: consent, penalties and data subject rights side by side.", images: ["/images/og-cover.jpg"] },
};

// Summary rows for the at-a-glance table (keep facts short and checked).
const AT_A_GLANCE: string[][] = [
  ["In force", "Act 2023; DPDP Rules 2025 apply in phases to May 2027", "Since 25 May 2018", "CCPA 2020; CPRA amendments from 2023", "Since 1 November 2021"],
  ["Main legal ground", "Consent or listed legitimate uses", "Six lawful bases, incl. legitimate interests", "Notice and opt-out (opt-in for minors under 16)", "Consent, plus other listed bases"],
  ["Children", "Under 18; verifiable parental consent", "Under 16 for online services (Member States may lower to 13)", "Opt-in for sale or sharing under 16", "Under 14: guardian consent; treated as sensitive"],
  ["Breach reporting", "Every breach to the Board and affected people; detailed report in 72 hours", "Regulator within 72 hours if risk; people if high risk", "State breach-notification law applies", "Notify regulator and individuals promptly"],
  ["Cross-border transfers", "Allowed unless the country is restricted", "Restricted unless adequacy, SCCs, BCRs or derogation", "No transfer restriction", "Security assessment, standard contract or certification"],
  ["Maximum penalty", "₹250 crore per instance", "€20 million or 4% of worldwide turnover", "US$2,663 / US$7,988 per violation (from 2025)", "RMB 50 million or 5% of prior-year turnover"],
];

const comparisons = [
  {
    title: "DPDPA vs GDPR",
    desc: "Compare India's DPDP Act 2023 with the EU's GDPR. Understand differences in scope, consent, rights, and penalties.",
    href: "/compare/dpdpa-vs-gdpr",
    tag: "Most Popular"
  },
  {
    title: "DPDPA vs CCPA / CPRA",
    desc: "Compare India's DPDP Act with California's consumer privacy law.",
    href: "/compare/dpdpa-vs-ccpa",
    tag: "US Laws"
  },
  {
    title: "DPDPA vs PIPL (China)",
    desc: "Compare India's data protection law with China's strict data localisation framework.",
    href: "/compare/dpdpa-vs-pipl",
    tag: "Asia"
  }
];

export default function CompareHubPage() {
  return (
    <main className="min-h-screen text-white px-4 pt-28 md:pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-xs font-medium text-blue-300 mb-4">
            <Scale className="w-3 h-3" /> Global Comparisons
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Compare Privacy Laws</h1>
          <p className="text-lg text-gray-300">
            Understand the key differences between India's DPDP Act and other global data protection frameworks.
          </p>
        </div>

        <div className="grid gap-4">
          {comparisons.map((comp, i) => (
            <Link 
              key={i} 
              href={comp.href}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {comp.title}
                  </h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {comp.tag}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{comp.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>

        {/* At-a-glance comparison: gives the hub real content and a quotable summary */}
        <section aria-labelledby="at-a-glance" className="mt-14">
          <h2 id="at-a-glance" className="text-2xl font-bold text-white">The four laws at a glance</h2>
          <p className="mt-2 text-sm text-gray-400">
            A short summary. Open each comparison for the detail, or read the{" "}
            <Link href="/resources/guides/gdpr-vs-dpdpa" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">GDPR vs DPDPA guide</Link>
            {" "}and the{" "}
            <Link href="/resources/guides/ccpa-cpra-overview" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">CCPA/CPRA overview</Link>.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-white/5 text-gray-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Topic</th>
                  <th scope="col" className="px-4 py-3 font-semibold">India — DPDP Act 2023</th>
                  <th scope="col" className="px-4 py-3 font-semibold">EU — GDPR</th>
                  <th scope="col" className="px-4 py-3 font-semibold">California — CCPA/CPRA</th>
                  <th scope="col" className="px-4 py-3 font-semibold">China — PIPL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {AT_A_GLANCE.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="px-4 py-3 font-semibold text-white align-top">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="px-4 py-3 align-top">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Looking for another country? Explore{" "}
            <Link href="/map" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">90+ countries on the privacy map</Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
