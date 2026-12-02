// data/insight-content/data-breach-response-dpdp-part4.ts
// Part 4: processor contract clauses, templates for the notices, the breach register, after the report — inquiry,
// voluntary undertakings and penalty factors.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, callout, table } from "../guide-content/html";

export const BR_PART_4 = `
<h2 id="vendor-clauses">Breach clauses for processor contracts</h2>
<p>The Data Fiduciary must engage processors only under a valid contract and remains responsible for their processing (section 8(1)–(2)), and Rule 6 requires appropriate contract provisions for reasonable security safeguards.${cite(1, 2)} Because the Fiduciary's clock starts when it becomes aware, slow vendor notice can make the 72-hour report impossible.</p>
${table(
  ["Clause", "Suggested content"],
  [
    ["Notice to the Fiduciary", "Without undue delay and within a fixed number of hours of the processor becoming aware — commonly 24 hours or less"],
    ["Content of notice", "The facts the Fiduciary needs for Rule 7: nature, extent, timing, location, data and people affected, mitigation taken"],
    ["Ongoing updates", "Regular updates until closure, and a final root-cause report"],
    ["Cooperation", "Help with notices, regulator questions, forensics and evidence"],
    ["No direct notices", "The processor does not notify the Board, regulators or individuals on the Fiduciary's behalf unless instructed or required by law"],
    ["CERT-In coordination", "Clarity on who reports to CERT-In where both parties are covered"],
    ["Sub-processors", "The same obligations flow down"],
    ["Costs", "Allocation of notification, helpline and remediation costs"],
  ],
  "Processor breach clauses"
)}
<p>See the <a href="/insight/data-processing-agreement-dpdp">data processing agreement checklist</a>.</p>

<h2 id="templates">Templates</h2>
<h3>Notice to affected people — outline</h3>
${table(
  ["Section", "Sample wording"],
  [
    ["What happened", "\"On [date], we discovered that an unauthorised person accessed our [system]. The access took place between [dates].\""],
    ["What data was involved", "\"The information involved your name, email address and order history. Your payment card details were not involved.\""],
    ["What this means for you", "\"You may receive emails or calls pretending to be from us that use these details.\""],
    ["What we have done", "\"We closed the access, reset affected passwords, engaged independent security experts and informed the authorities.\""],
    ["What you can do", "\"Change your password, turn on two-step verification and be careful with messages asking for payment or OTPs.\""],
    ["Contact", "\"Our incident team can be reached at [email] and [phone], [hours].\""],
  ],
  "Notice outline"
)}
<p class="lg-source-note">Structured on the elements in Rule 7(1).${cite(2)}</p>
<h3>Initial intimation to the Board — outline</h3>
${table(
  ["Field", "Content"],
  [
    ["Data Fiduciary", "Legal name, registered address, contact person"],
    ["Nature of the breach", "Type of incident and how it was discovered"],
    ["Extent", "Approximate number of Data Principals and categories of personal data"],
    ["Timing", "When it occurred, if known, and when the organisation became aware"],
    ["Location", "Systems, services or premises involved"],
    ["Likely impact", "The main risks to affected people"],
    ["Next steps", "Containment underway and expected time for the detailed report"],
  ],
  "Initial intimation outline"
)}
<p class="lg-source-note">Structured on Rule 7(2)(a).${cite(2)}</p>

<h2 id="register">The breach register</h2>
<p>Keep a register of every incident assessed, including those found not to be breaches. It is the backbone of the 72-hour report, a record of reasoning, and evidence of a functioning programme.</p>
${table(
  ["Field", "Purpose"],
  [
    ["Incident ID and title", "Tracking"],
    ["Time detected and time of awareness", "Shows when the Rule 7 clock started"],
    ["Description and systems involved", "Facts for reports"],
    ["Personal data and number of people", "Scope of notices"],
    ["Breach decision and reasoning", "Supports notification or non-notification"],
    ["Notices sent: Board, individuals, CERT-In, regulators, clients", "Proof of compliance, with times"],
    ["Containment and remediation actions", "Mitigation record"],
    ["Root cause and lessons learned", "Prevention of recurrence"],
    ["Owner and closure date", "Accountability"],
  ],
  "Breach register fields"
)}

<h2 id="after-report">After the report: inquiry, undertakings and penalties</h2>
<p>A breach intimation can lead the Data Protection Board to inquire. The Board may act on an intimation of a personal data breach, as well as on complaints, government references and court directions (section 27), and conducts its proceedings under section 28.${cite(1)} During or before an inquiry, the Board may accept a voluntary undertaking from the Data Fiduciary — for example, to take specified remedial steps within a set time — which bars proceedings on its contents unless the undertaking is breached (section 32).${cite(1)}</p>
<p>If the Board finds a significant breach of the Act, it may impose a penalty after giving an opportunity of being heard. In deciding the amount, it must consider the nature, gravity and duration of the breach; the type and nature of the personal data affected; whether the breach is repetitive; any gain made or loss avoided; whether action was taken to mitigate the effects and how timely and effective it was; whether the penalty is proportionate and effective; and the likely impact on the person (section 33(2)).${cite(1)}</p>
${callout("tip", "Your response is part of your defence", "<p>Timely notices, effective containment and genuine remediation are factors the Board must weigh. A well-run response does not cancel a breach, but it directly affects the outcome.</p>")}
<p>Appeals from Board orders lie to the Appellate Tribunal within 60 days (section 29).${cite(1)} The DPDP Act provides for penalties paid to the Government rather than compensation to affected individuals.${cite(1)}</p>
`;
