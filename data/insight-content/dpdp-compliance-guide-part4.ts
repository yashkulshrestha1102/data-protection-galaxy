// data/insight-content/dpdp-compliance-guide-part4.ts
// Part 4: Board enforcement, appeals and undertakings, Data Principal duties, evidence, mistakes, myths,
// six-month plan, next steps.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB explainer · 4 RoD Order · 5 DPBI portal).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const GUIDE_PART_4 = `
<h2 id="enforcement">How the Data Protection Board enforces</h2>
<p>The Data Protection Board of India is an independent body established under section 18, functioning as a digital office. Its inquiry process works like this:${cite(1, 2)}</p>
${steps([
  { title: "Trigger", body: "The Board acts on an intimation of a personal data breach, a complaint by a Data Principal (after the Data Fiduciary's grievance process is exhausted), a reference from the Central or State Government, a direction of a court, or — for Consent Managers — an intimation of breach of registration conditions (section 27)." },
  { title: "Preliminary view", body: "The Board decides whether there are sufficient grounds to inquire. It can close a complaint at this stage, and can issue a warning or impose costs for false or frivolous complaints (section 28)." },
  { title: "Inquiry", body: "If it proceeds, the Board inquires, following principles of natural justice. It has the powers of a civil court to summon and examine people, receive evidence and require documents (section 28)." },
  { title: "Interim measures", body: "During an inquiry the Board can issue interim orders after giving the person a hearing." },
  { title: "Outcome", body: "If the Board finds a significant breach, it can impose a monetary penalty under the Schedule (section 33). It may also issue directions." },
  { title: "Appeal", body: "A person aggrieved can appeal to the Appellate Tribunal — the Telecom Disputes Settlement and Appellate Tribunal — within 60 days (section 29)." },
])}
${table(
  ["Tool", "Section", "What it means for you"],
  [
    ["Penalty", "33 and Schedule", "Up to ₹250 crore depending on the breach; amount set considering nature, gravity, duration, type of data, repetition, gain or loss avoided, mitigation and proportionality"],
    ["Voluntary undertaking", "32", "Offer to take or stop specified actions; if accepted, proceedings on that matter are barred unless you fail to comply"],
    ["Mediation", "31", "The Board can direct parties to mediation where it considers a dispute can be resolved that way"],
    ["Blocking", "37", "On the Board's reference after penalties in two or more instances, the Government can block access to a Data Fiduciary's service in India"],
    ["Penalties credited", "34", "Penalties go to the Consolidated Fund of India, not to complainants"],
  ],
  "The Board's toolkit"
)}
${callout("info", "Grievance first", "<p>Section 13(3) requires a Data Principal to exhaust the Data Fiduciary's grievance redressal before approaching the Board. A well-run grievance process resolves most issues before they reach the regulator.</p>")}

<h2 id="principal-duties">Duties of Data Principals</h2>
<p>Section 15 places duties on individuals too: comply with applicable laws when exercising rights; not impersonate another person; not suppress material information when providing personal data for documents issued by the State; not register false or frivolous grievances or complaints; and give only verifiably authentic information when exercising the right to correction or erasure. Breach can attract a penalty of up to ₹10,000.${cite(1)}</p>

<h2 id="evidence">The evidence you should keep</h2>
<p>If the Board opens an inquiry, it will want to see what you did, not what you intended. Section 6(10) puts the burden of proving notice and consent on the Data Fiduciary.${cite(1)} Keep these records current:</p>
${checklist([
  "Data inventory and data-flow map, reviewed at least once a year",
  "Every version of your notices and consent texts, with dates and languages",
  "Consent and withdrawal records, with timestamps",
  "Security policies, access reviews and logs kept for at least one year",
  "Breach register, including incidents you assessed and reported",
  "Vendor contracts and security assessments",
  "Rights and grievance requests, with response dates",
  "Retention schedule and erasure logs",
  "Training records for staff who handle personal data",
  "Board and committee minutes showing oversight",
  "Records of any exemption relied on, and why",
])}

<h2 id="common-mistakes">Common mistakes to avoid</h2>
<ul>
  <li><strong>Copying a GDPR policy.</strong> The DPDP Act has different lawful grounds, stricter children's rules and no risk threshold for breach reporting. See <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a> and our <a href="/insight/gdpr-compliance-guide">GDPR compliance guide</a>.</li>
  <li><strong>Bundled consent.</strong> One checkbox for terms, marketing and data sharing will not meet the "specific" and "unconditional" tests.</li>
  <li><strong>Forgetting employees.</strong> HR data is covered. Section 7(i) allows processing for employment purposes, but notices, security and retention still apply.</li>
  <li><strong>Ignoring vendors.</strong> You remain responsible for your processors (section 8(1)).</li>
  <li><strong>Keeping data "just in case".</strong> Over-retention increases breach impact and breaches the erasure duty.</li>
  <li><strong>Treating it as a legal-only project.</strong> Most changes are in systems, forms and processes.</li>
  <li><strong>Starting with tools.</strong> Buying software before mapping data and purposes leads to mis-configuration.</li>
</ul>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"The Act only applies to big tech.\"", "There is no size threshold; startups, SMEs, NGOs and government are covered."],
    ["\"We have until May 2027, so nothing to do yet.\"", "Most of the work takes six to twelve months; the deadline is close."],
    ["\"Only sensitive data matters.\"", "All digital personal data is covered — names, phone numbers, emails, device IDs."],
    ["\"A privacy policy is enough.\"", "A Rule 3 notice is needed with each consent request; the policy alone does not meet it."],
    ["\"Small breaches don't need reporting.\"", "Every personal data breach must be intimated to the Board and affected people."],
    ["\"Our vendor is responsible for its breaches.\"", "The Data Fiduciary is responsible for processing on its behalf."],
    ["\"Fines go to the people affected.\"", "Penalties go to the Consolidated Fund of India."],
  ],
  "DPDP myths"
)}

<h2 id="six-month-plan">A six-month plan to May 2027</h2>
${table(
  ["Month", "Focus", "Outputs"],
  [
    ["December 2026", "Mobilise and map", "Owner and working group; inventory under way; gap assessment"],
    ["January 2027", "Grounds and notices", "Lawful grounds per purpose; draft Rule 3 notices; vendor list tiered"],
    ["February 2027", "Build", "Consent and withdrawal changes in development; Rule 6 remediation; DPAs sent to high-risk vendors"],
    ["March 2027", "Build and operate", "Rights and grievance process live in pilot; breach runbook; retention schedule"],
    ["April 2027", "Test", "Tabletop breach exercise; end-to-end consent and withdrawal tests; children's flows"],
    ["May 2027", "Go live", "Notices published; section 5(2) notices sent; processes live; first board report"],
  ],
  "Six months to go-live"
)}
${callout("warn", "If you are starting late", "<p>Prioritise what affects the most people and carries the highest penalties: security safeguards and breach readiness, consent for marketing, children's data, and the inventory that underpins them. Document your plan for the rest — showing a credible programme matters if the Board inquires.</p>")}

<h2 id="next-steps">Next steps</h2>
<p>Take the free <a href="/scorecard">DPDPA readiness assessment</a> to see where you stand, generate first-draft documents with the <a href="/generator">document generator</a>, and use the <a href="/resources/guides/dpdpa-2023-complete-guide">DPDP Act complete guide</a> and the section-by-section <a href="/provisions">provisions</a> pages as your reference. Teams that need training can take the free <a href="/certificate-course">DPDPA certificate course</a>.</p>
`;
