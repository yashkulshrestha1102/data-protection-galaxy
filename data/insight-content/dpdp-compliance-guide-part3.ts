// data/insight-content/dpdp-compliance-guide-part3.ts
// Part 3: running the programme — roles, budget, maturity model, sector quick map, board reporting, KPIs.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB explainer · 4 RoD Order · 5 DPBI portal).
import { cite, callout, table } from "../guide-content/html";

export const GUIDE_PART_3 = `
<h2 id="programme">Running the programme</h2>
<p>DPDP compliance is not a document project. It changes how products collect data, how marketing works, how vendors are managed and how incidents are handled. Treat it as a programme with workstreams, owners and milestones.</p>

<h3 id="roles">Roles</h3>
${table(
  ["Function", "Main responsibilities"],
  [
    ["Board and leadership", "Approve the programme, budget and risk appetite; receive regular reports"],
    ["Privacy lead or DPO", "Run the programme; own notices, lawful grounds, rights and grievance handling; advise the business"],
    ["IT and engineering", "Consent capture, withdrawal, deletion, access controls, logging"],
    ["Information security", "Rule 6 safeguards, monitoring, incident response, CERT-In reporting"],
    ["Legal", "Contracts, exemptions, interpretation, Board interactions"],
    ["HR", "Employee and candidate data, training, policies"],
    ["Marketing and growth", "Consent-based campaigns, trackers, lead sources"],
    ["Procurement", "Vendor onboarding, DPAs, vendor risk tiers"],
    ["Customer service", "First contact for rights requests and grievances"],
    ["Internal audit", "Independent checks of controls and evidence"],
  ],
  "Who does what"
)}

<h3 id="budget">Budget</h3>
<p>Costs vary widely with size and complexity. Most budgets fall into these lines:</p>
${table(
  ["Cost line", "Typical items"],
  [
    ["People", "Privacy lead, part-time time from IT, legal, HR and marketing; a DPO for Significant Data Fiduciaries"],
    ["External advice", "Legal review, gap assessment, notice drafting, training"],
    ["Technology", "Consent management, data discovery, rights request handling, security improvements, log storage"],
    ["Remediation", "Changes to forms, apps, CRMs, data deletion, vendor renegotiation"],
    ["Ongoing", "Annual reviews, audits, training refreshers, tool subscriptions"],
  ],
  "Where the money goes"
)}
${callout("tip", "Spend on the inventory first", "<p>A good data inventory shrinks every other cost: it shows which systems need consent changes, which vendors need contracts and which data can simply be deleted.</p>")}

<h3 id="maturity">A maturity model</h3>
${table(
  ["Level", "Description", "Typical evidence"],
  [
    ["1 — Unaware", "No inventory, generic privacy policy, bundled consent", "None"],
    ["2 — Starting", "Owner named; partial inventory; gap assessment done", "Gap report, project plan"],
    ["3 — Building", "Inventory complete; notices rewritten; consent and security work under way", "Inventory, draft notices, remediation tracker"],
    ["4 — Operating", "Processes live for consent, rights, breaches, retention and vendors", "Logs, registers, signed DPAs, training records"],
    ["5 — Embedded", "Privacy reviewed in every new product and vendor; metrics reported; annual audits", "Review records, KPI reports, audit results"],
  ],
  "DPDP maturity levels"
)}
<p>Most organisations should aim to be at level 4 by May 2027 and move to level 5 over the following year.</p>

<h3 id="sectors">Sector quick map</h3>
${table(
  ["Sector", "Biggest DPDP pressure points", "Read next"],
  [
    ["Banking, NBFC, fintech", "Consent for cross-sell and data sharing; security; RBI data-location rules; breach volume", "<a href=\"/insight/sector-specific-data-protection\">Sector rules</a>"],
    ["E-commerce and D2C", "Marketing consent, trackers, Rule 8 erasure for large platforms", "<a href=\"/insight/marketing-consent-dpdp-act\">Marketing consent</a>"],
    ["Healthcare", "Sensitive records, security, breach harm, children's health services", "<a href=\"/insight/sector-specific-data-protection\">Sector rules</a>"],
    ["EdTech and schools", "Children's data, parental consent, tracking ban", "<a href=\"/insight/edtech-childrens-data-dpdp\">EdTech playbook</a>"],
    ["SaaS and IT services", "Roles, DPAs, foreign clients, AI features", "<a href=\"/insight/saas-data-fiduciary-or-processor\">SaaS roles</a>"],
    ["Startups and SMEs", "Limited resources; marketing lists; vendor contracts", "<a href=\"/insight/dpdp-compliance-startups-smes\">Startups and SMEs</a>"],
    ["Employers in every sector", "Employee monitoring, HR vendors, retention", "<a href=\"/insight/employee-data-dpdp-act\">Employee data</a>"],
  ],
  "Where each sector should focus"
)}

<h2 id="board-reporting">Reporting to the board</h2>
<p>Boards need a short, regular view of progress and risk, not detail. A one-page quarterly report usually covers:</p>
<ul>
  <li>status of each roadmap step against plan, with red, amber or green;</li>
  <li>top five risks and what is being done about them;</li>
  <li>incidents and breaches since the last report, including any intimations to the Board or CERT-In;</li>
  <li>rights requests and grievances — volumes, response times, escalations;</li>
  <li>vendor contracts signed and outstanding for high-risk vendors;</li>
  <li>decisions needed from the board.</li>
</ul>
<p>Minutes recording that the board received and discussed these reports are useful evidence of oversight.${cite(1)}</p>

<h2 id="kpis">KPIs once you are live</h2>
${table(
  ["KPI", "Target or signal"],
  [
    ["Processing activities with a recorded lawful ground", "100%"],
    ["Consent journeys with a current Rule 3 notice", "100%"],
    ["High-risk vendors with signed DPAs", "100%"],
    ["Rights requests answered within your published time", "Above 95%"],
    ["Median grievance response time", "Well inside 90 days"],
    ["Withdrawals propagated to all systems within target", "Above 99%"],
    ["Breaches reported to the Board within 72 hours", "100%"],
    ["Systems with retention rules enforced", "Rising each quarter"],
    ["Staff who completed privacy training this year", "Above 90%"],
  ],
  "DPDP programme KPIs"
)}
<p class="lg-source-note">Targets are suggestions; set your own based on risk and size. Legal timelines come from Rules 7 and 14.${cite(2)}</p>
`;
