// data/insight-content/dpdp-compliance-startups-smes.ts
// Long-form guide: DPDP Act compliance for startups and small businesses.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { SME_PART_2 } from "./dpdp-compliance-startups-smes-part2";
import { SME_PART_3 } from "./dpdp-compliance-startups-smes-part3";
import { SME_PART_4 } from "./dpdp-compliance-startups-smes-part4";
import { SME_PART_5 } from "./dpdp-compliance-startups-smes-part5";
import { SME_PART_6 } from "./dpdp-compliance-startups-smes-part6";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 DPIIT startup definition 2026 · 4 MSME limits 2025 · 5 CERT-In · 6 TRAI 2025
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpiitStartup2026, SRC.msmeLimits2025, SRC.certIn, SRC.trai2025];

const faqs = [
  {
    q: "Are startups exempt from the DPDP Act?",
    a: "Not automatically. Section 17(3) lets the Central Government notify startups or other classes of Data Fiduciaries as exempt from section 5 (notice), section 8(3) and (7) (accuracy and erasure), section 10 (SDF duties) and section 11 (access). We found no such notification as of December 2026. Even if one is issued, consent, security, breach reporting and children's data rules would still apply.",
  },
  {
    q: "Which startups would qualify for a section 17(3) exemption?",
    a: "The Act refers to startups recognised under the criteria notified by the Central Government department responsible for startups. The current DPIIT definition (G.S.R. 108(E), 4 February 2026) covers entities within 10 years of incorporation with turnover not exceeding ₹200 crore in any year, including private companies, partnerships, LLPs and certain cooperatives. Any DPDP exemption could add its own conditions.",
  },
  {
    q: "Does a small business need a Data Protection Officer?",
    a: "No, unless it is notified as a Significant Data Fiduciary. It needs a published contact person who can answer questions about processing (Rule 9) and a grievance mechanism (section 8(10)).",
  },
  {
    q: "What is the penalty risk for a small business?",
    a: "Penalties under the Schedule are maximums, up to ₹250 crore for security failures. Section 33(2) requires the Board to consider proportionality and the likely impact of the penalty on the person, so size matters — but there is no small-business exemption from the penalty provisions.",
  },
  {
    q: "Does the DPDP Act apply to a sole proprietor or freelancer?",
    a: "Yes, if they process digital personal data for business purposes — the definition of \"person\" includes individuals. Only processing for purely personal or domestic purposes is outside the Act (section 3(c)(i)).",
  },
  {
    q: "Is a WhatsApp Business account covered?",
    a: "Yes. Customer names, numbers and chats on a business account are personal data processed for business purposes. Marketing broadcasts need consent, and chats should not be kept forever.",
  },
  {
    q: "Do MSMEs get any relief under the DPDP Act?",
    a: "The Act does not mention MSMEs. Relief would come only through a notification under section 17(3) or 17(5), or through the Board weighing the penalty's likely impact under section 33(2)(g).",
  },
  {
    q: "We only have a few hundred customers. Do we still need all this?",
    a: "The duties are the same, but the effort scales with your data. A few hundred customers with a simple website and one payment provider can be covered with a one-page data list, a short notice, basic security and a breach plan — a few days of work.",
  },
  {
    q: "Do we need to register with the Data Protection Board?",
    a: "No. Ordinary Data Fiduciaries do not register. Only Consent Managers register with the Board (section 6(9) and Rule 4).",
  },
  {
    q: "When do the duties start?",
    a: "The main duties apply from May 2027, 18 months after the Act's first phase began on 13 November 2025. Use the time to put the basics in place.",
  },
  {
    q: "Will investors ask about DPDP compliance?",
    a: "Increasingly, yes — especially for consumer, fintech, health and EdTech startups. Expect due-diligence questions on the data you hold, consents, security, breaches and vendor contracts. The ten-step plan in this guide produces most of the evidence they will ask for.",
  },
  {
    q: "Should a startup write a long privacy policy?",
    a: "No. Write an accurate policy that describes what you actually do, in plain language, and put short notices at each point of collection. A long policy copied from a large company often describes processing you do not do, which is inaccurate.",
  },
  {
    q: "Is an agency or freelancer who runs our ads a Data Processor?",
    a: "Usually yes, when they use your customer data on your instructions. You remain responsible for them, so give them only what they need, agree written terms, and make sure they delete your data when the work ends.",
  },
  {
    q: "We bought a lead list. Can we use it?",
    a: "Only if you can show that each person gave valid consent for your specific purpose after a proper notice — section 6(10) puts the burden of proof on you. Most purchased lists cannot meet that, and calls or SMS to them also raise TRAI compliance issues.",
  },
  {
    q: "What must a breach notice to customers say?",
    a: "Rule 7(1) requires a description of the breach (nature, extent, timing and location), its likely consequences for the person, the mitigation measures taken, the safety steps the person can take, and the contact details of someone who can answer questions — in concise, clear and plain language.",
  },
  {
    q: "Do we have to re-notify customers who signed up before the Act?",
    a: "Yes. Section 5(2) requires a notice, as soon as reasonably practicable, to people whose consent was obtained before commencement. You can continue processing until they withdraw consent.",
  },
  {
    q: "Do we need ISO 27001 certification?",
    a: "No. The DPDP Rules set minimum safeguards in Rule 6 but do not require certification. Certification can help win enterprise customers, but a small business can meet Rule 6 with sensible settings in the tools it already uses and a short security policy.",
  },
  {
    q: "What is the single most important step for a small business?",
    a: "Turning on multi-factor authentication for email, cloud storage and admin dashboards, and stopping the habit of emailing spreadsheets of personal data. Together they prevent the most common small-business breaches.",
  },
  {
    q: "Our customers are businesses, not consumers. Does the Act still apply?",
    a: "Yes. The names, emails and phone numbers of people at your client companies are personal data. B2B businesses usually hold less personal data, so the programme is lighter, but notices for marketing, security, breach reporting and vendor terms still apply.",
  },
  {
    q: "How do we know if we are getting it right?",
    a: "Run the free DPDPA readiness assessment, check that you can answer the eight due-diligence questions in this guide from documents you already have, and rehearse a breach once a year. If all three go smoothly, the basics are in place.",
  },
  {
    q: "Does a small business need a cookie banner?",
    a: "If the website runs analytics, advertising pixels or other trackers that process personal data, yes — consent is needed before they load. A site that uses only cookies needed to deliver the service the visitor asked for has a much stronger case for not asking. See the cookie consent guide for details.",
  },
  {
    q: "Can we use free tools to comply?",
    a: "Largely. A spreadsheet for the data list, the security features already in your email and cloud tools (MFA, encryption, backups), a notice generator and a shared inbox for requests cover most needs. Paid tools help when volumes grow.",
  },
];

