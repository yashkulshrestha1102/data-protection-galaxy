// data/guide-content/gdpr-essentials-indian-companies-part7.ts
// Part 7: turning the casebook into controls — a case-to-control matrix, role-specific actions, and a watch list of
// developments to track.
// Source numbers follow the main file (see part 2 header; 22 EU Digital Omnibus).
import { cite, callout, table, checklist } from "./html";

export const GDPRE_PART_7 = `
<h2 id="case-control-matrix">From cases to controls: a matrix for Indian companies</h2>
<p>A casebook is only useful if it changes what teams do. The matrix below links each decision to a control, the team that usually owns it in an Indian company, and the evidence a client or regulator would expect.</p>
${table(
  ["Decision", "Control", "Owner", "Evidence"],
  [
    ["Breyer; EDPS v SRB", "Classify identifiers and pseudonymised data; document re-identification analysis", "Data / engineering", "Data classification register; re-identification memo per dataset"],
    ["Fashion ID; Wirtschaftsakademie", "Inventory third-party tags, SDKs and plug-ins; set joint-control terms", "Product / marketing", "Tag inventory; Article 26 arrangements"],
    ["Planet49; Orange Romania", "Consent design without pre-ticked boxes; equal refuse option; cookie durations shown", "Product / UX", "Screenshots and consent logs per release"],
    ["Meta v Bundeskartellamt; Tennis Federation; LinkedIn", "Lawful basis per purpose with necessity and balancing analysis", "Legal / DPO", "Lawful basis register; legitimate interests assessments"],
    ["Lindenapotheke", "Flag product categories whose orders reveal health data", "Product / legal", "Category list; Article 9 condition recorded"],
    ["SCHUFA; Dun & Bradstreet", "Article 22 assessment for scoring features; explanation outputs; human review", "Data science / legal", "ADM register; explanation templates; review logs"],
    ["RW v Österreichische Post; C-487/21; FT v DW", "Access request process naming recipients, providing copies, free first copy", "Support / DPO", "Request logs; response samples; disclosure logs"],
    ["Österreichische Post (damages); C-340/21", "Security evidence pack proving appropriateness of measures", "Security", "Risk assessments, test reports, control evidence"],
    ["Deutsche Wohnen; ILVA", "Board-level governance and documented care; group-wide exposure analysis", "Board / compliance", "Board minutes; group privacy policy; fine exposure memo"],
    ["Schrems II; Meta €1.2bn; Uber; TikTok; Bindl", "Transfer mapping including remote access; SCCs and assessments; sub-processor transfer tools", "Legal / procurement", "Transfer register; India law annex; sub-processor list"],
    ["Meta €251m", "Breach notification template and breach register; privacy by design reviews", "Security / product", "Notification records; breach register; design review records"],
  ],
  "Case-to-control matrix"
)}

<h2 id="by-business-model">Priorities by business model</h2>
${table(
  ["Business model", "Cases to read first", "First three actions"],
  [
    ["IT and BPO services for EU clients (processor)", "Schrems II, TikTok, C-340/21, access right cases", "Remote access mapping; India law annex; security evidence pack"],
    ["SaaS sold to EU businesses", "EDPS v SRB, SCHUFA, Dun & Bradstreet, Fashion ID", "Role analysis per feature; ADM assessment; sub-processor transfer tools"],
    ["Consumer apps and e-commerce with EU users (controller)", "Planet49, Meta v Bundeskartellamt, LinkedIn, Lindenapotheke", "Consent redesign; lawful basis register; health-data flags"],
    ["Indian groups with EU subsidiaries", "ILVA, Deutsche Wohnen, Uber", "Group exposure memo; intra-group transfer tools; board reporting"],
    ["Fintech, credit and risk analytics", "SCHUFA, Dun & Bradstreet", "Article 22 analysis; explanation outputs; human review"],
  ],
  "Where to start"
)}

<h2 id="watch-list">A watch list for 2027</h2>
<p>EU data protection law is still moving. Indian companies serving EU markets should track these developments and review the matrix above when they land.</p>
${table(
  ["Development", "Status as of late 2026", "Why it matters"],
  [
    [`EU Digital Omnibus`, `Proposed by the Commission in November 2025; the Council adopted its position in 2026; not yet adopted as law${cite(22)}`, `Draft changes touch the definition of personal data, legitimate interests for AI training, and breach reporting thresholds and deadlines. Until adoption, build to the current GDPR`],
    [`Pseudonymisation guidance after EDPS v SRB`, `The EDPB has said it is reassessing its work on pseudonymisation and anonymisation in light of the judgment`, `May change how vendors document that they cannot re-identify data`],
    [`EU–US Data Privacy Framework`, `Upheld by the General Court in September 2025; subject to periodic review and possible further litigation${cite(15)}`, `Affects onward transfers to US sub-processors used by Indian vendors`],
    [`Article 82 damages case law`, `Further references on non-material damage continue to reach the Court`, `Shapes the size of collective claims after breaches`],
    [`India's own regime`, `Main DPDP obligations apply from 13 May 2027${cite(5)}`, `Dual compliance: build one programme for both laws`],
  ],
  "Developments to watch"
)}
${callout("tip", "Review cadence", `<p>Review the case-to-control matrix every six months and whenever a major judgment or decision is published. Record what changed, who decided, and which controls were updated — that record is itself evidence of accountability under Article 5(2).${cite(1)}</p>`)}

<h3 id="casebook-checklist">Casebook checklist</h3>
${checklist([
  "Assign an owner to track CJEU judgments and major EU regulator decisions",
  "Map each relevant decision to at least one control and one piece of evidence",
  "Brief product, engineering, support and sales teams on the cases that affect them",
  "Update client-facing documents — security schedules, transfer annexes, ADM explanations — when the case law changes",
  "Report casebook-driven changes to senior management at least once a year",
])}
`;
