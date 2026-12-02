// data/insight-content/dpdp-act-director-liability-part3.ts
// Part 3: Companies Act duties — section 166, the directors' responsibility statement, risk management disclosures,
// audit committees and vigil mechanisms, independent directors, secretarial audit.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DL_PART_3 = `
<h2 id="companies-act">Companies Act duties that bring data protection to the board</h2>
<p>For a company, the DPDP Act is an "applicable law" like any other, and the Companies Act, 2013 sets out how directors must approach compliance with applicable laws.${cite(5)}</p>
${table(
  ["Provision", "What it requires", "Data protection meaning"],
  [
    ["Section 166(2)", "Act in good faith to promote the company's objects for the benefit of members as a whole, and in the best interests of the company, employees, shareholders, community and environment", "A breach affecting customers and employees is a stakeholder harm the board must weigh"],
    ["Section 166(3)", "Exercise duties with due and reasonable care, skill and diligence and exercise independent judgment", "Directors should understand the company's main data risks and challenge management on them"],
    ["Section 134(5)(f)", "The directors' responsibility statement must state that directors devised proper systems to ensure compliance with all applicable laws and that those systems were adequate and operating effectively", "Directors sign a statement that covers compliance systems for the DPDP Act"],
    ["Section 134(5)(e)", "For listed companies, that internal financial controls were laid down and were adequate and operating effectively", "Controls over systems that hold personal data often overlap with financial controls"],
    ["Section 134(3)(n)", "The board's report must include a statement on the development and implementation of a risk management policy", "Data protection and cyber risk belong in the risk policy"],
    ["Section 177", "Audit committees evaluate internal financial controls and risk management systems; specified companies must have a vigil mechanism", "Committees can review data protection controls; whistleblowers can raise data misuse"],
    ["Section 204", "Secretarial audit for specified companies", "The audit can cover compliance with the DPDP Act as an applicable law"],
  ],
  "Companies Act provisions"
)}
<p class="lg-source-note">Companies Act, 2013; commentary on directors' duties and on extending board reports and secretarial audit to DPDP compliance.${cite(4, 5)}</p>
<p>The directors' responsibility statement is the most concrete link. A board that has never discussed data protection, never seen a report on DPDP readiness and has no evidence of a compliance system would find it hard to stand behind a statement that proper systems exist and are operating effectively.${cite(5)}</p>

<h2 id="independent-directors">Independent and non-executive directors</h2>
<p>Section 149(12) limits the liability of independent and non-executive directors. They are liable only for acts of omission or commission by the company that occurred with their knowledge, attributable through board processes, and with their consent or connivance, or where they had not acted diligently.${cite(6)}</p>
${table(
  ["Element of section 149(12)", "What it means in a data protection context"],
  [
    ["Knowledge attributable through board processes", "What appears in board papers and minutes is treated as known to directors"],
    ["Consent or connivance", "Approving or tolerating a known non-compliant practice"],
    ["Lack of diligence", "Failing to ask questions or follow up when board papers reveal data protection problems"],
  ],
  "Independent directors and data protection"
)}
${callout("warn", "Board papers cut both ways", "<p>A board paper that flags a serious data protection gap puts directors on notice. Diligence then means asking what is being done and following up at the next meeting. Directors who note the risk and never return to it are less protected than those who track it to closure.</p>")}

<h2 id="board-report">Disclosure in the board's report</h2>
<p>The ICSI has suggested disclosing the company's DPDP compliance posture in the board's report under section 134 — for example the consent framework, audit outcomes and breach notifications — and extending the secretarial audit under section 204 to cover DPDP compliance.${cite(5)} Disclosures should be accurate and proportionate; overstating readiness creates its own risk.</p>
${checklist([
  "Include data protection and cyber risk in the risk management policy and the section 134(3)(n) statement",
  "Make sure the directors' responsibility statement is supported by evidence of DPDP compliance systems",
  "Brief the secretarial auditor on the DPDP programme and evidence",
  "Route material incidents to the audit or risk committee promptly",
  "Record board discussions and decisions on data protection in the minutes",
])}

<h2 id="company-secretary">The company secretary's role</h2>
<p>Company secretaries are well placed to connect the DPDP programme with board processes: placing data protection on the agenda, maintaining evidence for the responsibility statement, coordinating the secretarial audit and keeping minutes that show informed oversight. The ICSI has described the company secretary as a natural data governance officer for this reason.${cite(5)}</p>
`;
