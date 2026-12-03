// data/insight-content/data-protection-board-portal-launch-2026-part6.ts
// Part 6: a guide for individuals, other remedies meanwhile, how the Board differs from sector regulators,
// telling customers about the Board in notices, a management briefing.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const DPB_PART_6 = `
<h2 id="for-individuals">A guide for individuals</h2>
<p>For Data Principals, the Board is the end of a process, not the start. From 13 May 2027, the route will look like this:${cite(3, 4)}</p>
${steps([
  { title: "Contact the business", body: "Use the contact details in its privacy notice — the DPO or the person it has named to answer questions — and describe the problem clearly." },
  { title: "Use the grievance process", body: "Raise a formal grievance. The business must respond within the period it publishes, which cannot exceed 90 days." },
  { title: "Keep records", body: "Save notices, screenshots, emails, complaint numbers and replies." },
  { title: "Complain to the Board", body: "If the grievance is not resolved, complain to the Board, expected to be through its digital systems." },
  { title: "Take part in the inquiry", body: "Respond to the Board's requests; proceedings are expected to be online." },
  { title: "Know the outcome", body: "The Board can direct remedies and impose penalties paid to the Government. It does not award compensation under the DPDP Act." },
])}
${checklist([
  "Say which business and which service the complaint concerns",
  "Explain what happened, when, and which personal data was involved",
  "Attach the grievance and the business's reply, or note that it did not reply",
  "Say what outcome you want — correction, erasure, stopping processing, information",
])}

<h2 id="meanwhile">Other remedies in the meantime</h2>
<p>Until the Board's complaint functions start — and alongside them afterwards — other routes remain available depending on the facts: the business's own grievance process; consumer commissions under consumer protection law for deficient services or unfair trade practices; sector complaint systems such as the RBI's ombudsman scheme for regulated financial entities; cyber crime reporting for fraud or hacking; and the courts. The DPDP Act bars civil courts from matters the Board is empowered to decide (section 39), so the right forum depends on the nature of the claim.${cite(3, 8)}</p>

<h2 id="vs-regulators">How the Board differs from sector regulators</h2>
${table(
  ["Point", "Data Protection Board", "Sector regulators"],
  [
    ["Remit", "Personal data protection across all Data Fiduciaries", "Conduct, prudential and operational matters in one sector"],
    ["Main trigger", "Complaints, breach intimations, references and court directions", "Supervision, inspections and reports"],
    ["Tools", "Directions, undertakings, penalties, references for blocking", "Directions, licence conditions, penalties under sector laws"],
    ["Process", "Digital by design", "Varies by regulator"],
    ["Appeals", "Appellate Tribunal (TDSAT)", "Under each sector's statute"],
  ],
  "Board and sector regulators"
)}
<p class="lg-source-note">DPDP Act sections 27–39.${cite(3)} See <a href="/insight/sector-specific-data-protection">sector-specific data protection</a>.</p>

<h2 id="notice-board">Telling customers about the Board</h2>
<p>Rule 3 requires every notice to include a communication link and description of how the Data Principal can withdraw consent, exercise rights and make a complaint to the Board.${cite(4)} Sample wording for a notice, to use once the Board's complaint process is published:</p>
${table(
  ["Element", "Sample wording"],
  [
    ["Grievance first", "\"If you have a concern about how we handle your personal data, contact our grievance officer at [contact]. We will respond within [period, not more than 90 days].\""],
    ["Board route", "\"If you are not satisfied with our response, you may complain to the Data Protection Board of India through its official website, dpbi.gov.in.\""],
    ["Rights", "\"You can ask us for a summary of your personal data, correct or erase it, withdraw consent and nominate a person to exercise your rights.\""],
  ],
  "Notice wording"
)}
${callout("tip", "Keep the Board link current", "<p>Point to the Board's official website rather than a deep link that may change, and review the wording once the Board publishes its complaint procedure.</p>")}

<h2 id="management-briefing">A short management briefing</h2>
${table(
  ["Message", "Detail"],
  [
    ["What happened", "The Board's portal is live for Consent Manager registration from 13 November 2026"],
    ["What it means for us", "No registration needed unless we plan to be a Consent Manager"],
    ["What has not changed", "Our main DPDP obligations still start on 13 May 2027"],
    ["Uncertainty", "Board members not yet appointed; Supreme Court challenges pending with no stay"],
    ["What we are doing", "Grievance, breach reporting and records readiness for the Board's functions"],
  ],
  "Briefing points"
)}
<p class="lg-source-note">PIB, Rule 1 and trackers of the Board's status.${cite(2, 5, 10, 11)}</p>
`;