const PART_1 = `
<p class="lg-lead">Most of India's Data Fiduciaries are small: D2C brands, clinics, coaching centres, agencies, SaaS startups, real-estate brokers, local service businesses. The Digital Personal Data Protection Act, 2023 applies to them almost exactly as it applies to large companies. The good news is that a lean programme — built in weeks, not months, mostly with tools you already pay for — covers most of the risk. This guide shows what applies, what might be exempted later, a ten-step plan in detail, playbooks for six types of small business, and the documents investors and enterprise customers will ask for.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> who counts as a startup or MSME · what applies regardless of size · the section 17(3) exemption · penalties and proportionality · the ten-step lean plan in detail · your tool stack · WhatsApp and spreadsheets · everyday data types · myths and facts · an annual calendar · priorities by startup stage · privacy by design · getting help on a budget · regulated sectors · negotiating with bigger partners · the first 72 hours of a breach · a four-week worked case · a privacy policy skeleton · a 20-minute team briefing · questions for new SaaS tools · founder glossary · six business playbooks · templates: breach notices, existing-customer notice, one-page security policy · investor and customer due diligence · templates · common mistakes · FAQs</nav>

<h2 id="who">Who counts as a startup or small business?</h2>
<p>The DPDP Act has no size threshold and does not mention MSMEs at all. Two definitions matter only indirectly:</p>
${table(
  ["Definition", "Criteria", "Why it matters for DPDP"],
  [
    ["DPIIT-recognised startup (G.S.R. 108(E), 4 February 2026)", "Within 10 years of incorporation; turnover not above ₹200 crore in any financial year; private company, partnership, LLP or eligible cooperative", "Section 17(3) refers to startups recognised under the Government's criteria — the likely basis for any future exemption"],
    ["Micro enterprise (from 1 April 2025)", "Investment up to ₹2.5 crore; turnover up to ₹10 crore", "No DPDP relief, but useful for sizing your programme"],
    ["Small enterprise", "Investment up to ₹25 crore; turnover up to ₹100 crore", "Same"],
    ["Medium enterprise", "Investment up to ₹125 crore; turnover up to ₹500 crore", "Same"],
  ],
  "Startup and MSME definitions"
)}
<p class="lg-source-note">DPIIT definition as revised in February 2026; MSME limits under S.O. 1364(E) of 21 March 2025.${cite(3, 4)}</p>

<h2 id="applies">What applies to every small business</h2>
<p>If you process digital personal data of people in India — customers, patients, students, employees, leads — the following apply from May 2027:${cite(1, 2)}</p>
${table(
  ["Duty", "Section / Rule", "Lean way to meet it"],
  [
    ["Lawful ground for each use", "Sections 4, 6, 7", "One-page list of what you collect and why"],
    ["Notice with every consent request", "Section 5, Rule 3", "Short notice on forms and checkout; use a notice generator"],
    ["Valid, withdrawable consent", "Section 6", "Unticked boxes, an unsubscribe link, a preference page"],
    ["Security safeguards", "Section 8(5), Rule 6", "MFA, encrypted devices and backups, access reviews, one-year logs"],
    ["Breach reporting", "Section 8(6), Rule 7", "A one-page breach plan with Board and customer templates"],
    ["Erasure when the purpose ends", "Section 8(7)", "A retention schedule; delete old leads and inactive accounts"],
    ["Contact person and grievances", "Sections 8(9)–(10), Rules 9 and 14", "privacy@ email, named owner, published reply period"],
    ["Children's data rules", "Section 9, Rules 10–12", "Age question at sign-up; parental consent flow if you serve under-18s"],
  ],
  "Core duties and lean ways to meet them"
)}
<p>Even a sole proprietor is covered: "person" in section 2(s) includes an individual, and only purely personal or domestic processing is outside the Act (section 3(c)(i)).</p>

<h2 id="exemption">The startup exemption — what it is and is not</h2>
<p>Section 17(3) allows the Central Government to notify certain Data Fiduciaries or classes, <strong>including startups</strong>, to whom these provisions will not apply:${cite(1)}</p>
${table(
  ["Could be switched off by notification", "Stays in force regardless"],
  [
    ["Section 5 — notice", "Section 4 — lawful ground (consent or legitimate use)"],
    ["Section 8(3) — accuracy for decisions and disclosures", "Section 6 — valid consent and easy withdrawal"],
    ["Section 8(7) — erasure", "Section 8(5) — security safeguards"],
    ["Section 10 — Significant Data Fiduciary duties", "Section 8(6) — breach intimation"],
    ["Section 11 — right of access", "Section 9 — children's data"],
    ["", "Sections 12–14 — correction, erasure on request, grievances, nomination"],
    ["", "Penalties under section 33 and the Schedule"],
  ],
  "What a section 17(3) startup exemption could and could not change"
)}
<p>Two points matter. First, it only takes effect if and when the Government issues a notification — we found none as of December 2026. Second, even a full exemption would leave the duties in the right-hand column in place, including the two with the highest penalties. Do not plan around it.</p>
<p>Section 17(5) separately allows the Government, within five years of commencement, to declare that any provision does not apply to specified Data Fiduciaries for a period. Watch for both kinds of notification.</p>

<h2 id="penalties">Penalties and proportionality</h2>
<p>The Schedule sets maximum penalties — up to ₹250 crore for failing to take reasonable security safeguards, ₹200 crore for failing to notify a breach or for breaching children's data rules, and ₹50 crore for most other breaches.${cite(1)} For a small business those numbers can look absurd. Section 33(2) is what makes them proportionate: the Board must consider the nature, gravity and duration of the breach, the type of data affected, whether it was repeated, any gain made or loss avoided, mitigation and how quickly it happened, whether the penalty is proportionate and effective, and <strong>the likely impact of the penalty on the person</strong>.</p>
${callout("key", "What actually protects a small business", "<p>Not its size, but evidence of reasonable steps: a data list, notices, basic security, a breach plan, vendor terms and a grievance channel. The ten-step plan below is that evidence.</p>")}

<h2 id="patterns">How small businesses actually hold data</h2>
<p>Before planning, be honest about where your data lives. In most small Indian businesses it is spread across:</p>
<ul>
  <li><strong>WhatsApp</strong> — business and personal accounts, broadcast lists, groups with customers or staff;</li>
  <li><strong>spreadsheets</strong> — leads, orders, attendance, salaries, often emailed around;</li>
  <li><strong>email inboxes</strong> — invoices, IDs and documents sent by customers;</li>
  <li><strong>SaaS tools</strong> — website builder, store platform, payment gateway, accounting software, CRM;</li>
  <li><strong>phones and laptops</strong> — downloads, screenshots and photos of documents;</li>
  <li><strong>paper</strong> — registers and forms, which come under the Act once scanned or typed in.</li>
</ul>
<p>The lean plan works because it starts from this reality rather than from a large-company template.</p>
`;

const body = PART_1 + SME_PART_2 + SME_PART_6 + SME_PART_4 + SME_PART_5 + SME_PART_3;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const startupsSmes: InsightUpdate = {
  excerpt:
    "A complete DPDP Act guide for startups and small businesses: who counts, what applies regardless of size, the section 17(3) exemption, a detailed ten-step lean plan, six business playbooks, investor due diligence and templates.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
