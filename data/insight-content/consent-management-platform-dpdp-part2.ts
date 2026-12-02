// data/insight-content/consent-management-platform-dpdp-part2.ts
// Part 2: evaluation criteria in depth and a weighted scoring matrix.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns · 4 TRAI 2025).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CMP_PART_2 = `
<h2 id="evaluate">Evaluation criteria</h2>
<p>Evaluate vendors against your own purposes and channels, not against a generic feature list. The criteria below cover what DPDP compliance needs; weight them according to your business.</p>

<h3 id="channels">1. Channel coverage</h3>
<p>Consent is collected wherever personal data is collected. In India that often means assisted and offline channels as much as websites.</p>
${table(
  ["Channel", "What the CMP must support"],
  [
    ["Website", "Banner and notice, tracker blocking, preference centre, consent APIs for forms"],
    ["Mobile apps", "Native SDKs for Android and iOS; consent screens before SDKs initialise; in-app preference centre"],
    ["Call centres", "Agent interface to read or send the notice and record choices, with call reference as evidence"],
    ["Stores and branches", "Tablet or kiosk capture; OTP confirmation to the customer's phone; staff unable to tick on the customer's behalf"],
    ["Field agents", "Mobile capture that works offline and syncs later, with time and location stamps"],
    ["SMS and WhatsApp", "Keyword or button opt-in and STOP opt-out written back to the CMP"],
    ["Email", "Sign-up forms, double opt-in, unsubscribe links writing back to the CMP"],
    ["Paper forms", "Digitisation workflow that links the scanned form to the record"],
  ],
  "Channels a DPDP CMP should cover"
)}

<h3 id="languages">2. Languages and accessibility</h3>
<p>Section 5(3) lets a person choose to read the notice in English or any language in the Eighth Schedule to the Constitution, and section 6(3) applies the same choice to consent requests.${cite(1)}</p>
${checklist([
  "Notices and preference centre available in the Eighth Schedule languages your customers use",
  "Correct rendering of Indic scripts on web and app, including small screens",
  "A language selector that the person controls, defaulting sensibly",
  "Translation workflow with versioning, so each language version has its own record",
  "Accessibility: screen-reader support, keyboard navigation, sufficient contrast, plain wording",
])}

<h3 id="parental">3. Children and parental consent</h3>
${checklist([
  "Age gate before collecting more than what age checking needs",
  "Link between a child's record and a verified parent's record",
  "Record of the Rule 10 verification method and result",
  "Purposes that are blocked entirely for children, such as targeted advertising, which section 9(3) prohibits",
  "Support for lawful guardians of persons with disability under Rule 11",
])}
<p>See the <a href="/insight/edtech-childrens-data-dpdp">children's data playbook</a> for the verification flow itself.</p>

<h3 id="consent-manager-ready">4. Consent Manager readiness</h3>
<p>From May 2027 a Data Principal may give, manage, review and withdraw consent through a registered Consent Manager (section 6(7)).${cite(1)} Ask vendors how they will accept consent requests and withdrawals through Consent Managers once the Data Protection Board publishes technical standards, and whether they have a roadmap for interoperability.</p>

<h3 id="integrations">5. Integrations and propagation</h3>
<p>Withdrawal must stop processing at you and your processors (section 6(6)).${cite(1)} The CMP is only as good as its connections.</p>
${table(
  ["System", "Integration needed"],
  [
    ["CRM and customer data platform", "Real-time consent state per purpose; suppression on withdrawal"],
    ["Email service provider", "Subscribe and unsubscribe in both directions"],
    ["SMS gateway and WhatsApp business solution provider", `Opt-in and opt-out sync, including STOP replies; promotional opt-outs also matter under TRAI's rules${cite(4)}`],
    ["Ad platforms", "Remove withdrawn people from custom audiences; pass consent signals with conversion data"],
    ["Analytics and tag manager", "Consent state controls which tags fire"],
    ["Data warehouse", "Consent tables joined to customer data so analysts query only consented records"],
    ["Data Processors and partners", "Withdrawal notices sent and acknowledged"],
  ],
  "Integrations a CMP must support"
)}
${checklist([
  "Documented APIs and webhooks for consent changes",
  "Ready connectors for your main tools",
  "Delivery status and retries for each downstream system",
  "Alerts when a sync fails",
  "Ability to confirm downstream suppression or deletion",
])}

