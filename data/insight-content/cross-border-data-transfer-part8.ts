// data/insight-content/cross-border-data-transfer-part8.ts
// Part 8: terminology, key management, two more worked examples.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, table, checklist } from "../guide-content/html";

export const XB_PART_8 = `
<h2 id="terms">Residency, localisation and sovereignty: the terms</h2>
${table(
  ["Term", "Usual meaning", "Where it appears in India"],
  [
    ["Data residency", "A choice or contractual promise to store data in a particular country", "Customer contracts; cloud region selection"],
    ["Data localisation", "A legal requirement to store, and sometimes process, data in a country", "RBI payment data, SEBI cloud framework, IRDAI records, company law backups, Rule 13(4) for specified SDF data"],
    ["Data mirroring", "Keeping a copy in the country while allowing copies elsewhere", "SEBI flexibility for entities with foreign parents; earlier draft bills"],
    ["Transfer restriction", "A prohibition on sending data to particular destinations", "Section 16 negative list"],
    ["Data sovereignty", "Broad idea that data is subject to the laws and control of a country", "Rule 15's focus on foreign State access"],
  ],
  "Terms used in transfer discussions"
)}
<p class="lg-source-note">Indian instruments summarised from the DPDP framework and sector rules.${cite(1, 2, 8)}</p>

<h2 id="keys">Encryption and key management in practice</h2>
<p>Encryption is the most effective technical measure for data stored abroad, but its value depends on who holds the keys.</p>
${checklist([
  "Encrypt data at rest in every region, including backups",
  "Use customer-managed keys for sensitive data, held in India or in a key service you control",
  "Separate key administrators from data administrators",
  "Log and review every use of keys",
  "Rotate keys on a schedule and on staff changes",
  "Plan for key access during incidents so that recovery does not stall",
])}
<p>Encryption supports the Rule 6 safeguards and reduces the impact of foreign access, but it does not take data outside the scope of sector localisation rules or the DPDP Act.${cite(2)}</p>

<h2 id="example-saas-banks">Worked example: a SaaS vendor serving Indian banks</h2>
<p>A loan origination SaaS company served twelve Indian banks and NBFCs from a single foreign cloud region. As banks prepared for DPDP compliance and RBI outsourcing reviews, they asked for changes.</p>
${table(
  ["Request from banks", "Response"],
  [
    ["Primary data in India", "Migrated all Indian customers to an Indian region; foreign region kept for non-Indian clients"],
    ["No offshore access to customer data", "Support staff abroad moved to metadata-only tooling; Indian team for data access"],
    ["Regulator access and audit rights", "Standard bank addendum covering RBI outsourcing expectations"],
    ["Digital lending data in India", "Confirmed storage for loan application data and documents in the Indian region"],
    ["Breach notice in hours", "Contractual notice within 12 hours with the facts needed for Rule 7"],
  ],
  "Illustrative changes"
)}
<p>The migration took four months and became a selling point in later bank deals. The vendor also published a short data location statement in its trust centre so that new customers could see the arrangement before procurement began.</p>

<h2 id="example-gcc">Worked example: a global capability centre</h2>
<p>A global capability centre in Bengaluru provided HR, finance and IT services to its multinational parent's operations worldwide, and also supported the group's Indian subsidiary.</p>
${table(
  ["Data", "Legal position", "Action"],
  [
    ["Employee data of staff in Europe and the US processed for the parent", "Section 17(1)(d) — only sections 8(1) and 8(5) apply in India; GDPR and US rules apply to the parent", "Intra-group SCCs for EU data; strong security; CERT-In compliance"],
    ["Employee and customer data of the Indian subsidiary", "Full DPDP Act applies; the subsidiary is the Data Fiduciary", "Intra-group processing agreement; Indian subsidiary's notices; rights handling"],
    ["Group-wide HR system hosted abroad", "Transfer by the Indian subsidiary; allowed unless restricted", "Recorded in the transfer register; exit plan; company law backups for finance data in India"],
  ],
  "Mixed flows in one centre"
)}
<p class="lg-source-note">Illustrative composites. Section 17(1)(d) of the DPDP Act; EU SCCs for transfers out of the EU.${cite(1, 6)}</p>
<h2 id="customer-questions">Questions customers ask about transfers — and good answers</h2>
${table(
  ["Customer question", "A good answer covers"],
  [
    ["Where is our data stored?", "Named regions for primary storage, backups and disaster recovery"],
    ["Who can access it from outside India?", "Roles, countries, controls and logging for any offshore access"],
    ["Can you keep it in India only?", "Whether an India-only option exists, and what (if anything) still leaves India — for example global support tooling"],
    ["What happens if India restricts a country you use?", "Your exit plan and migration commitments"],
    ["How do you handle foreign government requests?", "Policy, notification where lawful, minimal disclosure, and any transparency reporting"],
    ["Do you meet our regulator's rules?", "How you support RBI, SEBI or IRDAI requirements that apply to the customer"],
  ],
  "Answering transfer questions"
)}
<p>Put these answers in a trust centre or due-diligence pack so that sales teams give consistent, accurate responses.</p>

<h2 id="may-2027">Getting ready for May 2027</h2>
${checklist([
  "Transfer register complete, including remote access and backups",
  "Sector localisation rules confirmed and met",
  "Contracts with location terms for all overseas processors",
  "Notices mention significant processing abroad",
  "Access request process can name overseas recipients",
  "A named owner monitoring section 16 notifications and Rule 15 orders from May 2027",
  "Exit plans for the most important foreign flows",
])}
<p>Section 16 and Rule 15 take effect with the main DPDP duties in May 2027; the work above prepares for both the open default and any restrictions that follow.${cite(1, 2)}</p>
`;
