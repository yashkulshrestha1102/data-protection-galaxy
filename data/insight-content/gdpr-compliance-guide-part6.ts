// data/insight-content/gdpr-compliance-guide-part6.ts
// Part 6: client due diligence, codes and certification, offshore delivery models, mistakes, myths, governance.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, table, checklist } from "../guide-content/html";

export const GDPR_PART_6 = `
<h2 id="client-dd">Questions EU clients ask Indian vendors</h2>
<ol>
  <li>Are you our processor, and will you sign our Article 28 DPA and the SCCs?</li>
  <li>Which staff in India can access our data, and how is access controlled and logged?</li>
  <li>Where is our data stored, and is it copied to India?</li>
  <li>Who are your sub-processors, and where are they?</li>
  <li>How would you respond to a request from Indian authorities for our data?</li>
  <li>Can you support our transfer impact assessment with information on Indian law?</li>
  <li>How quickly will you notify us of a breach?</li>
  <li>How do you help us answer data subject requests within one month?</li>
  <li>What security certifications or audit reports can you share?</li>
  <li>How do you delete our data at the end of the contract?</li>
</ol>
<p>A prepared answer pack — DPA, SCCs, sub-processor list, security summary, India briefing for TIAs, breach commitment — shortens procurement and builds trust.${cite(1, 4)}</p>

<h2 id="codes">Codes of conduct and certification</h2>
<p>Articles 40 to 43 provide for approved codes of conduct and certification mechanisms, which can help demonstrate compliance and, in some cases, support transfers.${cite(1)} In practice, Indian vendors more often rely on security certifications and privacy management standards as supporting evidence; these help but do not replace the contractual and legal requirements of the GDPR.</p>

<h2 id="offshore-models">Offshore delivery models</h2>
${table(
  ["Model", "Transfer picture", "Typical safeguards"],
  [
    ["Data hosted in the EU, accessed remotely from India", "Transfer by remote access", "SCCs, virtual desktops, no local storage, logging"],
    ["Data copied to Indian data centres", "Transfer and storage in India", "SCCs, encryption, access controls, TIA"],
    ["Data hosted by a global cloud with EU and Indian regions", "Depends on configuration and support access", "Region controls, sub-processor terms, key management"],
    ["Pseudonymised data sent to India for analytics", "Transfer of personal data if re-identification is possible", "Keys kept in the EU; minimisation"],
    ["Anonymised data", "Not personal data if truly anonymous", "Robust anonymisation and testing"],
  ],
  "How delivery models affect transfers"
)}
<p class="lg-source-note">Transfer analysis under GDPR Chapter V and the SCCs.${cite(1, 4)}</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li>Assuming that data "staying in Europe" means no transfer, while teams in India access it remotely.</li>
  <li>Signing SCCs but never doing or supporting a transfer impact assessment.</li>
  <li>Copying production EU data into Indian test environments.</li>
  <li>Using pre-ticked boxes or "by continuing" banners for EU visitors.${cite(7)}</li>
  <li>Forgetting an EU representative when targeting EU customers from India.</li>
  <li>Applying Indian assumptions — such as no portability right — to EU users.</li>
  <li>Applying EU assumptions — such as legitimate interests — to Indian users.</li>
</ul>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"The GDPR only applies to EU companies.\"", "Article 3(2) reaches non-EU companies that target or monitor people in the EU."],
    ["\"As a processor, we have no GDPR duties.\"", "Processors have direct duties — security, records, breach notice, sub-processors, transfers — and can be fined."],
    ["\"Remote access isn't a transfer.\"", "Regulators treat access from a third country as a transfer."],
    ["\"SCCs alone are enough.\"", "A transfer impact assessment and supplementary measures may be needed."],
    ["\"India's DPDP Act makes India adequate.\"", "Adequacy is a European Commission decision; none exists for India."],
    ["\"Small companies are exempt.\"", "Only limited exemptions exist, such as Article 30(5) for records."],
  ],
  "GDPR myths"
)}

<h2 id="governance">Governance</h2>
${checklist([
  "A named owner for GDPR, coordinating with the DPDP programme",
  "Quarterly reporting to leadership on EU clients' requirements, incidents and requests",
  "Annual review of scope, transfers and sub-processors",
  "Training for teams handling EU data, including remote access rules",
  "A register of EU-related contracts with their data protection terms",
])}
`;
