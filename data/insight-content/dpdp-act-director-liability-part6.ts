// data/insight-content/dpdp-act-director-liability-part6.ts
// Part 6: scenarios, a global comparison, myths, a director's checklist.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, table, checklist } from "../guide-content/html";

export const DL_PART_6 = `
<h2 id="scenarios">Scenarios</h2>
<h3>A listed retailer suffers a large breach</h3>
<p>Customer data for two million people is stolen. The Data Protection Board inquires and may impose a penalty on the company. The risk management committee, whose remit must cover cyber security, will be asked what it knew and did; shareholders ask questions at the next general meeting. The directors' best position rests on minutes showing regular reviews, a funded programme and prompt action once the breach was found.${cite(1, 7)}</p>
<h3>A founder-led startup</h3>
<p>Two founders are the only directors and also run product and engineering. Because they make the data decisions themselves, the line between board oversight and management is thin. The DPDP penalty still falls on the company, but if an IT Act offence such as unauthorised disclosure in breach of contract is involved, section 85 focuses on those in charge of the business, and the founders would need to show due diligence.${cite(1, 3)} See <a href="/insight/dpdp-compliance-startups-smes">startups and SMEs</a>.</p>
<h3>An NBFC with a vendor breach</h3>
<p>A collections agency used by an NBFC leaks borrower data. The NBFC remains responsible as Data Fiduciary for its processor (section 8(1)), and RBI governance and outsourcing expectations also apply. The IT Strategy Committee and board will be asked how the vendor was selected, contracted and monitored.${cite(1, 8)}</p>
<h3>An independent director on several boards</h3>
<p>An independent director sees a board paper reporting that a subsidiary sends customer data to an unvetted marketing partner. Under section 149(12), knowledge through board processes matters. The director asks for a remediation plan and checks it at the next meeting — exactly the diligence the provision rewards.${cite(6)}</p>

<h2 id="global">How other countries approach director accountability</h2>
${table(
  ["Jurisdiction", "Approach"],
  [
    ["India — DPDP Act", "Penalties on the Data Fiduciary; no automatic director liability; directors' exposure through company law, sector rules and the IT Act"],
    ["EU — GDPR", "Administrative fines on controllers and processors; personal liability for directors depends on national law"],
    ["South Korea — PIPA amendments of 2026", "The business owner or representative is named the ultimate responsible person for data protection, alongside fines of up to 10% of total revenue in the most serious cases"],
  ],
  "Director accountability compared"
)}
<p class="lg-source-note">From the DPDP Act, the GDPR and reporting on Korea's 2026 amendments.${cite(1, 13, 14)}</p>
<p>The international trend is towards naming senior accountability more explicitly. India has not done so in the DPDP Act, but boards should expect regulators, investors and courts to ask how oversight worked.</p>

<h2 id="dl-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Directors can be jailed under the DPDP Act.\"", "The Act has no criminal offences; it provides civil penalties imposed on the person in breach."],
    ["\"The DPDP Act makes directors personally pay penalties.\"", "There is no vicarious liability provision; penalties fall on the Data Fiduciary."],
    ["\"So data protection is purely a management issue.\"", "Companies Act duties, responsibility statements and sector rules bring it to the board."],
    ["\"Independent directors are always protected.\"", "Section 149(12) protects only where knowledge, consent or lack of diligence cannot be shown."],
    ["\"The IT Act no longer matters for data.\"", "Section 43A was omitted, but sections 72A and 85 and CERT-In duties remain."],
    ["\"A big fine is the worst case.\"", "Repeated penalties can lead to a blocking order under section 37."],
  ],
  "Director liability myths"
)}
<p class="lg-source-note">DPDP Act, IT Act and Companies Act.${cite(1, 3, 6)}</p>

<h2 id="director-checklist">A director's checklist</h2>
${checklist([
  "Know who is accountable for data protection and how often the board hears from them",
  "See a readiness report against the DPDP Act and Rules before May 2027",
  "Confirm data protection is in the risk management policy and committee remit",
  "Ask what evidence supports the directors' responsibility statement on compliance systems",
  "Review breach readiness, including the Rule 7 notices and the 72-hour report",
  "Check vendor oversight for processors handling customer data",
  "Follow up open findings at each meeting until closed",
  "Review D&O and cyber insurance together",
  "Make sure minutes record questions, decisions and follow-up",
])}
<p>Related reading: <a href="/insight/data-breach-response-dpdp">data breach response</a>, <a href="/insight/dpo-services-india">DPO services</a>, <a href="/obligations">obligations of Data Fiduciaries</a> and the <a href="/penalties">penalty schedule</a>.</p>
`;
