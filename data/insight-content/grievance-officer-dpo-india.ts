// data/insight-content/grievance-officer-dpo-india.ts
// Long-form guide: grievance officer vs DPO vs contact person in India.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { GRIEVANCE_PART_2 } from "./grievance-officer-dpo-india-part2";
import { GRIEVANCE_PART_3 } from "./grievance-officer-dpo-india-part3";
import { GRIEVANCE_PART_4 } from "./grievance-officer-dpo-india-part4";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 IT Rules amendment summary · 4 E-commerce Rules summary · 5 GDPR · 6 RBI Digital Lending Directions
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.itRules2022, SRC.ecomRules, SRC.gdpr, SRC.rbiDigitalLending];

const faqs = [
  {
    q: "What does grievance officer mean?",
    a: "A person an organisation appoints to receive and resolve complaints from users or customers. Indian law requires one under several regimes — the IT Intermediary Rules, 2021, the Consumer Protection (E-Commerce) Rules, 2020 and, until May 2027, the SPDI Rules, 2011. The DPDP Act instead requires a grievance redressal mechanism and a published contact person.",
  },
  {
    q: "Is a grievance officer the same as a DPO?",
    a: "No. A Data Protection Officer under the DPDP Act is required only for Significant Data Fiduciaries and is a senior, India-based individual responsible to the board, who is also the point of contact for grievances. A grievance officer under other rules handles complaints within fixed timelines. One person can hold several roles if the timelines and independence requirements are met.",
  },
  {
    q: "What is the grievance timeline under the DPDP Rules?",
    a: "A reasonable period not exceeding 90 days, which the Data Fiduciary must publish (Rule 14(3)). Intermediaries and e-commerce entities have much shorter timelines under their own rules.",
  },
  {
    q: "Do small companies need a grievance officer under the DPDP Act?",
    a: "They need an effective grievance mechanism (section 8(10)) and must publish the contact details of a person who can answer questions about processing (section 8(9) and Rule 9). The Act does not use the title \"grievance officer\", but most companies designate one person for both.",
  },
  {
    q: "Can a Data Principal skip the company and complain to the Data Protection Board?",
    a: "No. Section 13(3) requires the Data Principal to exhaust the grievance redressal opportunity of the Data Fiduciary or Consent Manager before approaching the Board.",
  },
  {
    q: "Does the grievance officer have to be based in India?",
    a: "Under the DPDP Act, only a Significant Data Fiduciary's DPO must be based in India. The IT Rules require a significant social media intermediary's chief compliance officer, nodal contact person and resident grievance officer to be resident in India. For other roles, a person who can respond within the timelines and in India's time zone is the practical choice.",
  },
  {
    q: "Can the grievance officer role be outsourced?",
    a: "Support can be outsourced, but accountability cannot. The Data Fiduciary remains responsible for compliance (section 8(1)). Most companies keep a named internal owner who signs off replies, with an external adviser or vendor helping with volume or expertise.",
  },
  {
    q: "Must the grievance officer's name be published?",
    a: "The DPDP Rules require business contact information of the DPO or the person who answers questions (Rule 9). A designation and role email usually meets that. Some sector rules, such as the IT Rules and e-commerce rules, expect the grievance officer's name and contact details to be displayed.",
  },
  {
    q: "What counts as a grievance under the DPDP Act?",
    a: "Any complaint about an act or omission of the Data Fiduciary or Consent Manager regarding its obligations, or the Data Principal's exercise of her rights (section 13(1)) — for example an ignored erasure request, unwanted marketing, a suspected breach or an inaccurate record.",
  },
  {
    q: "What records should be kept of grievances?",
    a: "Each grievance's date of receipt, category, the law that applies, actions taken, the reply and its date, and the outcome. Keep processing logs for at least one year under Rules 6(1)(e) and 8(3); keep grievance files long enough to answer any later complaint to the Board.",
  },
  {
    q: "What happens after a complaint reaches the Data Protection Board?",
    a: "The Board decides whether there are sufficient grounds for an inquiry (section 28), can direct mediation (section 31) or accept a voluntary undertaking (section 32), and aims to complete inquiries within six months, extendable by three months at a time (Rule 19(9)).",
  },
  {
    q: "In which language should grievances be answered?",
    a: "The DPDP Act requires notices and consent requests to be available in English or an Eighth Schedule language of the person's choice. It does not set a language rule for grievance replies, but replying in the language the person used makes the mechanism genuinely readily available, as section 13(1) requires.",
  },
  {
    q: "Should vendors forward complaints they receive?",
    a: "Yes. Because the Data Fiduciary is responsible for its processors (section 8(1)), contracts should require vendors to forward complaints quickly, provide facts and logs, and act on instructions within agreed times.",
  },
  {
    q: "Can a group of companies share one grievance officer?",
    a: "Yes, as long as each brand's notice names the right entity, each ticket records which entity is the Data Fiduciary, and decisions are taken by or for that entity.",
  },
  {
    q: "What if we miss our published grievance response period?",
    a: "Reply as soon as possible, explain the delay honestly, and fix the cause. Missing the period does not itself end the matter, but it breaches Rule 14(3) and gives the person a clear reason to approach the Data Protection Board once your process is exhausted. Repeated misses are the kind of failure an inquiry would examine.",
  },
  {
    q: "Can a company charge a fee to handle a grievance or rights request?",
    a: "The DPDP Act and Rules do not provide for any fee. Charging one would make the mechanism less \"readily available\", as section 13(1) requires, so grievances and rights requests should be handled free of charge.",
  },
  {
    q: "Does a grievance officer need legal qualifications?",
    a: "No law in India prescribes qualifications for a grievance officer or for the DPDP contact person. What matters is practical ability: understanding the DPDP Act and any sector rules, access to the people and systems needed to resolve complaints, clear writing, and the authority to escalate. Legal review for refusals and possible breaches can come from the legal team or an adviser.",
  },
  {
    q: "Is the GDPR's DPO the same as India's DPO?",
    a: "Similar, but not identical. The GDPR requires a DPO for public authorities and for core activities involving large-scale monitoring or special-category data, and the DPO must have expert knowledge and independence. India requires a DPO only for notified Significant Data Fiduciaries, based in India and responsible to the board.",
  },
];

