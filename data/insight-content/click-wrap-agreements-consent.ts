// data/insight-content/click-wrap-agreements-consent.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { CW_PART_2 } from "./click-wrap-agreements-consent-part2";
import { CW_PART_3 } from "./click-wrap-agreements-consent-part3";
import { CW_PART_4 } from "./click-wrap-agreements-consent-part4";
import { CW_PART_5 } from "./click-wrap-agreements-consent-part5";
import { CW_PART_6 } from "./click-wrap-agreements-consent-part6";
import { CW_PART_7 } from "./click-wrap-agreements-consent-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Planet49 (CJEU) · 4 Dark patterns guidelines · 5 GDPR · 6 Oravel v Bhalla
// 7 Clickwrap cases · 8 E-Commerce Rules · 9 Consumer Protection Act · 10 IT Act · 11 BSA section 63 · 12 Consent Manager portal · 13 IT Rules amendment · 14 RBI Digital Lending · 15 TRAI 2025
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.planet49, SRC.darkPatterns, SRC.gdpr, SRC.oravelDelhi2024, SRC.clickwrapCases, SRC.ecomRules, SRC.cpa2019, SRC.itAct2000, SRC.bsaEvidence, SRC.cmPortalPib, SRC.itRules2022, SRC.rbiDigitalLending, SRC.trai2025];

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
  {
    q: "Are hyperlinked website terms binding in India?",
    a: "They can be. In Oravel Stays v Nikhil Bhalla (2024), the Delhi High Court held that an arbitration clause in website terms was incorporated into an agreement that expressly referred and hyperlinked to those terms. The key is a clear reference and a fair chance to see the terms.",
  },
  {
    q: "Is a click-wrap agreement with a minor valid?",
    a: "Under Indian contract law a person under 18 cannot contract, so the agreement is void as against the minor. Separately, the DPDP Act requires verifiable parental consent before processing a child's personal data, so an age checkbox is not enough.",
  },
  {
    q: "Can consumer commissions strike down online terms?",
    a: "Yes. The Consumer Protection Act, 2019 defines unfair contracts and lets State Commissions and the National Commission declare unfair terms null and void under sections 49(2) and 59(2).",
  },
  {
    q: "Does every field in a sign-up form need consent?",
    a: "No. Data a user voluntarily provides to get the service — login details, delivery address, payment details — can usually rely on section 7(a) for that purpose. Optional purposes such as marketing, personalisation and partner sharing need separate consent.",
  },
  {
    q: "Are pre-ticked boxes allowed for consent in India?",
    a: "No. They are not a clear affirmative action under the DPDP Act, and the E-Commerce Rules prohibit recording purchase consent automatically, including through pre-ticked checkboxes.",
  },
  {
    q: "How do we prove a user accepted our terms?",
    a: "Keep per-user logs of the terms version, timestamp, channel and action, archived copies of each terms version and screen, and tamper-evident storage. Electronic records are proved under section 63 of the Bharatiya Sakshya Adhiniyam, 2023, which prescribes a certificate.",
  },
  {
    q: "Do we need fresh consent when we change our privacy policy?",
    a: "Only if the change adds a new purpose or new data that relies on consent. Minor clarifications need a notice of the update, but a new purpose needs a new notice and fresh consent or another valid ground.",
  },
  {
    q: "How easy must withdrawal be?",
    a: "Comparable to how consent was given (section 6(4)). If consent took one tap, withdrawal should take about one tap — for example a toggle in settings or an unsubscribe link — and processing must stop within a reasonable time.",
  },
  {
    q: "Is an Android or iOS permission prompt DPDP consent?",
    a: "No. A permission prompt controls technical access, not the purposes of processing. The notice and consent for the purpose still need to meet the DPDP Act, and the app should request only permissions the feature needs.",
  },
  {
    q: "What dark patterns affect consent screens?",
    a: "Forced action, confirm shaming, interface interference, nagging, trick questions, subscription traps, basket sneaking and false urgency are among the patterns listed in the 2023 guidelines that commonly appear in sign-up and checkout flows.",
  },
  {
    q: "What about consents collected before the DPDP Act?",
    a: "Section 5(2) requires a notice to those Data Principals as soon as reasonably practicable, and processing may continue until they withdraw consent. Where old consent was bundled or vague, seeking fresh specific consent for optional purposes is the safer course.",
  },
  {
    q: "Who is responsible for consent on a marketplace?",
    a: "Each party for its own role. The marketplace operator is usually the Data Fiduciary for accounts and its own marketing; sellers may be separate Data Fiduciaries for fulfilment; logistics partners are usually processors. The notice should tell users who receives their data and why.",
  },
  {
    q: "Can our terms say users cannot withdraw consent?",
    a: "No. Section 6(4) gives a right to withdraw at any time, and section 6(2) makes any part of a consent that infringes the Act invalid to that extent.",
  },
  {
    q: "Should optional consents be asked for at sign-up?",
    a: "Only the ones the user is likely to want straight away. Asking for each optional consent when it becomes relevant — for example personalisation when the user first opens recommendations — reduces consent fatigue and produces clearer, more defensible choices. Each request still needs its own notice, a clear affirmative action and an easy withdrawal route in account settings.",
  },
];

const body = `
<p class="lg-lead">The architecture of modern digital commerce rests on an unassuming yet powerful legal device: the click-wrap agreement. Whether subscribing to a service, downloading an app or making a purchase, users routinely click "I agree" to terms that are often lengthy and technical. Contract law has long accepted that click as a valid acceptance. India's Digital Personal Data Protection Act, 2023 (DPDP Act) now asks a harder question: is that same click valid <em>consent</em> to process personal data? Often, it is not.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> click-wrap under contract law · why acceptance is not consent · the notice · lessons abroad · dark patterns · design checklist · formation online · hyperlinked terms · minors · standard-form and unfair terms · e-commerce rules · proving acceptance · foreign cases · section 6(1) element by element · consent or section 7(a) · notices · withdrawal · consent managers · legacy consents · burden of proof · sign-up flow · checkout · app permissions · updating terms · B2B click-wrap · assisted channels · sample wording · consent records · dark patterns map · platforms and IT Rules · GDPR comparison · worked examples · myths · audit checklist · click vs e-signature · jurisdiction clauses · digital lending · telecom marketing · health apps · gaming · chat-based acceptance · accessibility · selling abroad · clause-by-clause review · marketplace roles · 30-day plan · product team questions · before and after · FAQs</nav>

<h2 id="contract-law">Click-wrap under Indian contract law</h2>
<p>Indian law recognises contracts formed online. Section 10A of the Information Technology Act, 2000 provides that a contract is not unenforceable merely because it was formed using electronic records, and the essentials of a valid contract under the Indian Contract Act, 1872 — offer, acceptance, consideration, free consent and capacity — still apply. Courts generally look at whether the user had reasonable notice of the terms and took a clear step to accept them.${cite(7, 10)}</p>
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

const content = body + CW_PART_2 + CW_PART_3 + CW_PART_4 + CW_PART_5 + CW_PART_6 + CW_PART_7 + faqSection(faqs) + sourcesSection(sources);

export const clickWrapConsent: InsightUpdate = {
  excerpt:
    "Click-wrap agreements are valid contracts in India, but clicking 'I agree' is rarely valid consent under the DPDP Act. The legal tests, the notice rules, lessons from Planet49 and dark-patterns rules, and a design checklist.",
  content,
  readTime: readTimeOf(content),
  updated: "2 Dec 2026",
  faqs,
  sources,
};
