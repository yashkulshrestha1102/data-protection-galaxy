// data/insight-content/data-breach-response-dpdp-part2.ts
// Part 2: grey zones, "becoming aware", Rule 7 element by element, drafting the notices, a first-72-hours timeline.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, callout, table, checklist } from "../guide-content/html";

export const BR_PART_2 = `
<h2 id="grey-zones">Grey zones: is it a breach?</h2>
<p>Because the DPDP Act has no risk threshold, the key question is whether an incident fits the definition in section 2(u) at all — unauthorised processing, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access, that compromises confidentiality, integrity or availability.${cite(1)} These cases come up most often:</p>
${table(
  ["Scenario", "Likely position", "Reasoning"],
  [
    ["An email with customer data sent to the wrong external person", "Breach", "Accidental disclosure compromising confidentiality, even if the recipient deletes it"],
    ["The same email sent to the wrong colleague with no need to see it", "Likely a breach", "Unauthorised access within the organisation can still compromise confidentiality; record the reasoning"],
    ["A stolen laptop with strong full-disk encryption and the key not compromised", "Arguable", "Confidentiality may not be compromised; document the encryption evidence and decision carefully"],
    ["Ransomware encrypts a database, with backups restored in two hours", "Breach", "Loss of access compromises availability; check also for data theft before encryption"],
    ["A system outage from a hardware fault with no data lost", "Usually not a personal data breach", "No unauthorised processing or loss; a business continuity event"],
    ["A failed phishing attempt with no credentials entered", "Not a breach", "A security incident to log, with no compromise of personal data"],
    ["A vendor's employee accesses customer records out of curiosity", "Breach", "Unauthorised processing by the processor; the Data Fiduciary remains responsible"],
    ["Records wrongly altered by a software bug", "Breach", "Accidental alteration compromising integrity"],
  ],
  "Is it a personal data breach?"
)}
<p class="lg-source-note">Applying section 2(u) of the DPDP Act.${cite(1)}</p>
${callout("warn", "Document every decision not to notify", "<p>Where you conclude an incident is not a personal data breach, record the facts, the reasoning and who decided. If the Board later disagrees, a reasoned record made at the time is far better than silence.</p>")}

<h2 id="awareness">When does the clock start?</h2>
<p>Rule 7 is triggered "on becoming aware" of a personal data breach, and the 72-hour report runs from that moment.${cite(2)} The Rules do not define awareness. A cautious reading is that awareness begins when the organisation has a reasonable degree of certainty that a breach involving personal data has occurred — not when the investigation ends, and not when the news reaches senior management. In practice:</p>
${checklist([
  "Treat an alert as a possible breach and start a timed log immediately",
  "Set a short triage window — hours, not days — to decide whether personal data is involved",
  "Record the time at which the organisation became aware, and why",
  "Make sure vendors, call centre teams and branch staff know to escalate at once, because their knowledge may be treated as the organisation's",
])}

<h2 id="rule7-detail">Rule 7, element by element</h2>
<h3>The notice to affected Data Principals</h3>
${table(
  ["Required element", "What to write"],
  [
    ["Description: nature, extent, timing and location", "What happened, roughly how many people and which data, when it happened and when it was discovered, and where (which system or service)"],
    ["Likely consequences for the person", "Concrete risks: phishing using their email, fraud attempts using their phone number, embarrassment from disclosed health data"],
    ["Mitigation measures taken or being taken", "What the organisation has done: closed access, reset credentials, engaged forensic experts, informed authorities"],
    ["Safety measures the person can take", "Specific steps: change a password, enable two-factor authentication, watch for messages claiming to be from the company"],
    ["Contact details of a person who can answer questions", "A named role, email and phone line staffed for the incident"],
  ],
  "Notice to affected people"
)}
<p>The notice must be concise, clear and plain, sent without delay, through the person's user account or the communication method registered with the Data Fiduciary.${cite(2)} A press release or website banner alone does not meet this, though it may supplement direct notice.</p>

<h3>The two reports to the Board</h3>
${table(
  ["Stage", "Content under Rule 7(2)"],
  [
    ["Initial intimation — without delay", "A description of the breach, including its nature, extent, timing and location of occurrence, and likely impact"],
    ["Detailed report — within 72 hours, or longer if the Board allows on written request", "Updated and detailed information; broad facts about the events, circumstances and reasons; mitigation measures implemented or proposed; any findings about the person who caused the breach; remedial measures to prevent recurrence; and a report on the intimations given to affected Data Principals"],
  ],
  "Board reports"
)}
<p class="lg-source-note">Rule 7 of the DPDP Rules, 2025.${cite(2)} The Board's portal went live in November 2026 with Consent Manager registration; check the portal for the current channel for breach intimations as the Board's functions are operationalised.${cite(5)}</p>

<h2 id="first-72">The first 72 hours, hour by hour</h2>
${table(
  ["Time from awareness", "Actions"],
  [
    ["0–1 hour", "Open the incident log; convene the response team; preserve evidence; start containment"],
    ["1–6 hours", "Confirm whether the incident is CERT-In reportable and file within 6 hours of noticing it; notify sector regulators where their rules require; alert insurers"],
    ["6–24 hours", "Send the initial intimation to the Data Protection Board; identify affected people and data; draft the notice to individuals"],
    ["24–48 hours", "Send notices to affected people; open the helpline; brief the board of directors; coordinate with vendors"],
    ["48–72 hours", "Complete the detailed report to the Board, or request more time in writing with reasons; update CERT-In and regulators as needed"],
    ["After 72 hours", "Continue investigation and remediation; send updates; run the lessons-learned review"],
  ],
  "A practical timeline"
)}
<p class="lg-source-note">Combining Rule 7 and the CERT-In directions.${cite(2, 3)} The initial Board intimation and the notices to individuals are both required "without delay" — the timings above are targets, not safe harbours.</p>
`;
