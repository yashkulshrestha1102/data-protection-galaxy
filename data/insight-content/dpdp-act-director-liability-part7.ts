// data/insight-content/dpdp-act-director-liability-part7.ts
// Part 7: officers beyond the board, the DPO, groups and nominee directors, foreign-owned subsidiaries, government
// companies, reliance and delegation, skills, resourcing, a board timeline to May 2027, the director's post-incident checklist.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DL_PART_7 = `
<h2 id="officers">Officers beyond the board</h2>
${table(
  ["Role", "Typical data protection responsibility", "Personal exposure under the DPDP Act"],
  [
    ["Chief executive", "Sets priorities and resources; owns the overall programme", "None directly; company law and IT Act section 85 considerations apply"],
    ["Chief technology or information officer", "Systems, architecture, security engineering", "None directly; expected to show reasonable safeguards were designed and run"],
    ["Chief information security officer", "Security operations, incident response, CERT-In reporting", "None directly; sector rules such as the RBI's IT governance directions define the role"],
    ["Data Protection Officer or privacy lead", "Compliance programme, notices, rights, breach notices, Board liaison", "None directly; for SDFs, the DPO is responsible to the board of directors"],
    ["Company secretary", "Board processes, minutes, disclosures, secretarial compliance", "None directly; company law duties as a key managerial person"],
  ],
  "Senior officers and data protection"
)}
<p class="lg-source-note">DPDP Act sections 8–10; RBI IT governance directions; commentary on rising executive accountability.${cite(1, 4, 8)}</p>
<p>Section 35 of the DPDP Act protects the Central Government, the Data Protection Board and its members, officers and employees for actions taken in good faith under the Act. It does not extend to a company's own directors or staff.${cite(1)}</p>

<h2 id="dpo-independence">The DPO and the board</h2>
<p>For an SDF, the DPO must be an individual responsible to the board of directors or similar governing body.${cite(1)} Even where an organisation is not an SDF, giving the privacy lead direct access to the board or a committee helps directors hear about problems before they become incidents. The board should protect that access and make sure the role is not reduced to a mailbox.</p>
${callout("tip", "A direct line to the board", "<p>A short private session between the audit or risk committee and the DPO or privacy lead once a year — without management present — is a simple way to surface concerns that might otherwise be filtered.</p>")}

<h2 id="groups-nominees">Group companies and nominee directors</h2>
<p>Each company in a group is a separate Data Fiduciary for its own processing.${cite(1)} A director sitting on the boards of several group companies has duties to each. Sharing customer data between group companies needs its own lawful basis and notices, and a group policy does not replace each board's oversight of its own company's compliance.</p>
<p>Nominee directors appointed by investors owe the same duties to the company as other directors. Investors increasingly ask portfolio companies about DPDP readiness in due diligence and board reporting; a nominee director is often the person who raises it.</p>

<h2 id="foreign-subsidiaries">Indian subsidiaries of foreign groups</h2>
<p>An Indian subsidiary that decides how Indian customers' or employees' data is used is a Data Fiduciary in India, even where global policies are set by the parent.${cite(1)} Its directors should check that group policies have been adapted to the DPDP Act — for example on breach notice to every affected person, children's consent up to 18 and the absence of a legitimate interests ground — and that someone in India owns compliance. See <a href="/insight/gdpr-compliance-guide">GDPR compliance guide</a> for where group GDPR programmes differ.</p>

<h2 id="government-companies">Government companies and public bodies</h2>
<p>The State and its instrumentalities process personal data under specific legitimate uses for subsidies, benefits, services and functions under law (section 7), and the Government may exempt notified instrumentalities from the Act's provisions (section 17(2)(a)).${cite(1)} A government company should not assume it is exempt: unless a notification covers it, the Act applies, and its board has the same Companies Act duties as any other.</p>

<h2 id="reliance">Reliance, delegation and skills</h2>
<p>Boards cannot run data protection programmes themselves; they rely on management and advisers. Reliance is reasonable when the board has appointed competent people, given them resources, received regular reports and acted on warning signs. It is weakest when reports are absent or problems were reported and not followed up.${cite(4, 6)}</p>
${checklist([
  "Make sure at least one director or committee member understands technology and data risk, as the RBI expects of IT Strategy Committee members",
  "Use external experts for periodic independent reviews",
  "Record resourcing decisions — budget approvals and refusals are part of the oversight record",
  "Ask for plain-language reporting, not only technical metrics",
])}

<h2 id="board-timeline">A board timeline to May 2027</h2>
${table(
  ["When", "Board action"],
  [
    ["Now", "Assign accountability; receive a gap assessment; approve a plan and budget"],
    ["Within six months", "Approve the data protection policy; confirm committee oversight; review breach readiness"],
    ["Before May 2027", "Receive confirmation that notices, consent, rights, breach notices, vendor contracts and retention meet the Act and Rules"],
    ["After May 2027", "Regular reporting, annual review and, for SDFs, annual DPIA and audit findings"],
  ],
  "Board timeline"
)}
<p class="lg-source-note">Most DPDP duties apply 18 months after the DPDP Rules were notified on 13 November 2025.${cite(2, 12)}</p>

<h2 id="post-incident-director">A director's questions after a major incident</h2>
${checklist([
  "When did the company become aware, and were the Board and affected people notified without delay?",
  "Was the 72-hour report filed, and was CERT-In informed where required?",
  "What was the root cause, and had it been flagged before?",
  "What is the company's position on penalties, undertakings and communications?",
  "What resources are needed for remediation, and who owns each action?",
  "How will the board track closure, and when will it next be briefed?",
])}
<p class="lg-source-note">Rule 7, the CERT-In directions and section 33(2) of the DPDP Act.${cite(1, 2, 9)} See <a href="/insight/data-breach-response-dpdp">data breach response</a>.</p>
`;
