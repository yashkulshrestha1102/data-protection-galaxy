// data/insight-content/dpdp-compliance-startups-smes-part6.ts
// Part 6: everyday data types, myths and facts, and an annual compliance calendar.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPIIT · 4 MSME · 5 CERT-In · 6 TRAI).
import { cite, table } from "../guide-content/html";

export const SME_PART_6 = `
<h2 id="everyday-data">Everyday data types in small businesses</h2>
${table(
  ["Data type", "Typical use", "How to handle it"],
  [
    ["Card and UPI payment details", "Collecting payment", "Let the payment provider handle card data; never store full card numbers; keep UPI IDs and transaction references only as long as accounting needs"],
    ["Delivery addresses and live location", "Deliveries, field visits", "Use for the delivery; mask from couriers where possible; do not keep live location after the job"],
    ["CCTV in shops and offices", "Security", "Signs at entrances; not in changing or rest areas; short retention unless an incident occurs"],
    ["Customer photos and testimonials", "Marketing", "Written consent naming where they will appear; remove on request"],
    ["Reviews with names", "Social proof", "Consent to display names; let people edit or delete"],
    ["ID documents (Aadhaar, PAN, passport)", "KYC, agreements, rentals", "Collect only when needed; prefer masked Aadhaar; store securely; delete when no longer required"],
    ["Health information", "Clinics, gyms, wellness", "Restrict access; never share on chat apps; separate from billing"],
    ["Children's details", "Schools, coaching, kids' products, events", "Verifiable parental consent; no tracking or targeted ads (section 9)"],
    ["Visitor registers", "Office or site security", "Collect name and purpose, not ID numbers by default; clear the register periodically"],
  ],
  "Handling common data types"
)}
<p>Each of these is digital personal data once it is captured on a phone, form or system, so the Act's duties apply — consent where needed, security, and deletion when the purpose ends.${cite(1)}</p>

<h2 id="myths">Myths and facts for small businesses</h2>
${table(
  ["Myth", "Fact"],
  [
    ["\"The DPDP Act is only for big tech.\"", "There is no size threshold. Any person processing digital personal data for business purposes is covered."],
    ["\"Startups are exempt.\"", "Only if the Government notifies an exemption under section 17(3) — none had been issued as of December 2026 — and even then security, breach and children's rules stay."],
    ["\"We need consent for everything.\"", "No. Data given for an order or enquiry can be used for that purpose under section 7(a), and employment data under section 7(i). Marketing and extra uses need consent."],
    ["\"A privacy policy on the website is enough.\"", "A notice must accompany or precede each consent request (section 5), and the Rules require it to be understandable on its own (Rule 3)."],
    ["\"Penalties start at ₹250 crore.\"", "₹250 crore is the maximum for the gravest security failures. The Board must weigh proportionality and the impact on the business (section 33(2))."],
    ["\"Small breaches do not need reporting.\"", "Every personal data breach must be reported to the Board and affected people (section 8(6) and Rule 7)."],
    ["\"Our vendors are responsible for their tools.\"", "You remain responsible for processing done on your behalf (section 8(1))."],
    ["\"We need to hire a DPO.\"", "Only Significant Data Fiduciaries need a DPO. You need a published contact person and a grievance process."],
  ],
  "Small-business myths"
)}

<h2 id="calendar">An annual compliance calendar</h2>
${table(
  ["Month", "Task"],
  [
    ["January", "Review the one-page data list; add new tools and activities"],
    ["February", "Check notices and consent flows on the website and app"],
    ["March", "Delete data past its retention period; clear old exports and chats"],
    ["April", "Review vendor list, hosting locations and data processing terms"],
    ["May", "Access review: remove leavers and unused accounts; confirm MFA everywhere"],
    ["June", "Breach-plan rehearsal using a realistic scenario"],
    ["July", "Clean marketing lists; confirm opt-outs sync across tools"],
    ["August", "Test backups by restoring a file"],
    ["September", "Team briefing (20 minutes)"],
    ["October", "Review requests and complaints log; fix recurring causes"],
    ["November", "Update the privacy pack for investors and customers"],
    ["December", "Check for new Government notifications, Board guidance and Rule changes"],
  ],
  "Twelve months, one task each"
)}
<p>One task a month keeps the programme alive without a dedicated team. The December check matters: section 17(3) and 17(5) notifications, Board procedures and sector rules can change what applies to you.${cite(1, 2)}</p>
`;
