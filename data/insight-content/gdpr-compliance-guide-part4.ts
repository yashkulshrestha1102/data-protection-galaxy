// data/insight-content/gdpr-compliance-guide-part4.ts
// Part 4: running GDPR with the DPDP Act, full programme, fines, worked examples, checklist, takeaways.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GDPR_PART_4 = `
<h2 id="dpdpa-overlap">Running GDPR and the DPDP Act together</h2>
<p>Most Indian companies also process Indian customers' and employees' data, so they need both regimes. Build one programme with India-specific and EU-specific layers.${cite(1, 6)}</p>
${table(
  ["Topic", "GDPR", "DPDP Act"],
  [
    ["Lawful bases", "Six, including legitimate interests", "Consent or listed legitimate uses; no legitimate interests"],
    ["Children", "Under 16 (member states may set 13–16) for online consent", "Under 18; verifiable parental consent; no tracking or targeted ads"],
    ["Special categories", "Article 9 conditions", "No separate category"],
    ["Notices", "Articles 13–14 content list", "Rule 3 notice with each consent request"],
    ["Rights", "Includes portability, restriction, objection, automated decisions", "Information, correction, erasure, grievance, nomination"],
    ["Breach reporting", "Risk-based; 72 hours to regulator", "Every breach; to the Board and every affected person"],
    ["DPO", "In defined cases", "Only for Significant Data Fiduciaries"],
    ["Transfers", "Restricted unless a safeguard applies", "Allowed unless restricted by notification"],
    ["Fines", "Up to €20 million or 4% of worldwide turnover", "Up to ₹250 crore per Schedule maximum"],
  ],
  "GDPR vs DPDP at a glance"
)}
<p>Processing of non-residents' data under a foreign contract is largely exempt from the DPDP Act, but its accountability and security duties still apply (section 17(1)(d)).${cite(6)} See our <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA guide</a> and <a href="/compare/dpdpa-vs-gdpr">comparison table</a>.</p>
${checklist([
  "One inventory with fields for both regimes",
  "One security framework mapped to Article 32 and Rule 6",
  "One incident process meeting both breach regimes and CERT-In",
  "Regime-specific notices, consent flows and rights handling",
  "Contracts combining Article 28 and DPDP processor terms",
])}

<h2 id="full-programme">The full programme (months 4–12)</h2>
${table(
  ["Workstream", "What good looks like"],
  [
    ["Records of processing (Article 30)", "Complete, owned and reviewed at least yearly"],
    ["Data subject rights (Articles 12–22)", "A ticketed process that answers within one month, with identity checks and templates"],
    ["DPIAs (Article 35)", "Screening for every new project; full DPIAs for high-risk processing such as profiling or large-scale sensitive data"],
    ["Security (Article 32)", "Encryption, access reviews, logging, tested backups and regular penetration tests"],
    ["Vendor management", "Due diligence before onboarding, sub-processor lists, audit rights and exit plans"],
    ["Training and culture", "Role-based training for engineers, support and sales; annual refreshers"],
    ["Accountability (Article 5(2))", "Policies, evidence and board reporting that prove compliance"],
  ],
  "Programme workstreams"
)}

<h2 id="penalties">What is at stake</h2>
<ul>
  <li><strong>Fines:</strong> up to €20 million or 4% of worldwide annual turnover for breaches of principles, lawful bases, rights and transfer rules; up to €10 million or 2% for other duties, such as processor obligations, records and security (Article 83).${cite(1)}</li>
  <li><strong>Orders:</strong> authorities can suspend data flows to a third country — often more damaging to an outsourcing business than a fine.</li>
  <li><strong>Compensation:</strong> individuals can claim for material and non-material damage (Article 82).</li>
  <li><strong>Commercial loss:</strong> EU clients increasingly score suppliers on privacy maturity before awarding contracts.</li>
</ul>

<h2 id="examples">Worked examples</h2>
<h3>An Indian SaaS company selling to EU businesses</h3>
<p>A processor for client data and a controller for its own marketing to EU prospects. It signs Article 28 DPAs with Module 2 SCCs, publishes a sub-processor list, offers an EU hosting region, supports clients' transfer assessments with an India briefing, and appoints an EU representative because its own marketing targets EU businesses.</p>
<h3>An Indian D2C brand shipping to Europe</h3>
<p>Targets EU consumers with euro pricing and EU delivery, so Article 3(2) applies. It adds EU-specific notices, cookie consent that meets Planet49, an EU representative, records of processing and a rights process with one-month responses.${cite(7)}</p>
<h3>An Indian BPO serving an EU bank</h3>
<p>A processor under the bank's DPA and SCCs. The bank's TIA focuses on remote access from India; the BPO provides named-user access controls, virtual desktops, logging, encryption with keys held by the bank, and a government-request policy.</p>
<p class="lg-source-note">Illustrative composites, not specific companies.</p>

<h2 id="checklist">GDPR checklist for Indian companies</h2>
${checklist([
  "Written scope memo under Article 3",
  "Controller and processor roles recorded",
  "Lawful basis for each purpose; legitimate-interests assessments",
  "Article 13–14 notices and cookie consent",
  "Records of processing (Article 30)",
  "Rights process meeting one-month deadlines",
  "DPIAs for high-risk processing",
  "DPO and EU representative decisions",
  "Article 28 contracts and SCCs for transfers",
  "Article 32 security and a breach process meeting 72 hours",
  "Combined programme with the DPDP Act",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Decide and document how the GDPR applies — establishment, targeting, monitoring, or contracts with EU clients.</li>
  <li>India has no adequacy decision: SCCs and transfer impact assessments are needed, and remote access counts as a transfer.</li>
  <li>Enforcement on transfers is heavy — Meta, Uber and TikTok show regulators test whether safeguards work in practice.</li>
  <li>Indian processors have direct GDPR duties as well as contractual ones.</li>
  <li>Run one programme with GDPR and DPDP layers rather than two separate efforts.</li>
</ul>
${callout("info", "Next step", "<p>Need help building a dual GDPR–DPDP programme? <a href=\"/contact\">Talk to our team</a> or start with the free <a href=\"/scorecard\">readiness assessment</a>.</p>")}
`;
