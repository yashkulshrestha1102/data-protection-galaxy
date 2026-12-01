// data/insight-content/edtech-childrens-data-dpdp.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Removal of Difficulties Order · 4 Dark patterns guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.rodOrder2026, SRC.darkPatterns];

const faqs = [
  {
    q: "Is an EdTech company exempt from parental consent like a school?",
    a: "Not as such. The Fourth Schedule exemption in Part A covers educational institutions, and only for tracking and behavioural monitoring for educational activities or the child's safety. An EdTech company selling directly to families is not an educational institution, so it needs verifiable parental consent for users under 18. Where it works only on a school's instructions, the school is the Data Fiduciary and the EdTech company is its Data Processor.",
  },
  {
    q: "Can an EdTech app use learning analytics on children?",
    a: "Section 9(3) bans tracking and behavioural monitoring of children unless an exemption applies. Adaptive learning that adjusts lessons based on a child's answers may be argued to be core to the service, but profiling across sessions, engagement tracking for growth and anything used for advertising are high risk. Design analytics narrowly and get legal review.",
  },
  {
    q: "Can EdTech platforms advertise to students?",
    a: "Not with targeted advertising directed at children — section 9(3) prohibits it. Contextual promotion of your own courses to the parent, with the parent's consent, is a safer route.",
  },
  {
    q: "How should an EdTech app verify a parent?",
    a: "Rule 10 requires checking that the person consenting is an identifiable adult, using reliable identity and age details already held or details or a virtual token from an authorised entity, such as via DigiLocker. Self-declared ages and a checkbox are not enough.",
  },
];

const body = `
<p class="lg-lead">India's EdTech sector is built on children's data — and the DPDP Act, 2023 sets "child" at under 18. That single definition makes EdTech one of the sectors most affected by the Act. This playbook explains who the Data Fiduciary is, how verifiable parental consent works, what the bans on tracking and targeted ads mean for product design, and what changes before May 2027.</p>

<h2 id="who">First question: who is the Data Fiduciary?</h2>
${table(
  ["Business model", "Data Fiduciary", "EdTech company's role"],
  [
    ["App sold directly to parents or students (B2C)", "EdTech company", "Fiduciary — all of section 9 applies"],
    ["Learning platform licensed to schools, used on the school's instructions (B2B)", "The school", "Data Processor — must follow the school's contract; cannot use data for its own purposes"],
    ["Platform licensed to schools that also markets to the same students", "Both, for different purposes", "Processor for school use; Fiduciary for its own marketing — which needs parental consent and cannot be targeted advertising to children"],
  ],
  "Role analysis for EdTech"
)}
<p>The role decides who must get consent, who answers rights requests and who reports breaches. Write it into every school contract.</p>

<h2 id="consent">Verifiable parental consent</h2>
<p>Section 9(1) requires verifiable consent of a parent before processing any personal data of a child.${cite(1)} Rule 10 says how: the Data Fiduciary must take appropriate measures and check that the person consenting is an identifiable adult, by reference to reliable identity and age details already available to it, or details or a virtual token issued by an authorised entity, including through a DigiLocker service provider.${cite(2)}</p>
<p>A practical flow for a B2C app:</p>
<ol>
  <li><strong>Age gate</strong> at sign-up. Confirming that a user is not a child is itself an exempt purpose under the Fourth Schedule.</li>
  <li>If the learner is under 18, ask for the <strong>parent's account or contact</strong> and stop collecting the child's data until consent is complete.</li>
  <li><strong>Verify the parent</strong> — using details you already hold if the parent is an existing verified user, or a DigiLocker-based age token or similar.</li>
  <li>Show the parent the <strong>Rule 3 notice</strong> and record consent by purpose.</li>
  <li>Give the parent a dashboard to review and withdraw consent.</li>
</ol>
<p class="lg-source-note">In October 2026 the DPDP (Removal of Difficulties) Order, 2026 adjusted the wording of section 9(1) so that it reads "of a child or of a person with disability", confirming that verifiable consent applies separately to both groups.${cite(3)}</p>

<h2 id="bans">The bans: tracking, monitoring and targeted ads</h2>
<p>Section 9(2) bans processing likely to harm a child's well-being, and section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at children.${cite(1)} For EdTech product teams this is the hardest part.</p>
${table(
  ["Feature", "Risk level", "Why"],
  [
    ["Recording quiz scores to show progress to the learner and parent", "Lower", "Part of the service the parent consented to"],
    ["Adaptive lessons based on answers within the course", "Medium", "Close to the core service, but can become behavioural monitoring if it profiles beyond learning"],
    ["Engagement tracking to drive streaks and notifications", "High", "Behavioural monitoring aimed at increasing use"],
    ["Retargeting ads or personalised upsell banners to students", "Prohibited", "Targeted advertising directed at children"],
    ["Selling or sharing learner data with lenders or partners", "Prohibited in practice", "Likely detrimental to well-being and outside the consented purpose"],
  ],
  "EdTech features under section 9"
)}

<h2 id="exemptions">What the Fourth Schedule allows</h2>
<p>Rule 12 and the Fourth Schedule switch off parental consent and the tracking ban in narrow cases.${cite(2)} The ones relevant to education:</p>
<ul>
  <li><strong>Educational institutions</strong> — only for tracking and behavioural monitoring for educational activities or in the child's safety interest.</li>
  <li><strong>Transport providers engaged by schools</strong> — only for location tracking during travel.</li>
  <li><strong>Any Data Fiduciary</strong> — for real-time location for safety, an email-only account, blocking harmful content, or confirming the user is not a child.</li>
</ul>
<p>An EdTech company acting as a school's processor benefits from the school's exemption only within the school's instructions. Direct-to-consumer services do not get it.</p>

<h2 id="other">Other duties that bite in EdTech</h2>
${checklist([
  "Security safeguards under Rule 6 — children's data plus payment data makes EdTech an attractive target",
  "Breach notice to each affected parent and the Board, with a 72-hour detailed report (Rule 7)",
  "Erasure when a course or subscription ends and no law requires retention (section 8(7))",
  "A grievance channel for parents, answered within 90 days at most (Rule 14)",
  `No dark patterns in sales flows — false urgency, subscription traps and drip pricing are prohibited under the 2023 guidelines${cite(4)}`,
])}
${callout("warn", "Penalty exposure", "<p>Breach of the children's data obligations can attract a penalty of up to ₹200 crore under item 3 of the Schedule to the Act — the same tier as failing to report a breach.</p>")}

<h2 id="roadmap">Roadmap to May 2027</h2>
<ol>
  <li>Decide your role (fiduciary or processor) for each product and school contract.</li>
  <li>Build age assurance and parental verification into onboarding.</li>
  <li>Review every analytics, engagement and advertising feature against section 9(3).</li>
  <li>Update notices, school contracts and vendor contracts.</li>
  <li>Test breach and rights-request handling with parents as the contact.</li>
</ol>
<p>Related: <a href="/dpdpa-act/section-9">Section 9 — children's data</a>, <a href="/dpdp-rules/rule-10">Rule 10 — verifiable consent</a>, <a href="/dpdp-rules/rule-12">Rule 12 — exemptions</a> and <a href="/insight/sector-specific-data-protection">other sector rules</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const edtechChildren: InsightUpdate = {
  excerpt:
    "A DPDP Act playbook for EdTech: who is the Data Fiduciary, verifiable parental consent under Rule 10, the ban on tracking and targeted ads to under-18s, Fourth Schedule exemptions and a roadmap to May 2027.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
