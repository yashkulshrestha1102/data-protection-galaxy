// data/insight-content/cross-border-data-transfer-part3.ts
// Part 3: comparison with other regimes, data coming into India, transfer impact assessments about India.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const XB_PART_3 = `
<h2 id="comparison">How India compares with other regimes</h2>
${table(
  ["Regime", "Default position", "Main transfer tools"],
  [
    ["India — DPDP Act", "Transfers allowed unless the destination is restricted by notification", "None required by the Act; contracts and security duties under section 8; sector rules apply"],
    ["EU — GDPR", "Transfers restricted unless a safeguard applies", "Adequacy decisions, Standard Contractual Clauses, Binding Corporate Rules, limited derogations"],
    ["UK — UK GDPR", "Transfers restricted unless a safeguard applies", "UK adequacy regulations, the International Data Transfer Agreement or the UK Addendum to the EU SCCs, BCRs"],
    ["China — PIPL", "Transfers restricted unless a route applies", "Security assessment by the Cyberspace Administration, standard contract, or certification, depending on volume and type"],
    ["Singapore — PDPA", "Transfers allowed if the recipient gives comparable protection", "Contracts, binding corporate rules, certifications or consent"],
    ["United States", "No general federal transfer restriction", "Specific restrictions on bulk sensitive data to countries of concern under the 2025 Department of Justice rule"],
  ],
  "Cross-border transfer models compared"
)}
<p class="lg-source-note">EU position from GDPR Chapter V.${cite(4)} Other regimes summarised in general terms.</p>
${callout("info", "India's choice", "<p>India chose flexibility for business and reserved power to restrict. That makes the Indian position simple today but dependent on future notifications — which is why monitoring and exit planning matter.</p>")}

<h2 id="inbound">Data coming into India</h2>
<p>Indian IT services, BPO, SaaS and global capability centres receive large volumes of foreign personal data. The rules for that data are set by the sending country, not by the DPDP Act.</p>
${table(
  ["Sending from", "What the exporter needs", "What the Indian recipient usually signs"],
  [
    [`EU / EEA`, `A GDPR transfer tool — India has no adequacy decision${cite(5)}`, `The 2021 Standard Contractual Clauses (usually Module 2 or 3), an Article 28 DPA, support for a transfer impact assessment${cite(6)}`],
    ["United Kingdom", "A UK GDPR transfer tool", "The International Data Transfer Agreement or the UK Addendum to the EU SCCs"],
    ["United States", "Contractual and sector requirements (for example health and financial privacy laws)", "Business associate or service provider agreements as relevant"],
    ["Other countries", "Their own transfer rules", "Contracts meeting those rules"],
  ],
  "Inbound transfers to India"
)}
<p>On the Indian side, section 17(1)(d) exempts most of the DPDP Act — including Chapter II except sections 8(1) and 8(5), Chapter III and section 16 — for personal data of people outside India processed in India under a contract with a person outside India.${cite(1)} Security and accountability duties remain, and CERT-In's directions still apply.</p>

<h2 id="tia">Transfer impact assessments about India</h2>
<p>EU exporters using the SCCs must assess whether the law and practice of the destination country could prevent the recipient from meeting its obligations, especially regarding government access.${cite(4, 6)} Indian recipients are often asked to help. A useful briefing covers:</p>
${table(
  ["Topic", "What to describe"],
  [
    ["Government access powers", "Interception and decryption under section 69 of the IT Act; document production under section 94 of the Bharatiya Nagarik Suraksha Sanhita, 2023; CERT-In information requests"],
    ["Safeguards", "Procedures and authorisations required under the relevant rules; judicial oversight where applicable"],
    ["Data protection law", "The DPDP Act, its security duties and the section 17(1)(d) position for foreign-contract processing"],
    ["Practice", "Requests the recipient has actually received for the exporter's data, if any"],
    ["Supplementary measures", "Encryption with keys controlled by the exporter, pseudonymisation, access controls, transparency on requests"],
  ],
  "Briefing EU clients on India"
)}
${checklist([
  "Prepare a standard India briefing for transfer impact assessments",
  "Keep a record of government requests received, if any",
  "Offer encryption with customer-managed keys for sensitive data",
  "Commit contractually to notify clients of requests where lawful",
])}
`;
