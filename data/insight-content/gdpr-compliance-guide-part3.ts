// data/insight-content/gdpr-compliance-guide-part3.ts
// Part 3: processor contracts, security, breaches, transfers to India, SCC modules, TIAs, enforcement lessons, the UK, the AI Act.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GDPR_PART_3 = `
<h2 id="processor-contracts">Processor contracts under Article 28</h2>
<p>Article 28(3) lists what a contract between a controller and processor must contain. Indian vendors will see these terms in every EU client's DPA.${cite(1)}</p>
${checklist([
  "Process only on documented instructions, including on transfers",
  "Confidentiality commitments from people authorised to process",
  "Security measures under Article 32",
  "Sub-processors only with the controller's authorisation, with the same obligations flowed down",
  "Assist the controller with data subject rights",
  "Assist with security, breach notification, DPIAs and prior consultation (Articles 32–36)",
  "Delete or return data at the end of the services",
  "Make available information to demonstrate compliance, and allow audits",
])}
<p>See the <a href="/insight/data-processing-agreement-dpdp">DPA guide</a> for combining GDPR and DPDP terms.</p>

<h2 id="security">Security under Article 32</h2>
<p>Article 32 requires appropriate technical and organisational measures, taking into account the state of the art, costs, and the nature and risks of processing — including, as appropriate, pseudonymisation and encryption, ongoing confidentiality, integrity, availability and resilience, the ability to restore access after an incident, and regular testing.${cite(1)} These align with Rule 6 of the DPDP Rules, so one control framework can serve both.</p>

<h2 id="breaches">Breaches</h2>
${table(
  ["Point", "GDPR", "DPDP Act"],
  [
    ["Threshold for reporting to regulator", "Unless unlikely to result in a risk", "Every personal data breach"],
    ["Deadline to regulator", "Without undue delay, where feasible within 72 hours", "Without delay; detailed report within 72 hours"],
    ["Informing individuals", "Where high risk, without undue delay", "Every affected person, without delay"],
    ["Processor duty", "Notify the controller without undue delay", "By contract"],
    ["Breach records", "Document all breaches (Article 33(5))", "Breach register as evidence"],
  ],
  "GDPR and DPDP breach rules compared"
)}
<p class="lg-source-note">GDPR Articles 33–34 and Rule 7 of the DPDP Rules.${cite(1, 6)}</p>
${callout("warn", "Set the shortest clock", "<p>An Indian team handling both EU and Indian data should design its incident process around the strictest requirements — every breach assessed, regulators informed within 72 hours, people informed quickly — and client contracts that often require notice within 24 to 48 hours.</p>")}

<h2 id="transfers">Transfers: the issue that matters most for India</h2>
<p>India has no EU adequacy decision, so data that moves from the EU to India — including <strong>remote access</strong> by staff in India to data hosted in Europe — needs a Chapter V tool, usually the 2021 Standard Contractual Clauses, plus a transfer impact assessment and any supplementary measures.${cite(1, 3, 4)}</p>
${table(
  ["SCC module", "Exporter → importer", "Typical Indian use"],
  [
    ["Module 1", "Controller → controller", "Sharing with an Indian company that uses the data for its own purposes"],
    ["Module 2", "Controller → processor", "EU client sends data to an Indian IT, BPO or SaaS vendor"],
    ["Module 3", "Processor → processor", "EU processor engages an Indian sub-processor"],
    ["Module 4", "Processor → controller", "EU processor returns data to an Indian controller"],
  ],
  "Standard Contractual Clauses modules"
)}
<p class="lg-source-note">Commission Implementing Decision (EU) 2021/914.${cite(4)}</p>

<h3 id="tia">Transfer impact assessments involving India</h3>
<p>The exporter must assess whether the importer's country's law and practice could prevent it from complying with the SCCs, especially on public authority access, and add supplementary measures where needed. Indian vendors are asked to help with information about Indian law — interception and decryption powers under the IT Act, document production under criminal procedure law, CERT-In's directions — and about any requests actually received.${cite(4)} See <a href="/insight/cross-border-data-transfer">cross-border transfers</a> for a briefing outline.</p>
${checklist([
  "Role-based access with named users and quarterly access reviews",
  "Encryption in transit and at rest, with keys managed in the EU where possible",
  "Pseudonymised test data instead of live EU data in development",
  "A written policy for handling government requests for data",
  "Logs that show who accessed EU data and when",
])}

<h2 id="enforcement">Enforcement lessons on transfers</h2>
${table(
  ["Case", "What happened", "Lesson for Indian companies"],
  [
    [`Meta (Ireland, 2023)`, `€1.2 billion fine and an order to suspend transfers of EU users' data to the US, following an EDPB binding decision`, `Transfer tools must be effective in practice, not only on paper${cite(12)}`],
    [`Uber (Netherlands, 2024)`, `€290 million fine for transferring European drivers' data to the US without an appropriate transfer tool for a period`, `Changing transfer mechanisms leaves gaps unless planned${cite(13)}`],
    [`TikTok (Ireland, 2025)`, `€530 million fine with corrective orders, finding that transfers through remote access by staff in China did not meet GDPR requirements`, `Remote access is a transfer; be ready to show who can access EU data, under which contract and with what safeguards${cite(5)}`],
  ],
  "Transfer enforcement"
)}

<h2 id="uk">The UK</h2>
<p>The UK applies the UK GDPR and the Data Protection Act 2018, which mirror the EU rules closely, with UK-specific changes since Brexit, including amendments made by the Data (Use and Access) Act 2025.${cite(10)} For Indian companies, the practical differences are UK transfer tools — the International Data Transfer Agreement or the UK Addendum to the EU SCCs — a possible UK representative, and the UK regulator as the authority for UK users.</p>

<h2 id="ai-act">The EU AI Act</h2>
<p>The EU Artificial Intelligence Act (Regulation (EU) 2024/1689) applies to providers placing AI systems on the EU market and to deployers in the EU, including providers outside the EU, with obligations phasing in over several years.${cite(11)} Indian companies building AI products for EU customers need to classify their systems under the AI Act and, where personal data is involved, meet GDPR requirements on lawful basis, transparency, DPIAs and automated decisions at the same time. See <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>
`;