const PART_1 = `
<p class="lg-lead">"Grievance officer", "Data Protection Officer", "contact person", "nodal officer", "resident grievance officer" — Indian companies collect complaint and privacy roles from several laws. They overlap but are not the same, and their timelines range from 24 hours to 90 days. This guide sets out who needs which role, what each law actually requires, how to build one complaint function that satisfies all of them, and the templates, metrics and plans to run it.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the three DPDP roles · grievance officers under the IT Rules, e-commerce rules and SPDI Rules · DPO vs grievance officer · one combined function · intake, triage and SLA matrix · reply templates · identity checks · difficult cases · root causes · grievance policy · tools · training · when the Board gets involved · metrics and a sample report · staffing by company size · one grievance day by day · languages · vendors · group companies · EU users · preparing for a Board hearing · sector notes (e-commerce, finance, health, EdTech, SaaS) · glossary of roles · six worked scenarios · job descriptions · your first week · making the case to management · a 60-day set-up plan · FAQs</nav>

<h2 id="dpdp">What the DPDP Act requires</h2>
<p>The DPDP Act does not use the title "grievance officer". It creates three things instead: a contact person every Data Fiduciary must publish, a grievance redressal mechanism every Data Fiduciary and Consent Manager must run, and a Data Protection Officer that only Significant Data Fiduciaries must appoint.${cite(1, 2)}</p>
${table(
  ["Role", "Who needs it", "Source", "Key features"],
  [
    ["Contact person", "Every Data Fiduciary", "Section 8(9), Rule 9", "Business contact details of a person who can answer questions about processing, published prominently and given in every reply to a rights request"],
    ["Grievance redressal mechanism", "Every Data Fiduciary and Consent Manager", "Sections 8(10), 13; Rule 14(3)", "Published response period, not exceeding 90 days; must be used before a person can go to the Board"],
    ["Data Protection Officer", "Significant Data Fiduciaries only", "Section 10(2)(a)", "Individual based in India, responsible to the board of directors, represents the company under the Act, and is the point of contact for grievances"],
  ],
  "DPDP Act roles"
)}

<h3 id="contact-person">The contact person — section 8(9) and Rule 9</h3>
<p>Section 8(9) requires every Data Fiduciary to publish, in the prescribed manner, the business contact information of a Data Protection Officer (if it has one) or of a person who can answer the Data Principal's questions about the processing of her personal data.${cite(1)} Rule 9 sets two places where those details must appear: prominently on the website or app, and in every response to a communication for the exercise of rights.${cite(2)}</p>
<p>What good looks like:</p>
<ul>
  <li>A role-based email address (for example privacy@) and, for consumer businesses, a phone number or form, rather than a personal inbox that disappears when someone leaves.</li>
  <li>A named designation ("Privacy Officer") and an accountable person behind it.</li>
  <li>The same details in the privacy notice, the footer, the app settings and every reply template.</li>
  <li>Someone who can actually answer: the contact person needs access to the data inventory and the authority to get answers from IT and product teams.</li>
</ul>

<h3 id="mechanism">The grievance mechanism — sections 8(10) and 13, Rule 14</h3>
<p>Section 8(10) requires an "effective mechanism to redress the grievances of Data Principals", and section 13 gives every Data Principal a right to "readily available means of grievance redressal" for any act or omission regarding the Data Fiduciary's obligations or the exercise of her rights.${cite(1)} The Data Fiduciary must respond within the period prescribed, and the person must exhaust this route before going to the Board (section 13(3)).</p>
<p>Rule 14(3) fills in the timeline: every Data Fiduciary and Consent Manager must prominently publish the period within which it will respond to grievances and implement measures to keep to it, and the period must be reasonable and not more than <strong>90 days</strong>.${cite(2)} Rule 14(1) also requires publishing how to make a rights request and which identifiers are needed to find the person.</p>
${callout("key", "Why speed matters", "<p>Because section 13(3) requires people to come to you first, a clear and timely reply often closes the matter. Silence, or a reply that misses the published period, sends it to the Board and invites an inquiry.</p>")}

<h3 id="dpo">The Data Protection Officer — section 10(2)(a)</h3>
<p>A Significant Data Fiduciary must appoint a DPO who represents it under the Act, is based in India, is an individual responsible to the board of directors or similar governing body, and is the point of contact for the grievance redressal mechanism.${cite(1)} The DPO is therefore both a senior governance role and the top of the complaint process. No Significant Data Fiduciaries had been notified as of December 2026, as far as we could find, but large platforms, banks, telecoms and health networks should plan for it.</p>
<p>For a full description of the DPO's job, read <a href="/insight/dpo-services-india">DPO services in India</a> and the <a href="/resources/guides/dpo-handbook">DPO handbook</a>.</p>

<h2 id="other-laws">Other laws that require a grievance officer</h2>
${table(
  ["Law", "Who", "Acknowledge within", "Resolve within"],
  [
    ["IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended in 2022", "Intermediaries: social media, marketplaces, hosting, messaging and similar platforms", "24 hours", "15 days; 72 hours for certain content-removal complaints; users can appeal to a Grievance Appellate Committee within 30 days"],
    ["Consumer Protection (E-Commerce) Rules, 2020", "E-commerce entities and sellers on marketplaces", "48 hours", "One month"],
    ["IT (Reasonable Security Practices…) Rules, 2011 — the SPDI Rules", "Bodies corporate handling sensitive personal data", "—", "One month; these rules lose their legal basis when section 44(2) of the DPDP Act takes effect in May 2027"],
  ],
  "Grievance officer rules outside the DPDP Act"
)}
<p class="lg-source-note">IT Rules timelines as amended in October 2022; e-commerce timelines from the 2020 Rules.${cite(3, 4)}</p>

<h3 id="it-rules">Intermediaries — the IT Rules, 2021</h3>
<p>Every intermediary must publish the name and contact details of a grievance officer and the mechanism for complaints. As amended in October 2022, the grievance officer must acknowledge complaints within 24 hours and dispose of them within 15 days, and must act within 72 hours on complaints seeking removal of certain categories of prohibited content.${cite(3)} A user unhappy with the grievance officer's decision can appeal to a Grievance Appellate Committee within 30 days, and the intermediary must comply with the committee's order.</p>
<p><strong>Significant social media intermediaries</strong> — those above the user threshold notified by the Government — carry extra duties: a chief compliance officer, a nodal contact person for law enforcement, and a resident grievance officer, all resident in India, plus periodic compliance reports. Many companies are intermediaries without thinking of themselves that way: marketplaces, review sites, community platforms, hosting and messaging services.</p>

<h3 id="ecommerce-rules">E-commerce — the Consumer Protection (E-Commerce) Rules, 2020</h3>
<p>E-commerce entities must set up an adequate grievance redressal mechanism, display the name, contact details and designation of the grievance officer, acknowledge consumer complaints within 48 hours and redress them within one month.${cite(4)} Marketplaces must also show the grievance details of sellers, and sellers on marketplaces must appoint their own grievance officers. The rules also require a nodal person or senior designated functionary to ensure compliance.</p>

<h3 id="spdi">Bodies corporate — the SPDI Rules, 2011 (until May 2027)</h3>
<p>Until the DPDP Act's section 44(2) takes effect, bodies corporate handling sensitive personal data must designate a grievance officer, publish the officer's name and contact details on the website, and address discrepancies and grievances expeditiously, within one month of receipt. When section 44(2) omits section 43A and the rule-making power behind the SPDI Rules in May 2027, this obligation falls away and the DPDP mechanism takes over. Read <a href="/insight/it-act-spdi-rules-to-dpdp-act">From IT Act SPDI Rules to the DPDP Act</a>.</p>

<h3 id="sector">Sector regulators</h3>
<p>Banks, NBFCs, insurers, securities intermediaries and telecom operators also have complaint-handling rules from their regulators, often with their own ombudsman routes — for example the RBI's Integrated Ombudsman Scheme for regulated entities. A privacy complaint from a bank customer may therefore be both a DPDP grievance and a banking complaint. The combined function described below handles this by tagging each ticket with every regime that applies and working to the shortest clock.</p>

<h2 id="dpo-vs-go">DPO vs grievance officer vs contact person</h2>
${table(
  ["", "Contact person (DPDP)", "Grievance officer (IT / e-commerce / SPDI)", "DPO (DPDP, SDFs only)"],
  [
    ["Main job", "Answer questions about processing", "Receive and resolve complaints within set timelines", "Represent the SDF under the Act; oversee compliance; point of contact for grievances"],
    ["Seniority", "Any appropriate person", "Usually a manager-level role", "Senior; responsible to the board of directors"],
    ["Location", "Not specified", "Resident in India for SSMIs; not specified otherwise", "Based in India"],
    ["Published?", "Yes — website or app, and every rights reply", "Yes — name and contact details", "Yes — as the Rule 9 contact"],
    ["Can be combined?", "Yes, with the grievance officer", "Yes, with the contact person", "Yes — the DPO is the grievance contact; others can support"],
  ],
  "How the roles compare"
)}
<p>Under the GDPR, a DPO is required for public authorities and for organisations whose core activities involve large-scale regular monitoring or large-scale processing of special-category data, and the role carries independence protections.${cite(5)} Indian groups with EU operations may already have a GDPR DPO; that person can also act as the Indian contact person, but a Significant Data Fiduciary's DPO must be based in India.</p>
`;

const body = PART_1 + GRIEVANCE_PART_2 + GRIEVANCE_PART_4 + GRIEVANCE_PART_3;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const grievanceOfficer: InsightUpdate = {
  excerpt:
    "Grievance officer, DPO or contact person? A complete guide to India's complaint roles under the DPDP Act, IT Rules, e-commerce rules and SPDI Rules — timelines, a combined process, reply templates, metrics, scenarios and a 60-day plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
