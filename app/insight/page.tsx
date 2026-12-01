import { Suspense } from "react";
import Link from "next/link";
import { insightsData } from "@/data/insights";
import { JsonLd } from "@/components/seo/JsonLd";
import InsightClient from "./InsightClient";

import { SITE_URL } from "@/lib/constants";
import { ORG_ID } from "@/lib/seo";

export default function InsightPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Data Protection Insights",
    description:
      "In-depth analysis on India's DPDP Act 2023, GDPR and global privacy law.",
    url: `${SITE_URL}/insight`,
    isPartOf: { "@type": "WebSite", name: "Legal Galaxy", url: SITE_URL },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Legal Galaxy", url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: insightsData.length,
      itemListElement: insightsData.map((insight, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/insight/${insight.slug}`,
        name: insight.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Suspense fallback={null}>
        <InsightClient />
      </Suspense>
      {/* Every article as a plain link, server-rendered, so readers and search engines can reach all of them */}
      <section aria-labelledby="all-insights" className="px-4 pb-16">
        <div className="max-w-7xl mx-auto rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 id="all-insights" className="text-xl font-semibold text-white mb-4">
            All {insightsData.length} insights
          </h2>
          <ul className="grid gap-x-8 gap-y-2 md:grid-cols-2">
            {insightsData.map((insight) => (
              <li key={insight.slug} className="text-sm leading-6">
                <Link href={`/insight/${insight.slug}`} className="text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-2">
                  {insight.title}
                </Link>
                <span className="text-gray-400"> · {insight.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}