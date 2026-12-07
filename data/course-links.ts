// data/course-links.ts
// Related certificate-course lessons shown at the end of insights and guides.
// Only links are added; article text is unchanged. Pairs are [moduleId, lessonId].
import { fullModulesData } from "@/data/modules";

export interface CourseLessonLink {
  href: string;
  title: string;
  moduleLabel: string;
}

const MAP: Record<string, [number, number][]> = {
  // ----- insights -----
  "global-data-protection-laws": [[18, 1], [18, 3], [18, 4], [18, 7], [18, 8], [18, 9], [18, 10], [18, 11]],
  "gdpr-compliance-guide": [[18, 1], [2, 7], [18, 5], [18, 14]],
  "cross-border-data-transfer": [[18, 4], [18, 5], [18, 14]],
  "data-subject-rights-guide": [[6, 3], [6, 8], [6, 12], [6, 13], [6, 14]],
  "grievance-officer-dpo-india": [[6, 3], [6, 8], [6, 14]],
  "significant-data-fiduciary-readiness": [[8, 8], [13, 10]],
  "dpdp-act-director-liability": [[8, 8], [10, 3], [9, 9]],
  "data-protection-board-portal-launch-2026": [[9, 9], [10, 3]],
  "data-breach-response-dpdp": [[15, 4], [12, 1], [12, 3], [12, 4]],
  "data-processing-agreement-dpdp": [[16, 3], [4, 10]],
  "saas-data-fiduciary-or-processor": [[4, 10], [16, 3]],
  "ropa-under-dpdp-act": [[13, 10]],
  "dpdp-compliance-guide": [[13, 10], [12, 1], [12, 2]],
  "it-act-spdi-rules-to-dpdp-act": [[12, 1], [12, 2], [12, 3], [12, 4]],
  "ai-and-data-protection": [[1, 8]],
  "dpdp-compliance-startups-smes": [[1, 2], [16, 3]],
  "sector-specific-data-protection": [[12, 4], [1, 2]],
  // ----- guides -----
  "dpdpa-2023-complete-guide": [[1, 2], [1, 8], [4, 10], [6, 3], [10, 3], [9, 9]],
  "gdpr-essentials-indian-companies": [[18, 1], [2, 7], [18, 11], [18, 5]],
  "gdpr-vs-dpdpa": [[18, 13], [18, 1], [2, 7]],
  "ccpa-cpra-overview": [[18, 2], [18, 13]],
  "cross-border-data-transfer-guide": [[18, 4], [18, 5], [18, 14], [18, 11]],
  "dpo-handbook": [[6, 3], [8, 8], [10, 3], [9, 9]],
  "dpia-guide": [[8, 8], [12, 3], [13, 10]],
};

/** Guides share some slugs with insights; prefix lets a guide use its own list. */
export function getCourseLessons(slug: string, kind: "insight" | "guide" = "insight"): CourseLessonLink[] {
  const key = kind === "guide" && MAP[`${slug}-guide`] ? `${slug}-guide` : slug;
  const pairs = MAP[key] ?? [];
  const out: CourseLessonLink[] = [];
  for (const [moduleId, lessonId] of pairs) {
    const mod = fullModulesData.find((m) => m.id === moduleId);
    if (!mod) continue;
    for (const chapter of mod.chapters) {
      const lesson = chapter.lessons.find((l) => l.id === lessonId);
      if (lesson) {
        out.push({
          href: `/certificate-course/${moduleId}/lesson/${lessonId}`,
          title: lesson.title,
          moduleLabel: `Module ${moduleId}: ${mod.title}`,
        });
        break;
      }
    }
  }
  return out;
}
