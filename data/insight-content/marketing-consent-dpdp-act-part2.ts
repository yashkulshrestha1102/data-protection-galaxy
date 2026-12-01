// data/insight-content/marketing-consent-dpdp-act-part2.ts
// Part 2: TRAI, DLT, the 2025 amendments, and how TRAI consent and DPDP consent fit together.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 TRAI 2025 · 4 WhatsApp policy · 5 Dark patterns).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const MKT_PART_2 = `
<h2 id="trai">TRAI's rules for SMS and calls</h2>
<p>Commercial SMS and voice calls in India are governed by the Telecom Commercial Communications Customer Preference Regulations, 2018 (TCCCPR), made by the Telecom Regulatory Authority of India. They work through a blockchain-based distributed ledger (DLT) platform run by the telecom operators, on which businesses, their messaging partners, their sender IDs and their message templates are registered.${cite(3)}</p>
${table(
  ["DLT element", "What it is", "What the business does"],
  [
    ["Principal Entity", "The business on whose behalf messages are sent", "Registers on an operator's DLT portal with KYC documents"],
    ["Telemarketer", "The SMS gateway or calling partner that delivers messages and calls", "Is linked to the Principal Entity on DLT; under the 2025 amendments, signs a legally binding agreement with the operator"],
    ["Header", "The sender ID that appears on the message (for example AB-SHOPIN-P)", "Registered per message type"],
    ["Content template", "The approved text of each message, with variable fields", "Registered and classified as promotional, service, transactional or government"],
    ["Customer preferences", "The person's choices to block all or some commercial communication (DND)", "Messages are scrubbed against preferences before delivery"],
  ],
  "How DLT works for a business"
)}
<p>Messages that do not match a registered header and template are blocked by the operator. That is why an unregistered offer squeezed into a transactional template usually fails at delivery — and why it is also a compliance problem.</p>

<h2 id="trai-2025">The February 2025 amendments</h2>
<p>TRAI issued the Telecom Commercial Communications Customer Preference (Second Amendment) Regulations on 12 February 2025, with the complaint-related provisions taking effect later.${cite(3)} The changes that affect marketers most:</p>
${table(
  ["Area", "What changed"],
  [
    ["Header suffixes", "Messages carry a suffix showing their type: -P promotional, -S service, -T transactional, -G government"],
    ["Opt-out", "Every promotional message must include a mandatory opt-out option"],
    ["Re-asking", "After a customer opts out, the sender cannot seek consent again for 90 days; the customer can opt in on their own at any time"],
    ["Transaction-linked consent", "Consent obtained to complete an ongoing transaction lasts only seven days"],
    ["Implied consent", "Implied consent for service and transactional communication lasts only for the duration of the contract; after that, explicit consent is needed"],
    ["Numbering", "The 140 series continues for promotional calls; the 1600 series is allocated for transactional and service calls; ordinary 10-digit numbers cannot be used for telemarketing"],
    ["Complaints", "Customers can complain within 7 days of receiving spam (previously 3), and need not have registered a DND preference to complain about unregistered senders"],
    ["Action threshold", "Action against a sender is triggered by 5 complaints in 10 days (previously 10 complaints in 7 days); operators must act against unregistered senders within 5 days"],
    ["Sanctions on senders", "First violation: all outgoing services barred for 15 days. Repeat: all telecom resources disconnected across operators for one year, and the sender blacklisted"],
    ["Operators", "Financial disincentives for misreporting spam counts: ₹2 lakh, ₹5 lakh, then ₹10 lakh per instance"],
  ],
  "TCCCPR Second Amendment, 2025 — key points"
)}
<p class="lg-source-note">Summarised from TRAI's press release of 12 February 2025. Check the full regulations and any later amendments before relying on a specific requirement.</p>
${callout("warn", "Your partner's number is your problem", "<p>Sanctions attach to the sender. If an agency or reseller uses 10-digit numbers or unregistered templates on your behalf, your business can be cut off from all operators. Contract for DLT compliance and audit it.</p>")}

