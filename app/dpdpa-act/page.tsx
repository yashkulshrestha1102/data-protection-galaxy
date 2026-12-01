// app/dpdpa-act/page.tsx
// The section index lives on /provisions (the existing chapter-wise hub), so this path points there.
import { permanentRedirect } from "next/navigation";

export default function DpdpaActIndex() {
  permanentRedirect("/provisions#all-sections");
}
