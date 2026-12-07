// data/guide-content/dpia-guide-part6.ts
// Part 6: a question bank for each template section, a fully written risk entry, consulting Data Principals,
// a children's module, a vendor module.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, callout, table, checklist } from "./html";

export const DPIA_PART_6 = `
<h2 id="question-bank">A question bank for each template section</h2>
${table(
  ["Template section", "Questions to answer"],
  [
    ["Overview", "What is the project, who owns it, what stage is it at, and what did screening conclude?"],
    ["Description", "Which Data Principals, data items, sources, systems, locations, recipients and retention periods are involved?"],
    ["Lawful ground", "Is each purpose based on consent or a specific section 7 legitimate use? Where is the notice? Is any consent bundled or conditional?"],
    ["Rights", "Can we find all data about one person, correct it, erase it and explain processing on request? How is withdrawal handled?"],
    ["Necessity", "Could we achieve the purpose with fewer data items, aggregated data, pseudonymised data or a shorter retention period?"],
    ["Risks", "What could go wrong for the people affected? How likely is it, and how severe would it be?"],
    ["Measures", "Which controls reduce each risk, who owns them, and when will they be in place?"],
    ["Residual risk", "What risk remains, is it acceptable, and who accepted it?"],
    ["Review", "What changes would trigger a review, and when is the next scheduled review?"],
  ],
  "Template question bank"
)}
<p class="lg-source-note">Built on the DPDPA's section 10(2)(c)(i) elements and GDPR Article 35(7).${cite(1, 3)}</p>

<h2 id="risk-entry">A fully written risk entry</h2>
<p>Good DPIAs describe each risk in enough detail that a reader who was not in the room can understand the reasoning.</p>
${table(
  ["Field", "Example"],
  [
    ["Risk", "Customer support agents can view full order histories, including medicine purchases, for any customer"],
    ["Who is affected", "All customers of the online pharmacy, around 400,000 people"],
    ["Harm", "Disclosure of health conditions inferred from medicines; embarrassment, discrimination or blackmail"],
    ["Likelihood", "Possible (2) — 300 agents, some outsourced, with no access logging"],
    ["Severity", "Severe (3) — health data, hard to remedy once disclosed"],
    ["Score before", "High (6)"],
    ["Measures", "Mask medicine names by default; reveal only with a ticket reference; log and review access weekly; contract terms for the outsourced team"],
    ["Owner and date", "Head of Customer Operations, by 31 January"],
    ["Score after", "Low (2) — likelihood remote (1), severity unchanged"],
    ["Rule 6 link", "Masking and access control; logging and review"],
  ],
  "Example risk entry"
)}
<p class="lg-source-note">Illustrative entry applying the scoring method and Rule 6.${cite(2)}</p>

<h2 id="consulting">Consulting Data Principals</h2>
<p>The GDPR expects controllers, where appropriate, to seek the views of data subjects or their representatives.${cite(3)} The DPDPA has no equivalent requirement, but asking the people affected often reveals risks a project team misses.</p>
${checklist([
  "Short user research sessions on notices and consent screens",
  "Surveys of employees before introducing monitoring tools",
  "Parent panels for children's services",
  "Patient or customer advisory groups for health and financial services",
  "Reviews of complaints and grievances about similar features",
])}

<h2 id="children-module">A children's module</h2>
<p>Where a service is likely to be used by under-18s, add these questions to the standard DPIA.${cite(1, 2)}</p>
${table(
  ["Question", "Why"],
  [
    ["How do we know a user is a child, and how is age checked?", "Section 9 applies to everyone under 18"],
    ["How is the parent's verifiable consent obtained and recorded?", "Rule 10 methods and records"],
    ["Is any tracking, behavioural monitoring or targeted advertising directed at children?", "Prohibited by section 9(3), subject to Rule 12 exemptions"],
    ["Could any processing have a detrimental effect on a child's well-being?", "Prohibited by section 9(2)"],
    ["Which third-party SDKs run in the app?", "SDKs are a common source of unintended tracking"],
    ["How are parents told about breaches and given control?", "Notice and rights through the parent"],
  ],
  "Children's DPIA questions"
)}
${callout("warn", "SDKs deserve their own line", "<p>Analytics, advertising and crash-reporting SDKs often collect device identifiers and behavioural data by default. In children's services, list every SDK in the DPIA and confirm its configuration.</p>")}

<h2 id="vendor-module">A vendor module</h2>
<p>Processors carry many of the highest risks, and the Data Fiduciary remains responsible for them (section 8(1)).${cite(1)}</p>
${checklist([
  "What exactly will the vendor do with the data, and is any reuse for its own purposes allowed?",
  "Where will the data be stored and accessed from, including support teams?",
  "Which sub-processors are involved, and how are changes notified?",
  "What security certifications and controls apply, and how are they evidenced?",
  "How quickly will the vendor notify us of a breach, and with what information?",
  "How is data returned or deleted at the end of the contract?",
])}
<p>See the <a href="/insight/data-processing-agreement-dpdp">data processing agreement checklist</a>.</p>
`;