<h3 id="identity">6. Identity and cross-channel records</h3>
<p>A person may browse anonymously, sign up with an email, buy in a store with a phone number and install the app later. If each channel keeps its own record, a withdrawal in one place will not reach the others.</p>
${checklist([
  "Anonymous records (cookie or device ID) that can be linked to a known customer after login",
  "Rules for merging records — the most recent choice per purpose wins, unless your policy says otherwise",
  "Separate records per legal entity in a group",
  "No linking that the notice does not describe",
])}

<h3 id="performance">7. Performance and reliability</h3>
<p>A slow banner script hurts page speed, and an unavailable consent API can block sign-ups or — worse — make systems default to "consented". Ask for the script size and load behaviour, API latency and availability commitments, and confirm that failures default to "no consent" for non-essential purposes.</p>

<h3 id="security">8. Security and hosting</h3>
<p>The CMP vendor processes your customers' identifiers and consent histories, so section 8(5) and Rule 6 apply to what it does on your behalf.${cite(1, 2)}</p>
${checklist([
  "Encryption in transit and at rest; masking of identifiers in the admin console",
  "Role-based access with single sign-on and multi-factor authentication for admins",
  "Audit logs of admin actions, retained for at least one year",
  "Backups and tested recovery",
  "Hosting location options, including India, and a published sub-processor list",
  "Breach notice to you within hours, not days, so you can meet Rule 7's 72-hour report to the Board",
  "Independent security certifications or audit reports",
])}

<h3 id="admin">9. Administration and governance</h3>
${checklist([
  "Notice editor with drafts, approvals and version history",
  "Roles separating legal (notice text), marketing (campaign use) and engineering (integration)",
  "Change log for purposes and configurations",
  "Environment separation for testing",
])}

<h3 id="design">10. Design controls</h3>
<p>The 2023 dark patterns guidelines list practices such as interface interference, forced action, nagging and confirm shaming.${cite(3)} Templates that make "Accept" bright and "Reject" hard to find, or that re-prompt after every refusal, create risk under both regimes.</p>
${checklist([
  "Templates with equal-weight accept and reject",
  "No pre-ticked purposes",
  "Configurable re-prompt intervals",
  "Full control over wording, without vendor defaults that pressure users",
])}

<h2 id="scoring">A weighted scoring matrix</h2>
<p>Score each shortlisted vendor from 0 (not supported) to 5 (fully supported, proven in your pilot), multiply by the weight, and compare totals. Adjust weights to your business — an EdTech company would weight parental consent much higher, a bank would weight hosting and assisted channels higher.</p>
${table(
  ["Criterion", "Example weight", "What a 5 looks like"],
  [
    ["Channel coverage", "15%", "All your channels, including offline, with one record per person"],
    ["Integrations and propagation", "15%", "Connectors for your main tools; confirmed suppression; alerts"],
    ["Records and proof", "15%", "Event-level, tamper-evident records with notice versions and evidence"],
    ["Languages and accessibility", "10%", "All needed Indian languages, accessible, versioned translations"],
    ["Security and hosting", "10%", "India hosting, strong controls, fast breach notice, audit reports"],
    ["Parental consent", "5–20%", "Age gate, parent link, Rule 10 method recorded"],
    ["Consent Manager readiness", "5%", "Clear roadmap and APIs for external consent"],
    ["Design controls", "5%", "Equal-weight templates, full wording control"],
    ["Administration", "5%", "Approvals, versioning, roles, audit trail"],
    ["Commercials and support", "10%", "Transparent pricing, Indian support hours, exit terms"],
  ],
  "Example scoring matrix"
)}
${callout("tip", "Score after the pilot, not the demo", "<p>Demos show the best path. Score vendors only after testing your own withdrawal, multi-channel and language scenarios in a pilot environment.</p>")}
`;
