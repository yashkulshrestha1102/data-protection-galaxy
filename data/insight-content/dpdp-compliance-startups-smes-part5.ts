// data/insight-content/dpdp-compliance-startups-smes-part5.ts
// Part 5: worked case, privacy policy skeleton, team training, SaaS tool questions, founder glossary.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPIIT · 4 MSME · 5 CERT-In · 6 TRAI).
import { cite, table, checklist } from "../guide-content/html";

export const SME_PART_5 = `
<h2 id="worked-case">Worked case: a 25-person D2C brand in four weeks</h2>
<p>A skincare brand with 25 staff sells through its own website, two marketplaces and Instagram. It has about 60,000 customers, an agency running ads, a freelancer managing email, and a WhatsApp Business number shared by the support team. The founder gave the operations head two half-days a week for four weeks.</p>
${table(
  ["Week", "What they found", "What they did"],
  [
    ["1", "Customer data in 9 places, including the agency's ad account and the freelancer's personal laptop", "One-page data list; agency and freelancer added as processors"],
    ["1", "Sign-up form asked for date of birth and gender, never used", "Fields removed"],
    ["2", "One \"I agree\" box covered terms, privacy and marketing", "Separate unticked marketing box; short notice added"],
    ["2", "Meta pixel and analytics loaded before any choice", "Cookie banner with reject-all; tags blocked until consent"],
    ["2", "No MFA on the store admin or email", "MFA enforced for all staff"],
    ["3", "Freelancer had a full customer export on a personal laptop", "Export deleted with written confirmation; access moved to the email tool with a role login"],
    ["3", "No breach plan", "One-page plan and templates; owner and backup named"],
    ["3", "Privacy email went to a former employee", "privacy@ redirected to operations head and founder; published on the site"],
    ["4", "Marketing list included marketplace customers who never opted in", "List cut to customers with recorded opt-in; re-permission campaign sent"],
    ["4", "Old CVs and lead sheets from 2021", "Deleted; retention schedule agreed"],
  ],
  "Illustrative four-week clean-up"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>
<p>The brand's marketing list fell by about a third, but open rates rose because the remaining customers had chosen to hear from it. More importantly, when an enterprise retail partner sent a security questionnaire two months later, the operations head answered it in an afternoon.</p>

<h2 id="policy-skeleton">A privacy policy skeleton for a small business</h2>
<p>Your full privacy policy sits behind the short notices. Keep it accurate and readable — describe what you actually do. A workable structure:</p>
${table(
  ["Section", "What to write"],
  [
    ["Who we are", "Legal name, address, and the privacy contact required by Rule 9"],
    ["What we collect", "Data items by activity — orders, accounts, support, marketing, website use — matching your data list"],
    ["Why we use it", "The purposes, and whether each relies on consent or on data you gave us for that purpose"],
    ["Cookies and similar technologies", "Categories used and how to change choices"],
    ["Who we share it with", "Types of service providers, couriers, payment providers, marketplaces, authorities"],
    ["Where it is stored", "Countries, at a general level"],
    ["How long we keep it", "Retention periods or the rules used to set them"],
    ["How we protect it", "A plain summary of key safeguards"],
    ["Children", "Whether you serve under-18s and how parental consent works"],
    ["Your rights and choices", "Access, correction, erasure, withdrawal of consent, nomination, grievances, and the right to approach the Board"],
    ["How to contact us", "Email, phone and response period"],
    ["Changes", "How you will tell people about updates; date of last update"],
  ],
  "Privacy policy structure"
)}
<p>Avoid copying a large company's policy: describing processing you do not do is inaccurate, and an inaccurate policy is worse than a short one.</p>

<h2 id="training">A 20-minute team briefing</h2>
<ol>
  <li><strong>Why it matters (2 minutes)</strong> — customers trust us with their data; the DPDP Act applies to us; a single mistake can mean notifying every customer.</li>
  <li><strong>Phishing (5 minutes)</strong> — show two real-looking examples; agree to check before clicking and to report suspicious messages.</li>
  <li><strong>Sharing data (5 minutes)</strong> — no customer data on personal WhatsApp; links, not attachments; ask before giving data to an agency or freelancer.</li>
  <li><strong>Requests and complaints (3 minutes)</strong> — anything that mentions "delete my data", "stop messaging me" or "what do you hold about me" goes to privacy@.</li>
  <li><strong>If something goes wrong (5 minutes)</strong> — tell the owner immediately; do not try to fix it quietly; do not delete evidence.</li>
</ol>

<h2 id="new-tools">Questions to ask before adopting any new SaaS tool</h2>
${checklist([
  "What personal data will it hold, and do we really need to put it there?",
  "Where is the data hosted, and who are the vendor's sub-processors?",
  "Does the vendor offer data processing terms with security and breach notice?",
  "Does it support MFA and separate user accounts?",
  "Can we export and delete our data, and set retention?",
  "Does the vendor use our data to train its own models or for its own marketing?",
  "Who in our team will own the tool and remove leavers?",
])}
<p>Add every new tool to the data list before it goes live. Under section 8(1), you remain responsible for what it does with your customers' data.${cite(1)}</p>

<h2 id="glossary">DPDP terms every founder should know</h2>
${table(
  ["Term", "Meaning in one line"],
  [
    ["Data Fiduciary", "You — the business that decides why and how personal data is used"],
    ["Data Processor", "Your vendors that handle data on your instructions"],
    ["Data Principal", "The person the data is about — customer, employee, lead; for a child, the parent too"],
    ["Specified purpose", "The purpose stated in your notice"],
    ["Legitimate use", "A situation in section 7 where consent is not needed, such as data given for an order"],
    ["Consent Manager", "A registered platform people can use to give and withdraw consent across companies"],
    ["Significant Data Fiduciary", "A business the Government notifies for extra duties — not you, unless notified"],
    ["Personal data breach", "Any unauthorised processing, or accidental disclosure, loss or destruction of personal data"],
    ["Data Protection Board", "The body that inquires into breaches and complaints and imposes penalties"],
  ],
  "Founder glossary"
)}
<p>For the full definitions, see <a href="/dpdpa-act/section-2">Section 2 — definitions</a> and our <a href="/glossary">glossary</a>. For breach reporting detail, see <a href="/dpdp-rules/rule-7">Rule 7</a>.${cite(2)}</p>
`;
