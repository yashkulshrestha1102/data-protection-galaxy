// components/seo/SourceNote.tsx
// Shown under each topic page heading:
//   1. "Key facts" — a short summary answer engines can quote,
//   2. the official source line (Act + Rules),
//   3. "Related reading" — internal links that help Google find and rank
//      the guides, insights and case studies on the same topic.
import Link from "next/link";
import { FileText } from "lucide-react";
import { OFFICIAL_SOURCES } from "@/lib/seo";
import { TOPIC_EXTRAS, type TopicKey } from "@/lib/topic-links";

export function SourceNote({ section, topic }: { section?: string; topic?: TopicKey }) {
  const extras = topic ? TOPIC_EXTRAS[topic] : undefined;

  return (
    <>
      {extras && (
        <aside
          aria-label="Key facts"
          className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 text-left"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300">Key facts</p>
          <ul className="mt-2.5 grid gap-x-6 gap-y-1.5 text-sm leading-6 text-gray-200 sm:grid-cols-2">
            {extras.facts.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400">
        <FileText className="w-4 h-4 text-cyan-400" aria-hidden="true" />
        <span>Official source{section ? ` (${section})` : ""}:</span>
        <a
          href={OFFICIAL_SOURCES.act.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
        >
          {OFFICIAL_SOURCES.act.label}
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={OFFICIAL_SOURCES.rules.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
        >
          {OFFICIAL_SOURCES.rules.label}
        </a>
      </p>

      {extras && (
        <nav aria-label="Related reading" className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400">
          <span>Related reading:</span>
          {extras.related.map((r, i) => (
            <span key={r.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">·</span>}
              <Link href={r.href} className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                {r.title}
              </Link>
            </span>
          ))}
        </nav>
      )}
    </>
  );
}