<h3 id="links">Links and call-back numbers</h3>
<p>Since October 2024, operators block commercial messages containing URLs, app download links or call-back numbers that the sender has not whitelisted on DLT. Register every domain and short link you use, avoid public link shorteners, and keep the list current when campaigns change landing pages.</p>

<h2 id="dpdp-trai">TRAI consent and DPDP consent compared</h2>
<p>The two regimes use the same word for different things. TRAI's consent decides whether a commercial message may be delivered over the telecom network to a particular person. DPDP consent decides whether a business may process a person's data for marketing at all. A business needs both.</p>
${table(
  ["Point", "TRAI TCCCPR", "DPDP Act"],
  [
    ["What it protects", "The telecom subscriber from unsolicited calls and SMS", "Any individual's digital personal data, in any channel"],
    ["Channels", "SMS and voice over Indian telecom networks", "All — SMS, calls, WhatsApp, email, push, ads"],
    ["Who enforces", "TRAI and telecom operators", "Data Protection Board of India"],
    ["Default", "Delivery allowed unless the person has blocked the category, subject to consent rules", "Marketing needs consent; no default permission"],
    ["Opt-out", "Mandatory opt-out in promotional messages; 90-day bar on re-asking", "Withdrawal as easy as consent; stop within a reasonable time"],
    ["Proof", "Registered headers, templates and consent on DLT", "Burden on the Data Fiduciary under section 6(10)"],
    ["Sanctions", "Suspension, disconnection and blacklisting of the sender", "Penalties up to ₹50 crore for most consent failures"],
  ],
  "Two consent regimes"
)}
<p>In practice, one well-designed opt-in can satisfy both: an unbundled, specific choice that names SMS and calls, shown with a proper notice and recorded with enough detail to prove it to either regulator. Where a customer has DND preferences set, respect them even if you hold DPDP consent; where you hold no DPDP consent, a lack of DND registration does not make marketing lawful.${cite(1, 3)}</p>

<h2 id="calls">Telemarketing and sales calls</h2>
<p>Voice calls raise the same DPDP questions as messages — a phone number and often a customer profile are being used for a marketing purpose — plus some of their own:</p>
${checklist([
  "Promotional calls only from the 140 series; transactional and service calls from the 1600 series as it rolls out",
  "Call lists scrubbed against both DPDP consent records and TRAI preferences before each campaign",
  "Callers identify the business and the purpose at the start of the call",
  "A clear way to say \"don't call me again\", recorded immediately in the suppression list",
  "Call recordings disclosed at the start, kept only as long as needed for quality or disputes",
  "Auto-dialler and robocall use disclosed as the 2025 amendments require",
  "Outsourced call centres bound by a Data Processor contract with security and deletion terms",
])}
${callout("info", "Consent given on a call", "<p>Consent can be given orally on a recorded call if the caller gives the notice first and the person clearly says yes. Keep the recording or a reliable log, and confirm the consent in writing by SMS or email with an easy way to withdraw.</p>")}

<h2 id="dlt-checklist">DLT housekeeping for a compliant programme</h2>
${steps([
  { title: "Register correctly", body: "Register the Principal Entity once, with correct KYC, and link only telemarketers you have contracted with." },
  { title: "Separate headers by type", body: "Use distinct headers for promotional, service and transactional traffic so the suffixes and filtering work." },
  { title: "Keep templates clean", body: "Never put offers in service or transactional templates. Review templates quarterly and retire unused ones." },
  { title: "Whitelist links and numbers", body: "Register every domain, short link and call-back number before a campaign goes out." },
  { title: "Monitor complaints", body: "Ask your telemarketer for complaint reports by header and template; investigate any cluster quickly, because 5 complaints in 10 days can trigger action." },
  { title: "Align with DPDP records", body: "Make sure every number on a promotional list also has a DPDP consent record, not only DLT eligibility." },
])}
`;
