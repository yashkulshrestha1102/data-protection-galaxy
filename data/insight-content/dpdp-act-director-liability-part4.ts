// data/insight-content/dpdp-act-director-liability-part4.ts
// Part 4: sector overlays — listed entities, banks and NBFCs, other regulated sectors — and D&O insurance.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DL_PART_4 = `
<h2 id="listed">Listed entities: the risk management committee</h2>
<p>Under Regulation 21 of the SEBI Listing Obligations and Disclosure Requirements Regulations, the top 1,000 listed entities (as determined under the Regulations) and high value debt listed entities must have a risk management committee. It must meet at least twice a year, with no more than 210 days between meetings, and the functions delegated to it must specifically cover cyber security. The committee's role in Schedule II includes a framework for identifying risks, expressly including information and cyber security risks.${cite(7)}</p>
${table(
  ["LODR requirement", "Data protection implication"],
  [
    ["Risk management committee for specified entities", "A natural home for DPDP risk oversight"],
    ["Functions must specifically cover cyber security", "Breach prevention and response under the DPDP Act fall squarely within scope"],
    ["Risk identification framework includes information and cyber security risks", "Personal data risks should be on the register with owners and mitigations"],
    ["Regular meetings", "Data protection updates at each meeting create a record of oversight"],
  ],
  "SEBI LODR and data protection"
)}
<p class="lg-source-note">SEBI LODR Regulation 21 and Schedule II.${cite(7)}</p>
<p>Securities market intermediaries are also subject to SEBI's Cybersecurity and Cyber Resilience Framework, which requires board-approved policies and short incident reporting timelines.${cite(11)}</p>

<h2 id="banks-nbfcs">Banks, NBFCs and other RBI-regulated entities</h2>
<p>The RBI's Master Direction on Information Technology Governance, Risk, Controls and Assurance Practices, issued on 7 November 2023, covers banks, most NBFCs, credit information companies and all-India financial institutions. It requires a board-level IT Strategy Committee of at least three directors, chaired by an independent director, with technically competent members, meeting at least quarterly. The board must approve and annually review IT and information security policies, including business continuity, incident response and cyber crisis management, and a Chief Information Security Officer must be appointed.${cite(8)}</p>
${checklist([
  "Bring DPDP compliance into the IT Strategy Committee's agenda alongside cyber risk",
  "Align the DPDP incident process with RBI and CERT-In reporting",
  "Ask the CISO and DPO to report jointly on personal data security",
  "Make sure outsourcing and vendor policies cover DPDP processor contracts",
])}

<h2 id="other-sectors">Other regulated sectors</h2>
<p>Insurers, telecom operators and other regulated entities have their own board-level cyber and IT governance expectations.${cite(11)} The pattern is consistent: regulators expect boards to approve policies, receive reports and oversee incident response. DPDP compliance fits naturally into those existing structures. See <a href="/insight/sector-specific-data-protection">sector-specific data protection</a>.</p>

<h2 id="dno">Directors and officers (D&O) insurance</h2>
<p>Commentators recommend reviewing D&O cover as part of DPDP readiness.${cite(4)} Points to check with brokers and counsel:</p>
${table(
  ["Question", "Why it matters"],
  [
    ["Does the policy cover investigation and defence costs for regulatory inquiries?", "Directors may be questioned in a Board inquiry or sector regulator review"],
    ["Are there data, cyber or privacy exclusions?", "Some D&O policies exclude claims arising from data breaches, expecting cyber policies to respond"],
    ["How do D&O and cyber policies interact?", "Gaps between the two are common"],
    ["Are fines and penalties covered?", "Insurability of regulatory penalties depends on the policy and the law"],
    ["Is shareholder litigation after a breach covered?", "Claims may follow a major incident at a listed company"],
  ],
  "D&O insurance checklist"
)}
${callout("info", "Insurance is not oversight", "<p>Insurance can fund a defence; it cannot show that the board acted diligently. Evidence of oversight — papers, minutes, follow-up — remains the primary protection.</p>")}
`;
