// data/insight-content/dpo-services-india-part2.ts
// Part 2: models, what DPO services include, packages by company type, pricing models, service levels.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPO_PART_2 = `
<h2 id="models">In-house, outsourced or hybrid?</h2>
${table(
  ["Model", "Best for", "Strengths", "Watch-outs"],
  [
    ["In-house DPO", "Significant Data Fiduciaries; large or data-heavy businesses", "Deep knowledge of the business; always available; meets the \"individual responsible to the board\" requirement naturally", "Cost; hard to hire; risk of conflict if the DPO also runs IT, marketing or legal operations"],
    ["Outsourced DPO or privacy adviser", "Companies that are not SDFs; startups and SMEs", "Specialist expertise; scalable cost; benchmarks from other clients", "Must be given access to people and systems; for an SDF, structure must satisfy section 10(2)(a)"],
    ["Hybrid", "Mid-size companies and groups", "Internal owner for day-to-day work, external experts for DPIAs, audits, training and incidents", "Needs clear roles so nothing falls between the two"],
    ["Fractional DPO", "Growing companies that need senior judgement a few days a month", "Senior expertise at part-time cost", "Availability during incidents must be guaranteed"],
  ],
  "Choosing a DPO model"
)}
<p class="lg-source-note">Models applied to the requirements of section 10(2)(a) and Rule 9.${cite(1, 2)}</p>

<h2 id="services">What DPO services include</h2>
${table(
  ["Area", "Deliverables"],
  [
    ["Foundation", "Data inventory, gap assessment against the DPDP Act and Rules, privacy roadmap"],
    ["Documentation", "Notices, consent texts, policies, retention schedule, vendor contract clauses"],
    ["Operations", "Rights and grievance handling, breach runbook, vendor reviews"],
    ["Advisory", "Reviews of new products, campaigns, vendors and data sharing; answers to day-to-day questions"],
    ["Assurance", "DPIAs, internal audits, support for the independent data auditor (SDFs)"],
    ["Incident support", "Breach triage, Rule 7 notices, CERT-In coordination, Board communications"],
    ["Governance", "Quarterly board reports, KPIs, training and awareness"],
    ["Regulatory liaison", "Responses to the Data Protection Board, sector regulators and customers' due diligence"],
  ],
  "Scope of a DPO service"
)}
${callout("key", "Templates are not a DPO service", "<p>Templates help, but a DPO service earns its fee by applying the law to your actual data, systems and decisions. Make sure the provider will work with your people and systems, not only send documents.</p>")}

<h2 id="packages">Service packages by company type</h2>
${table(
  ["Company type", "Typical package"],
  [
    ["Startup (seed to Series A)", "Gap assessment, inventory, notices and consent, vendor terms, breach runbook, named adviser for questions; light monthly retainer"],
    ["SME with offline and online customers", "As above plus marketing consent, store and call-centre processes, staff training, quarterly review"],
    ["Mid-sized company or tech platform", "Hybrid: internal privacy lead plus fractional DPO; DPIAs for high-risk features; vendor programme; board reporting"],
    ["Regulated entity (bank, NBFC, insurer)", "Alignment with sector rules; vendor and outsourcing reviews; DPIAs; incident support; readiness for possible SDF designation"],
    ["Likely or notified SDF", "Dedicated DPO, team support, annual DPIA programme, auditor liaison, algorithm reviews, localisation analysis"],
    ["Indian company with EU exposure", "GDPR DPO service or support, EU representative, SCCs and transfer assessments, combined DPDP and GDPR programme"],
  ],
  "Packages"
)}

<h2 id="pricing">Pricing models</h2>
${table(
  ["Model", "How it works", "Good for", "Watch for"],
  [
    ["Fixed-scope project", "A set fee for the initial programme — assessment, inventory, documents", "Getting compliant by a deadline", "Scope creep; what happens after delivery"],
    ["Monthly retainer", "A fee for ongoing advice, reviews and reporting, often with an hours cap", "Steady-state support", "Unclear limits on hours and response times"],
    ["Fractional DPO", "A fixed number of days per month from a senior person", "Companies needing judgement and presence", "Incident availability outside those days"],
    ["Project plus retainer", "Initial build, then a lower retainer", "Most SMEs and mid-sized companies", "Hand-over between project and run phases"],
    ["Incident and ad-hoc", "Hourly or daily rates for specific needs", "Companies with in-house capability", "Cost spikes during incidents"],
  ],
  "Common pricing models"
)}
<p>Compare proposals on scope, people and service levels. A cheaper retainer with no incident cover can cost far more when a breach happens.</p>

<h2 id="slas">Service levels to agree</h2>
${checklist([
  "Response time for routine questions (for example, two working days)",
  "Turnaround for document and contract reviews",
  "Incident response: contact within hours, 24x7, with a named backup",
  "Support for the Rule 7 timeline — intimation without delay and the Board report within 72 hours",
  "Frequency and format of reports to management and the board",
  "Named lead consultant and team, with notice of changes",
  "Availability for Board inquiries and regulator meetings",
])}
<p class="lg-source-note">Rule 7 sets the breach timelines that any DPO service must be able to support.${cite(2)}</p>
`;
