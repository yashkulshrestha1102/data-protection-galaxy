// data/insight-content/significant-data-fiduciary-readiness-part6.ts
// Part 6: sector notes for likely SDFs, general duties at scale (children, rights, breaches), timeline changes.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB · 4 RoD briefing · 5 2026 proposal · 6 status review).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SDF_PART_6 = `
<h2 id="sector-notes">Sector notes for likely SDFs</h2>

<h3 id="sn-social">Social media and messaging</h3>
<p>Large social media intermediaries already carry additional duties under the IT Intermediary Rules, 2021 as significant social media intermediaries — including India-based compliance, nodal and grievance officers. Electoral democracy and public order, two section 10(1) factors, point directly at them.${cite(1)} Their DPIAs should focus on feed and recommendation algorithms, political advertising and targeting, children's accounts, and moderation decisions; their localisation analysis should consider communications metadata, which is close to the "traffic data" concept in Rule 13(4).${cite(2)}</p>

<h3 id="sn-fintech">Banks, lenders and payment platforms</h3>
<p>Volume, financial sensitivity and automated credit decisions make large financial players strong candidates. Many already store payment data in India under RBI rules and run IT and cyber audits. The new elements are the Board report of significant observations, DPIAs framed around Data Principals' rights rather than institutional risk, and due diligence on scoring and collection models.</p>

<h3 id="sn-telecom">Telecom operators</h3>
<p>Subscriber identity, location and call and data records touch security of the State and public order. Licence conditions already impose security and localisation duties for some data. SDF work should map those to Rule 13 and fill gaps around rights, DPIAs and algorithmic systems such as fraud and spam detection.</p>

<h3 id="sn-health">Health platforms and hospital chains</h3>
<p>Health data is among the most sensitive categories. DPIAs should cover electronic records, telemedicine, diagnostic AI tools, insurance integrations and research uses. Expect health data to be a candidate for specification under Rule 13(4) and plan Indian hosting accordingly.</p>

<h3 id="sn-ecommerce">E-commerce and quick commerce</h3>
<p>Volume, profiling for recommendations and dynamic pricing, and location data from deliveries engage several factors. Large e-commerce entities are also listed in the Third Schedule for Rule 8's erasure timelines.${cite(2)} SDF readiness should add algorithm due diligence for pricing and ranking, and DPIAs for advertising businesses built on customer data.</p>

<h3 id="sn-edtech">Large EdTech platforms</h3>
<p>Children's data at scale engages sensitivity and risk to rights. Section 9's bans on tracking, behavioural monitoring and targeted ads directed at children already apply; an SDF DPIA would test whether adaptive learning and engagement features stay within them.${cite(1)} See the <a href="/insight/edtech-childrens-data-dpdp">EdTech playbook</a>.</p>

<h2 id="at-scale">General duties at SDF scale</h2>
<p>SDF designation does not replace the general duties; it raises the stakes for them, because the annual data audit tests them and significant observations reach the Board.</p>
${table(
  ["General duty", "What changes at scale"],
  [
    ["Notices and consent", "Many journeys, languages and brands; version control and evidence at volume"],
    ["Children", "Age assurance and parental consent for millions of accounts; no tracking or targeted ads"],
    ["Security", "Rule 6 across complex estates; logs kept a year at very large volume"],
    ["Breaches", "Rule 7 intimation to potentially millions of people; CERT-In coordination"],
    ["Rights and grievances", "Thousands of requests; automation and self-service; published response periods"],
    ["Retention", "Deletion across distributed systems and backups"],
    ["Processors", "Hundreds of vendors; tiered oversight"],
  ],
  "General duties at SDF scale"
)}

<h3 id="breach-scale">Breach intimation to millions</h3>
${checklist([
  "Pre-approved notice templates in the languages your users read",
  "Ability to send notices through app, SMS and email at scale within hours",
  "A dedicated help channel ready to absorb the spike in questions and rights requests",
  "A process for the detailed Board report within 72 hours, as Rule 7 requires",
  "Coordination with CERT-In reporting within 6 hours where applicable",
])}

<h2 id="timeline-changes">If timelines change</h2>
<p>In early 2026 MeitY consulted on proposals that would have brought some SDF provisions and related cross-border restrictions forward and shortened the overall compliance period; these were reported as proposals.${cite(5)} Whether or not timelines move, the readiness work is the same. Build a plan that can be compressed: know which steps you would do first if notified tomorrow — DPO appointment, auditor engagement, DPIA scoping and localisation analysis.</p>
${callout("tip", "A 90-day emergency plan", "<p>Keep a short plan for the first 90 days after an unexpected notification: board resolution, DPO appointment and publication, auditor engagement, DPIA scope and timetable, and a holding position on localisation for any specified data.</p>")}
<h2 id="signals">Signals worth watching</h2>
<p>Designation will not come entirely out of the blue. Watch for:</p>
<ul>
  <li>MeitY consultations or stakeholder meetings on SDF criteria or classes;</li>
  <li>notifications under section 10 naming other companies in your sector, which may indicate how classes are drawn;</li>
  <li>committee recommendations on data to be specified under Rule 13(4);</li>
  <li>Data Protection Board decisions involving large platforms in your sector;</li>
  <li>sector regulators' circulars that reference the DPDP framework;</li>
  <li>rapid growth in your own user base or entry into sensitive data categories.</li>
</ul>
<p>Record each signal and your response in the board's privacy report, so that readiness decisions are visible and deliberate.${cite(1, 2)}</p>
`;
