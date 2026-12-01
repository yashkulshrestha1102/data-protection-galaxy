// Per-rule preview image for social sharing and AI answers.
import { getRule } from "@/data/dpdp-law";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "DPDP Rules 2025 explained";

export default async function Image({ params }: { params: Promise<{ rule: string }> }) {
  const { rule } = await params;
  const r = getRule(rule);
  return renderOgImage({
    eyebrow: r ? `DPDP Rules 2025 · Rule ${r.n}` : "DPDP Rules 2025",
    title: r ? r.heading : "Rule by rule",
    footer: "Explained in plain English · Legal Galaxy",
  });
}
