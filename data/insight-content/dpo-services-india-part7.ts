// data/insight-content/dpo-services-india-part7.ts
// Part 7: groups and multinationals, EU and UK representatives, budgeting, provider reviews, documentation,
// working with the Board, external counsel, confidentiality.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPO_PART_7 = `
<h2 id="groups">Groups and multinationals</h2>
<p>Multinational groups often have a global or regional privacy officer outside India. Under the DPDP Act, each Indian Data Fiduciary is responsible for its own compliance, and an Indian entity notified as an SDF must have a DPO based in India who is responsible to its board.${cite(1)} A common structure:</p>
${table(
  ["Level", "Role"],
  [
    ["Group", "Global privacy officer sets standards, tools and methods"],
    ["Region", "Regional lead coordinates across countries"],
    ["India entity (not SDF)", "Named privacy lead and Rule 9 contact, supported by group and local advisers"],
    ["India entity (SDF)", "DPO based in India, responsible to the Indian board, working within group standards"],
    ["EU operations", "GDPR DPO where required, and an EU representative for entities without an EU establishment"],
  ],
  "Privacy roles in a group"
)}
<p>Make sure group policies are adapted for Indian law: no legitimate-interests ground, under-18 children, breach intimation to the Board and every affected person, and published grievance periods.</p>

<h2 id="representatives">EU and UK representatives</h2>
<p>GDPR Article 27 requires a controller or processor not established in the EU, but subject to the GDPR under Article 3(2), to designate a representative in an EU member state where the people concerned are, with limited exceptions for occasional, low-risk processing.${cite(3)} The UK GDPR has an equivalent requirement for a UK representative. Representatives act as a contact point for authorities and individuals and keep a copy of the records of processing; they are not DPOs, and appointing one does not transfer the company's responsibility.</p>
${checklist([
  "Check whether you offer goods or services to, or monitor, people in the EU or UK",
  "Check whether the occasional, low-risk exception genuinely applies",
  "Appoint a representative in writing and name them in the privacy notice",
  "Give the representative your records of processing and an escalation route",
])}

<h2 id="budget">Budgeting the DPO function</h2>
${table(
  ["Cost line", "In-house", "Outsourced"],
  [
    ["People", "Salary of DPO and team; recruitment", "Retainer or project fees"],
    ["Expertise gaps", "External counsel and specialists", "Usually included in scope"],
    ["Tools", "Inventory, consent, rights request and DPIA tools", "Sometimes provided; check ownership"],
    ["Training", "Courses and conferences for the team", "Included or charged separately"],
    ["Incidents", "Internal time and external forensics", "Incident days often extra"],
  ],
  "Cost comparison"
)}
<p>For most companies that are not SDFs, a hybrid model — one internal owner plus an external service — gives the best balance of cost and capability.</p>

<h2 id="provider-review">Reviewing a provider every quarter</h2>
${checklist([
  "Did the provider meet response times and deliverable dates?",
  "Is the roadmap on track, and what is at risk?",
  "What incidents occurred, and how did the provider perform?",
  "What did the provider learn about our business this quarter?",
  "Are we getting senior attention, or has work drifted to junior staff?",
  "What should change in scope or priorities next quarter?",
])}

<h2 id="documentation">Documentation the DPO keeps</h2>
${table(
  ["Record", "Why"],
  [
    ["Record of processing", "Foundation for notices, rights, retention and audits"],
    ["Notice and consent versions", "Proof under section 6(10)"],
    ["Rights and grievance log", "Evidence of handling within published timelines (Rule 14)"],
    ["Breach register", "Rule 7 intimations and assessments of incidents not reported"],
    ["Vendor register and DPAs", "Section 8(2) contracts and oversight"],
    ["Project review records", "Evidence of privacy by design"],
    ["DPIAs", "Risk assessments; annual for SDFs under Rule 13"],
    ["Board reports and minutes", "Oversight"],
    ["Training records", "Organisational measures"],
  ],
  "The DPO's records"
)}
<p class="lg-source-note">Obligations under sections 6, 8 and 10 and Rules 7, 13 and 14.${cite(1, 2)}</p>

<h2 id="working-with-board">Working with the Data Protection Board</h2>
<p>The Board functions as a digital office, and complaints, intimations and inquiries run through its portal. The DPO or contact person is usually the company's main point of contact. Keep one channel, internal approval for submissions, a record of every exchange and a clear escalation to legal counsel and leadership when an inquiry begins. Consider early whether a voluntary undertaking under section 32 could resolve a matter.${cite(1)}</p>

<h2 id="counsel">When to bring in external counsel</h2>
<ul>
  <li>When the Board opens an inquiry or issues directions.</li>
  <li>When a breach is large, involves sensitive data or attracts media attention.</li>
  <li>When interpretation is genuinely uncertain and the business impact is high.</li>
  <li>When a dispute with a vendor or partner involves data protection liabilities.</li>
  <li>When regulators in several countries are involved.</li>
</ul>

${callout("info", "Confidentiality and trust", "<p>A DPO sees sensitive business plans, incidents and people's data. Strong confidentiality, discretion and a reputation for fairness are as important as legal knowledge — staff will only bring problems to a DPO they trust.</p>")}
`;
