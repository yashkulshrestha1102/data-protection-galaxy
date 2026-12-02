// data/insight-content/cross-border-data-transfer-part5.ts
// Part 5: how India got to a negative list, transfers and other DPDP duties, remote teams, global SaaS and AI tools,
// overseas vendor due diligence, government data, myths, mistakes, timeline.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const XB_PART_5 = `
<h2 id="history">From localisation debates to a negative list</h2>
<p>India's transfer rule changed substantially across the drafts that led to the DPDP Act.</p>
${table(
  ["Draft", "Transfer approach"],
  [
    ["Draft Personal Data Protection Bill, 2018 (Srikrishna Committee)", "A serving copy of personal data to be kept in India; critical personal data to be processed only in India"],
    ["Personal Data Protection Bill, 2019", "Sensitive personal data could be transferred under conditions but had to continue to be stored in India; critical personal data processed only in India"],
    ["Draft Digital Personal Data Protection Bill, 2022", "Transfers only to countries the Government would notify — a positive list"],
    ["Digital Personal Data Protection Act, 2023", "Transfers allowed except to countries the Government restricts — a negative list (section 16)"],
  ],
  "How the transfer rule evolved"
)}
<p>The final Act moved away from general localisation, but kept tools for targeted control: section 16 restrictions, Rule 15 orders on foreign State access and Rule 13(4) specification of SDF data.${cite(1, 2)} Sector regulators' localisation rules sit alongside.</p>

<h2 id="other-duties">Transfers and other DPDP duties</h2>
${table(
  ["Duty", "How transfers affect it"],
  [
    ["Notice (section 5, Rule 3)", "An itemised, fair notice should mention significant processing abroad by vendors or group companies"],
    ["Access rights (section 11(1)(b))", "Identities of all Data Fiduciaries and Data Processors the data was shared with — including those abroad"],
    ["Security (section 8(5), Rule 6)", "Safeguards must cover data held abroad, including logs kept at least a year"],
    ["Breach intimation (section 8(6), Rule 7)", "A breach at a foreign vendor is still your breach to intimate within the Rule 7 timelines"],
    ["Erasure (section 8(7))", "Erasure must reach copies held abroad by processors"],
    ["Children (section 9)", "Bans on tracking and targeted ads apply wherever the processing happens"],
  ],
  "Transfers and other obligations"
)}
<p class="lg-source-note">Obligations under sections 5–11 of the DPDP Act and Rules 3, 6 and 7.${cite(1, 2)}</p>

<h2 id="remote-teams">Remote work and global teams</h2>
<p>Global capability centres, offshore support desks and engineers working from abroad all create access from outside India — or into India from abroad. Practical controls:</p>
${checklist([
  "Know which roles access personal data from which countries",
  "Grant access by role and need, not by default to whole databases",
  "Use virtual desktops or controlled environments so data is not stored on foreign devices",
  "Log access with location, and review it",
  "Cover remote access in vendor and intra-group agreements",
  "Check sector rules — some regulators restrict access to certain data from abroad",
])}

<h2 id="global-tools">Global SaaS and AI tools</h2>
<p>Many productivity, analytics, collaboration and AI tools process data outside India. The DPDP Act does not prohibit them, but each one is a processor relationship with transfer implications.${cite(1)}</p>
${table(
  ["Tool type", "Main risk", "Mitigation"],
  [
    ["Collaboration and email", "Large volumes of personal data in documents and messages", "Enterprise terms, admin controls, region selection where offered"],
    ["Analytics and marketing", "Customer identifiers sent abroad, sometimes to vendors using data for their own purposes", "Consent where needed, minimisation, data-sharing settings off"],
    ["Customer support", "Tickets with sensitive details", "Field masking; retention limits"],
    ["Generative AI", "Prompts with personal data; possible model training", "Enterprise terms with no training; redaction; approved-use policy"],
    ["Developer tools", "Production data copied for debugging", "Synthetic or masked data; controlled access"],
  ],
  "Global tools and transfers"
)}
${callout("tip", "An approved-tools list", "<p>Publish a list of approved tools for personal data, with rules for each. Shadow use of unapproved tools is where most unplanned transfers happen.</p>")}

<h2 id="vendor-dd">Due diligence for overseas vendors</h2>
<ol>
  <li>Where will our data be stored, processed and accessed, including by support and sub-processors?</li>
  <li>Can we choose an Indian region, and what still leaves it?</li>
  <li>Who controls encryption keys?</li>
  <li>How do you handle requests from foreign governments for our data?</li>
  <li>Will you notify us of such requests where lawful?</li>
  <li>Do you use our data for your own purposes, including training models?</li>
  <li>How fast will you notify us of a breach, and with what details?</li>
  <li>Can you support migration if we must move the data?</li>
  <li>Can you meet our sector's localisation requirements?</li>
</ol>

<h2 id="government">Government and public sector data</h2>
<p>Government departments and public sector bodies typically procure cloud services from providers empanelled by MeitY and follow government policies on hosting data in India, alongside the DPDP Act, which applies to the State subject to the exemptions in section 17.${cite(1)} Vendors serving government should expect India-only hosting and access requirements in contracts.</p>
`;
