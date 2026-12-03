// data/insight-content/data-protection-board-portal-launch-2026-part10.ts
// Part 10: using a Consent Manager as an individual, the debate over the Board's design, a note on accuracy.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, table, checklist } from "../guide-content/html";

export const DPB_PART_10 = `
<h2 id="using-cm">For individuals: using a Consent Manager</h2>
<p>Once Consent Managers are registered, individuals will be able to use them to give, review and withdraw consent across the Data Fiduciaries onboarded to the platform. Using one is optional.${cite(3, 7)}</p>
${checklist([
  "Choose a provider that appears on the Board's published list",
  "Check which businesses are onboarded before relying on it",
  "Review your consent history and withdraw consents you no longer want",
  "Ask for your records in machine-readable form if you need them",
  "Complain to the Consent Manager first if something goes wrong; complaints to the Board about a Consent Manager's breach of its obligations are available from 13 May 2027",
])}
<p class="lg-source-note">DPDP Act sections 6 and 27 and the First Schedule.${cite(3, 6, 8)}</p>

<h2 id="design-debate">The debate over the Board's design</h2>
<p>The Board's structure has drawn public debate, and provisions setting it up are among those challenged before the Supreme Court.${cite(10, 11)} The key design features are set out below so readers can follow the arguments; this guide takes no position on the challenges.</p>
${table(
  ["Feature", "Provision"],
  [
    ["Established by the Central Government by notification", "Section 18"],
    ["Number of Members notified by the Central Government", "Section 19(1)"],
    ["Selection through committees chaired by senior government officials", "Rule 17"],
    ["Two-year terms with eligibility for re-appointment", "Section 20"],
    ["Required to function as an independent body", "Section 28(1)"],
    ["Appeals to the Appellate Tribunal", "Section 29"],
  ],
  "Design features under discussion"
)}
<p class="lg-source-note">DPDP Act and Rule 17.${cite(3, 13)}</p>

<h2 id="may-2027-board">What changes for the Board on 13 May 2027</h2>
${table(
  ["Before 13 May 2027", "From 13 May 2027"],
  [
    ["Only Consent Manager registration and inquiries into breaches of registration conditions", "The full set of functions under section 27"],
    ["No breach intimations to the Board", "Breach intimation without delay and a detailed report within 72 hours under Rule 7"],
    ["No complaints against Data Fiduciaries", "Complaints after the grievance route is exhausted"],
    ["No penalties against Data Fiduciaries", "Penalties under section 33 and the Schedule"],
    ["No voluntary undertakings", "Undertakings under section 32"],
  ],
  "Board functions before and after 13 May 2027"
)}
<p>Whether the Board can exercise these functions in practice from that date depends on its Chairperson and Members being appointed. The obligations on businesses start on 13 May 2027 either way.${cite(5, 8, 10)}</p>

<h2 id="accuracy-note">A note on accuracy</h2>
<p>The Board's status is changing. This guide reflects official sources and independent trackers as of late November and early December 2026: the portal is live for Consent Manager registration, no Chairperson or Members had been appointed, and the Supreme Court challenges were next listed for 9 December 2026.${cite(2, 9, 10, 11)} Check dpbi.gov.in, the Gazette and PIB for later developments before relying on any status statement.</p>
`;
