// components/course/CourseLessonLinks.tsx
// "Learn this in the course" block: internal links from articles to related certificate-course lessons.
import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";
import type { CourseLessonLink } from "@/data/course-links";

export function CourseLessonLinks({ lessons }: { lessons: CourseLessonLink[] }) {
  if (!lessons.length) return null;
  return (
    <section aria-labelledby="course-lessons-heading" className="my-10">
      <h3 id="course-lessons-heading" className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-cyan-400" />
        Learn more in the free DPDPA course
      </h3>
      <p className="text-sm text-gray-300 mb-5">Related lessons from the Legal Galaxy certificate course.</p>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {lessons.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group flex h-full items-start justify-between gap-3 p-4 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 hover:border-cyan-500/40 transition-all"
            >
              <span className="min-w-0">
                <span className="block text-xs text-cyan-300 mb-1">{l.moduleLabel}</span>
                <span className="block text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">{l.title}</span>
              </span>
              <ArrowRight className="w-4 h-4 mt-1 flex-shrink-0 text-gray-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
