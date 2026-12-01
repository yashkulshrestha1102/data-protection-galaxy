// Per-section preview image for social sharing and AI answers.
import { getSection } from "@/data/dpdp-law";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "DPDP Act 2023 section explained";

export default async function Image({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const s = getSection(section);
  return renderOgImage({
    eyebrow: s ? `DPDP Act 2023 · Section ${s.n}` : "DPDP Act 2023",
    title: s ? s.heading : "Section by section",
    footer: "Explained in plain English · Legal Galaxy",
  });
}
