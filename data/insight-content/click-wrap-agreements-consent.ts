// data/insight-content/click-wrap-agreements-consent.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Planet49 (CJEU) · 4 Dark patterns guidelines · 5 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.planet49, SRC.darkPatterns, SRC.gdpr];

const faqs = [
  {
    q: "Are click-wrap agreements valid in India?",
    a: "Yes. A contract formed electronically is not unenforceable merely because it was formed electronically (section 10A of the Information Technology Act, 2000), and courts apply the ordinary tests of the Indian Contract Act, 1872. The user must have had a fair opportunity to see the terms and must have clearly accepted them.",
  },
  {
    q: "Does clicking 'I agree' to terms of service count as consent under the DPDP Act?",
    a: "Not automatically. DPDP consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the personal data needed for the purpose. A single 'I agree' covering terms, marketing and data sharing usually fails the specific and unconditional tests.",
  },
  {
    q: "Can a company require consent to marketing as a condition of using its service?",
    a: "No, if the marketing is not necessary for the service. Consent must be limited to the data necessary for the specified purpose, and the DPDP Act's own illustration shows that consent to unnecessary processing is not valid.",
  },
  {
    q: "Who has to prove that consent was given?",
    a: "The Data Fiduciary. Where consent is the basis for processing, section 6(10) of the DPDP Act places the burden on the Data Fiduciary to prove that notice was given and consent was obtained in line with the Act and Rules.",
  },
];

const body = `
<p class="lg-lead">The architecture of modern digital commerce rests on an unassuming yet powerful legal device: the click-wrap agreement. Whether subscribing to a service, downloading an app or making a purchase, users routinely click "I agree" to terms that are often lengthy and technical. Contract law has long accepted that click as a valid acceptance. India's Digital Personal Data Protection Act, 2023 (DPDP Act) now asks a harder question: is that same click valid <em>consent</em> to process personal data? Often, it is not.</p>

<h2 id="contract-law">Click-wrap under Indian contract law</h2>
<p>Indian law recognises contracts formed online. Section 10A of the Information Technology Act, 2000 provides that a contract is not unenforceable merely because it was formed using electronic records, and the essentials of a valid contract under the Indian Contract Act, 1872 — offer, acceptance, consideration, free consent and capacity — still apply. Courts generally look at whether the user had reasonable notice of the terms and took a clear step to accept them.</p>
${table(
  ["Type", "How acceptance happens", "Enforceability"],
  [
    ["Click-wrap", "User ticks a box or clicks 'I agree' next to the terms", "Generally enforceable if terms were reasonably presented"],
    ["Sign-in-wrap", "Using the service or signing up is said to mean acceptance, with a link to terms", "Depends on how clearly notice was given"],
    ["Browse-wrap", "Terms sit behind a footer link; no action is required", "Weakest; often unenforceable without proof of notice"],
  ],
  "Kinds of online agreements"
)}

<h2 id="consent-is-different">Why contract acceptance is not DPDP consent</h2>
<p>The DPDP Act sets its own, stricter standard. Consent must be <strong>free, specific, informed, unconditional and unambiguous</strong>, given by a <strong>clear affirmative action</strong>, and limited to the personal data <strong>necessary for the specified purpose</strong> (section 6(1)).${cite(1)} The Act's illustration makes the point: a telemedicine app asks for consent to process data for telemedicine and to access the user's phone contact list; because the contact list is not necessary for telemedicine, consent is limited to the telemedicine processing.${cite(1)}</p>
${table(
  ["Test", "Contract acceptance", "DPDP consent"],
  [
    ["Granularity", "One acceptance for the whole document", "Specific to each purpose"],
    ["Conditionality", "Accept everything or do not use the service", "Cannot be a condition for unnecessary processing"],
    ["Information", "Terms available somewhere", "A separate notice, in clear and plain language, before or with the request"],
    ["Withdrawal", "Usually only by ending the contract", "Any time, as easily as consent was given (section 6(4))"],
    ["Proof", "General evidence rules", "The Data Fiduciary must prove notice and consent (section 6(10))"],
  ]
)}
<p>Section 6(2) adds that any part of a consent that infringes the Act or any other law is invalid to that extent — so a clause asking users to give up their right to complain to the Data Protection Board would have no effect.${cite(1)}</p>

<h2 id="notice">The notice that must come with consent</h2>
<p>Every consent request must be accompanied or preceded by a notice (section 5). The DPDP Rules require that notice to be understandable on its own, independent of other information, and to give an itemised description of the personal data and the specific purpose, plus a link to withdraw consent, exercise rights and complain to the Board (Rule 3).${cite(1, 2)} A notice may be given in English or any language in the Eighth Schedule to the Constitution (section 6(3)).${cite(1)}</p>

<h2 id="global-lessons">Lessons from other jurisdictions</h2>
<p>Courts and regulators abroad have rejected weak consent designs. In <em>Planet49</em> (2019), the Court of Justice of the EU held that a pre-ticked checkbox does not give valid consent to cookies.${cite(3)} The EU GDPR similarly requires consent to be a clear affirmative act, distinguishable from other matters and as easy to withdraw as to give (Article 7).${cite(5)} US courts have refused to enforce browse-wrap terms that users were never shown. Indian businesses selling abroad face these standards too.</p>

<h2 id="dark-patterns">Dark patterns: the consumer-law overlay</h2>
<p>The Guidelines for Prevention and Regulation of Dark Patterns, 2023, issued under the Consumer Protection Act, list prohibited practices including forced action, confirm shaming, interface interference, trick questions, nagging and subscription traps.${cite(4)} Many of them are exactly how bad consent screens work — hiding the "decline" option, shaming users who refuse, or forcing sign-up to complete a purchase. A consent flow can therefore breach both the DPDP Act and consumer law.</p>
${callout(
  "warn",
  "Design traps to remove",
  "<p>Pre-ticked boxes; one checkbox for terms, privacy and marketing; a bright 'Accept all' next to a grey, hidden 'Manage'; repeated pop-ups after a user declines; and withdrawal buried in an email-only process.</p>"
)}

<h2 id="good-design">Designing click-wrap flows that also meet the DPDP Act</h2>
${checklist([
  "Keep acceptance of terms of service separate from consent to optional processing",
  "Show a short, layered notice with an itemised list of data and purposes before the consent controls",
  "Use unticked, separate toggles for each optional purpose (marketing, personalisation, sharing with partners)",
  "Give 'Accept' and 'Decline' equal visual weight",
  "Collect only what each purpose needs; drop fields that are 'nice to have'",
  "Offer the notice in the user's language where you serve regional audiences",
  "Record a consent log: user, notice version, purposes, timestamp and channel",
  "Put withdrawal in account settings and every marketing message, and act on it promptly",
  "Support registered Consent Managers where your users choose to use them",
])}
<p>See how a large platform rebuilt its consent journey in our <a href="/resources/case-studies/consent-management-ecommerce">consent management case study</a>, and read <a href="/lawful-processing">lawful processing and consent</a> for the legal detail. You can draft a compliant notice with the <a href="/generator">document generator</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const clickWrapConsent: InsightUpdate = {
  excerpt:
    "Click-wrap agreements are valid contracts in India, but clicking 'I agree' is rarely valid consent under the DPDP Act. The legal tests, the notice rules, lessons from Planet49 and dark-patterns rules, and a design checklist.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
