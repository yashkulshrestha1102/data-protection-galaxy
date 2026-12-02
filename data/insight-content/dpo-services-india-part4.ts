// data/insight-content/dpo-services-india-part4.ts
// Part 4: sector notes, conflicts of interest, red flags, worked examples, building an in-house team, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPO_PART_4 = `
<h2 id="sectors">Sector notes</h2>
<h3>Banking, NBFC and fintech</h3>
<p>The DPO or privacy lead must work alongside compliance, information security and outsourcing teams already answering to the RBI. Expect overlap with IT governance, vendor risk and customer confidentiality rules, and plan for possible SDF designation. See <a href="/insight/sector-specific-data-protection">sector rules</a>.</p>
<h3>Healthcare</h3>
<p>Clinical confidentiality, medical records retention and highly sensitive data make security and breach readiness the priorities. A DPO service should include clinicians' and front-desk staff training and vendor reviews for labs, telemedicine and diagnostic tools.</p>
<h3>E-commerce and consumer tech</h3>
<p>Marketing consent, trackers, large rights volumes and processors across the stack. The DPO service should cover product reviews and a self-service rights process.</p>
<h3>EdTech and schools</h3>
<p>Children's data under section 9: parental consent, the tracking and targeted advertising ban and the Fourth Schedule exemptions for educational institutions.${cite(1, 2)} See the <a href="/insight/edtech-childrens-data-dpdp">children's data playbook</a>.</p>
<h3>IT services, BPO and SaaS</h3>
<p>Mostly processor obligations to clients, with section 17(1)(d) for foreign-contract work, plus GDPR duties through clients. The DPO service often includes client due diligence support and SCCs. See <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>

<h2 id="conflicts">Conflicts of interest</h2>
<p>The GDPR expressly protects DPOs from conflicts of interest, and the EDPB-endorsed guidelines say a DPO cannot hold a position that leads them to determine the purposes and means of processing — such as heads of marketing, IT or HR in many organisations.${cite(3, 4)} The DPDP Act does not state this expressly, but a DPO who is responsible to the board and represents the company under the Act needs the same independence in practice.</p>
${table(
  ["Role combined with DPO", "Conflict risk", "Mitigation"],
  [
    ["Head of IT or CISO", "High — reviews their own systems", "Separate roles; or independent review of IT decisions"],
    ["Head of marketing", "High — decides on consent-based campaigns", "Avoid combining"],
    ["Legal counsel", "Medium — may defend the company against complaints the DPO should assess", "Clear separation of advisory and defence work"],
    ["Company secretary", "Low to medium, depending on other duties", "Board-level reporting line kept clear"],
    ["Internal audit", "Medium — may audit the DPO's own work", "Rotate audit of privacy to another team or external auditor"],
    ["Outsourced provider that also sells tools", "Medium — may recommend its own products", "Disclosure; independent comparison of options"],
  ],
  "Common conflicts"
)}

<h2 id="red-flags">Red flags</h2>
<ul>
  <li>A DPO who also heads marketing, IT or the business unit whose processing they must review.</li>
  <li>A service that only supplies templates, with no access to your systems or people.</li>
  <li>No named individual — for an SDF, the Act requires one.</li>
  <li>No plan for the 72-hour breach report to the Data Protection Board.</li>
  <li>No incident availability outside office hours.</li>
  <li>Promises of "100% compliance" or certification that the law does not provide.</li>
</ul>

<h2 id="examples">Worked examples</h2>
<h3>A D2C brand with 40 staff</h3>
<p>Chose an outsourced DPO service on a project-plus-retainer model. In 90 days: inventory of 22 processing activities, rewritten checkout notices with separate marketing consent, DPAs with eight vendors, a breach runbook and the operations manager named as the Rule 9 contact. The retainer covers campaign reviews and quarterly reporting.</p>
<h3>A mid-sized NBFC</h3>
<p>Appointed an internal privacy lead reporting to the risk committee, with a fractional DPO for two days a month. The fractional DPO leads DPIAs for credit models, reviews outsourcing contracts and prepares for possible SDF designation.</p>
<h3>An IT services company with EU clients</h3>
<p>Uses an external GDPR DPO service and EU representative for its EU-facing business, and an internal privacy team for Indian employee and customer data. One combined register covers both regimes.</p>
<p class="lg-source-note">Illustrative composites, not specific companies.</p>

<h2 id="in-house-team">Building an in-house team later</h2>
<p>Many companies start with an outsourced service and move in-house as they grow. Plan the transition: hire a privacy lead who can take over the registers and processes, overlap with the provider for a few months, and keep external support for DPIAs, audits and incidents. Make sure every deliverable is in your systems, not the provider's.</p>
${checklist([
  "All registers, policies and records held in your systems",
  "A documented hand-over plan in the provider contract",
  "Overlap period for knowledge transfer",
  "Continued access to specialists for peaks and incidents",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Only Significant Data Fiduciaries must appoint a DPO under the DPDP Act; everyone else needs a published contact person under Rule 9.</li>
  <li>An SDF's DPO must be an individual based in India, responsible to the board and the point of contact for grievances.</li>
  <li>Indian companies with EU users may need a GDPR DPO and an EU representative.</li>
  <li>Choose a model — in-house, outsourced, hybrid or fractional — that fits size, risk and likely SDF status.</li>
  <li>Judge providers on people, scope, incident availability and independence, and contract for ownership of deliverables.</li>
</ul>
${callout("info", "Talk to us", "<p>For the full job description, KPIs and annual calendar, read the <a href=\"/resources/guides/dpo-handbook\">DPO Handbook</a>. To discuss DPO support, <a href=\"/contact\">contact our team</a>.</p>")}
`;
