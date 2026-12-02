// data/insight-content/consent-management-platform-dpdp-part6.ts
// Part 6: preference centre design, consent receipts, assisted-channel scripts, evidence pack for a Board inquiry,
// retention of consent records.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns · 4 TRAI 2025).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CMP_PART_6 = `
<h2 id="preference-centre">Designing the preference centre</h2>
<p>Section 6(4) requires withdrawal to be as easy as giving consent, and Rule 3 requires the notice to give the link and means to withdraw consent and exercise rights.${cite(1, 2)} The preference centre is where those requirements become real. A good one is reachable in one step from every channel — the website footer, the app's account menu, a link in every marketing message — and answers the person's questions without sending them elsewhere.</p>
${table(
  ["Section", "What it shows"],
  [
    ["Your choices", "Every consent-based purpose with its current state, a plain description and a toggle"],
    ["Channels", "Separate switches for email, SMS, WhatsApp, calls and push where marketing is involved"],
    ["What we do without consent", "A short explanation of processing based on section 7, such as order handling, so people understand why it is not a toggle"],
    ["History", "When each choice was made or changed, and through which channel"],
    ["Your rights", "Links to request access, correction or erasure, to nominate, and to raise a grievance"],
    ["Complaints", "How to complain to you and to the Data Protection Board"],
    ["Language", "A selector for the notice languages you support"],
  ],
  "Preference centre layout"
)}
${checklist([
  "Reachable without logging in for marketing choices, using a secure link sent to the contact",
  "Changes take effect immediately and show a confirmation",
  "No \"are you sure?\" loops or guilt-laden wording when switching off",
  "Same choices visible on web and app",
  "Accessible on small screens and with screen readers",
])}
<p>Avoid the dark patterns the 2023 guidelines list — particularly interface interference and confirm shaming — in the preference centre as much as in the original consent request.${cite(3)}</p>

<h2 id="receipts">Consent receipts</h2>
<p>A consent receipt is a confirmation sent to the person after they consent or change a choice: what they agreed to, when, and how to change it. The Act does not require receipts, but they help in three ways — people can find their way back to the preference centre, disputes are easier to resolve, and the receipt itself is supporting evidence under section 6(10).${cite(1)}</p>
<blockquote><p><strong>Your privacy choices at [Brand]</strong> — On 12 June 2027 you chose: offers by email — yes; offers on WhatsApp — no; personalised recommendations — yes. Change these at any time: [link]. Reference: C-88213-v4.</p></blockquote>
<p>Send receipts on the channel the person used, keep them short, and never bundle marketing into them.</p>

<h2 id="assisted">Assisted-channel capture</h2>
<p>Call centres, branches and field agents collect a large share of Indian consents, and they are where proof is weakest. The CMP should make the right behaviour the easy one for staff.</p>
${table(
  ["Channel", "Capture method", "Evidence"],
  [
    ["Call centre", "Agent reads the short notice or sends it by SMS; customer agrees verbally or replies to the SMS; agent records the choice in the CMP screen", "Call ID or recording reference; SMS reply"],
    ["Branch or store", "Customer reads the notice on a tablet and taps their own choices; or confirms by OTP on their phone", "Tablet session record; OTP confirmation"],
    ["Field agent", "Notice shown on the agent's app; customer confirms by OTP", "OTP confirmation; time and location stamp"],
    ["Paper form", "Notice printed on the form; tick box completed by the customer; form scanned and linked", "Scanned image linked to the record"],
  ],
  "Capturing consent through people"
)}
${callout("warn", "Staff must not choose for customers", "<p>Agents ticking boxes on a customer's behalf, or a default answer recorded when the customer said nothing, produce records that will not survive a complaint. Design capture so that the customer's own action — a tap, a reply, an OTP — is recorded.</p>")}

<h2 id="evidence-pack">Preparing an evidence pack</h2>
<p>If a person complains to the Board that they never consented, the Board can inquire, and the burden of proving notice and consent is on the Data Fiduciary.${cite(1)} The CMP should let you produce, within hours, an evidence pack for any person:</p>
${checklist([
  "Every consent and withdrawal event for that person, with timestamps and channels",
  "The exact notice text and language version shown at each event",
  "The evidence reference for each event — form submission, OTP, call ID, keyword reply",
  "Propagation logs showing when each withdrawal reached each downstream system",
  "The purpose definitions in force at the time",
  "A short cover note explaining how to read the records",
])}
<p>Practise producing a pack for a test person every quarter. If it takes days, the records are not good enough.</p>

<h2 id="record-retention">How long to keep consent records</h2>
<p>Consent records are personal data too, so section 8(7)'s erasure duty applies to them once their purpose is served — but their purpose is proof, which lasts as long as you might need to show that consent existed.${cite(1)} Rules 6(1)(e) and 8(3) set a minimum of one year for processing logs.${cite(2)}</p>
${table(
  ["Record", "Suggested retention"],
  [
    ["Active consents", "As long as the consent is relied on"],
    ["Withdrawn consents and withdrawal events", "A defined period after withdrawal to cover complaints and inquiries — commonly a few years"],
    ["Notice versions", "As long as any consent given under them is retained"],
    ["Propagation logs", "At least one year, and as long as the related withdrawal record"],
    ["Records of people who never consented (denials)", "Only as long as needed to avoid asking again too soon and to prove the denial was respected"],
  ],
  "Retention of consent records"
)}
<p>Write the periods into your retention schedule and configure them in the CMP, so that records do not live forever by default.</p>
`;
