// data/insight-content/edtech-childrens-data-dpdp.ts
// Long-form playbook: children's data and EdTech under the DPDP Act and Rules.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { EDTECH_PART_2 } from "./edtech-childrens-data-dpdp-part2";
import { EDTECH_PART_3 } from "./edtech-childrens-data-dpdp-part3";
import { EDTECH_PART_4 } from "./edtech-childrens-data-dpdp-part4";
import { EDTECH_PART_5 } from "./edtech-childrens-data-dpdp-part5";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Removal of Difficulties Order · 4 Dark patterns guidelines
// · 5 Coaching advertisement guidelines · 6 Coaching centre guidelines · 7 APAAR Supreme Court order · 8 GDPR
const sources = [
  SRC.dpdpAct,
  SRC.dpdpRules,
  SRC.rodOrder2026,
  SRC.darkPatterns,
  SRC.coachingAds2024,
  SRC.coachingCentres2024,
  SRC.apaarSc2026,
  SRC.gdpr,
];

const faqs = [
  {
    q: "Who is a child under the DPDP Act?",
    a: "Anyone who has not completed 18 years (section 2(f)). That is higher than in many other countries, so most school and coaching learners in India are children under the Act.",
  },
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
  {
    q: "Is DigiLocker mandatory for parental verification?",
    a: "No. Rule 10 names details or tokens made available through a Digital Locker service provider as one option. The Data Fiduciary chooses appropriate measures, and must be able to show they were adequate.",
  },
  {
    q: "Can a 17-year-old consent for themselves?",
    a: "No. Under the DPDP Act, consent for a person under 18 must come from a parent or lawful guardian. The Central Government can notify a lower age for specific Data Fiduciaries whose processing is verifiably safe (section 9(5)), but no such notification exists as of December 2026.",
  },
  {
    q: "What happens when a learner turns 18?",
    a: "The Act does not say. A sensible approach is to ask the new adult to review and confirm their own consents, give them the notice directly, and stop relying on the parent's consent for new purposes.",
  },
  {
    q: "Are schools Data Fiduciaries?",
    a: "Yes, for the personal data of students, parents and staff that they process digitally. The Fourth Schedule exempts them from parental consent and the tracking ban only for tracking and behavioural monitoring for educational activities or the child's safety; other duties — notice, security, breach reporting, erasure — still apply.",
  },
  {
    q: "Is online proctoring allowed for under-18 students?",
    a: "Webcam, screen and behaviour monitoring during exams is behavioural monitoring. A school can rely on its exemption for educational activities; a B2C platform needs verifiable parental consent and must not reuse the data for anything else. Keep recordings briefly and review flags by a human.",
  },
  {
    q: "Can we call students who fill in a lead form?",
    a: "If the student is under 18, processing their contact details needs verifiable parental consent. Address counselling and sales calls to parents with their consent, and ask the age question on the form before collecting more.",
  },
  {
    q: "Do coaching centres face other rules on student data?",
    a: "Yes. The Ministry of Education's 2024 guidelines for coaching centres bar enrolling students below 16, and the CCPA's 2024 guidelines on coaching advertisements require written consent, obtained after a student's success, before using their name, photo or testimonial in ads.",
  },
  {
    q: "Can we use a topper's photo in our ads?",
    a: "Only with the student's written consent obtained after the result, under the CCPA's 2024 coaching advertisement guidelines. If the student is under 18, the DPDP Act also requires verifiable parental consent for that use.",
  },
  {
    q: "What is the penalty for breaching the children's data rules?",
    a: "Up to ₹200 crore under item 3 of the Schedule to the DPDP Act. A data breach caused by inadequate security can attract up to ₹250 crore, and failure to report a breach up to ₹200 crore.",
  },
  {
    q: "Does the DPDP Act affect APAAR IDs?",
    a: "APAAR is a government scheme, but the Supreme Court in July 2026 directed that processing under it must comply with the DPDP Act and that consent forms must include an option to refuse, extending an Odisha High Court ruling nationwide.",
  },
  {
    q: "When do these rules apply?",
    a: "Section 9 and Rules 10 to 12 apply from May 2027, 18 months after the Rules were notified on 13 November 2025. The coaching guidelines and dark patterns guidelines already apply.",
  },
  {
    q: "Can a school share student data with an EdTech partner?",
    a: "If the EdTech partner processes the data only on the school's instructions under a contract, it is the school's Data Processor. If the partner wants to use the data for its own products or marketing, it becomes a Data Fiduciary for that use and needs verifiable parental consent — and section 9(3) still bans targeted advertising to the students.",
  },
  {
    q: "Are streaks and gamification banned?",
    a: "Not automatically. Badges for completing lessons are part of learning. Features that monitor behaviour to maximise time in the app — engagement scoring, loss-aversion nudges, late-night reminders — are much closer to the behavioural monitoring section 9(3) prohibits, and may also harm well-being under section 9(2).",
  },
  {
    q: "Can we record live classes with children?",
    a: "Yes, with parents told in advance and consenting where you are a B2C Data Fiduciary. Let children join with cameras off, restrict access to the batch, and delete recordings when the course ends.",
  },
  {
    q: "Do tuition teachers running WhatsApp groups need to worry about the DPDP Act?",
    a: "The Act applies to anyone processing digital personal data in a professional or commercial context. A tuition teacher's batch group shares children's and parents' phone numbers with all members. Broadcast lists or announcement channels, adding parents rather than children, and removing members after the batch ends reduce the risk.",
  },
  {
    q: "Can we use children's data to train our AI models?",
    a: "Only with a lawful basis that covers training — for a child, verifiable parental consent that specifically mentions it — and only where it does not amount to prohibited tracking or monitoring or harm the child's well-being. De-identified, aggregated data is the safer route.",
  },
  {
    q: "What should we do with existing under-18 accounts created without parental consent?",
    a: "Before May 2027, ask each such account to add a parent, run the parent through Rule 10 verification and the new notice, and limit unverified accounts to the minimum needed to keep a purchased course running. Set and announce a date after which unverified accounts are suspended and their data deleted.",
  },
  {
    q: "Is a school ERP vendor responsible for parental consent?",
    a: "Usually not. The school is the Data Fiduciary and decides whether its Fourth Schedule exemption applies or consent is needed. The ERP vendor, as Data Processor, must follow the school's instructions, keep the data secure and help with breaches and rights requests.",
  },
];

const PART_1 = `
<p class="lg-lead">India's EdTech sector is built on children's data — and the DPDP Act, 2023 sets "child" at under 18. That single definition makes EdTech one of the sectors most affected by the Act. This playbook explains who the Data Fiduciary is in each business model, how verifiable parental consent works under Rule 10, what the bans on tracking, behavioural monitoring and targeted ads mean for product design, how the Fourth Schedule exemptions work for schools, how coaching and advertising rules interact with the Act, and what to do before May 2027.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> why EdTech is different · who is the Data Fiduciary · contracts with schools · verifiable parental consent · age assurance · persons with disability · the parent notice · consent records · what counts as detriment · WhatsApp groups and shared devices · colleges · international comparison · the bans in section 9 · feature-by-feature review · learning analytics · AI tutors · proctoring · live classes and chat · child safety · Fourth Schedule exemptions · schools as Data Fiduciaries · APAAR and government data · sales and counselling · coaching advertisement rules · dark patterns · financing partners · security and breaches · retention · rights requests · turning 18 · vendors · worked example · penalties · roadmap · FAQs</nav>

<h2 id="why">Why EdTech is different</h2>
<p>The DPDP Act defines a child as an individual who has not completed eighteen years (section 2(f)).${cite(1)} Most comparable laws set a lower threshold for online consent. In India, every school student and most coaching and test-prep learners are children, which means:</p>
<ul>
  <li>Processing their personal data needs <strong>verifiable consent of a parent</strong> (section 9(1)).</li>
  <li>Processing likely to cause a <strong>detrimental effect on their well-being</strong> is prohibited (section 9(2)).</li>
  <li><strong>Tracking, behavioural monitoring and targeted advertising</strong> directed at them are prohibited (section 9(3)).</li>
  <li>Breaching these obligations carries a maximum penalty of <strong>₹200 crore</strong>.${cite(1)}</li>
</ul>
<p>Rules 10, 11 and 12 and the Fourth Schedule fill in the details, and they apply from May 2027.${cite(2)} For a sector whose products depend on understanding how each learner behaves, these are design constraints, not paperwork.</p>

<h2 id="who">First question: who is the Data Fiduciary?</h2>
<p>A Data Fiduciary decides the purpose and means of processing; a Data Processor processes on its behalf (section 2(i) and 2(k)).${cite(1)} In EdTech the answer depends on the business model, and one company can be both for different activities.</p>
${table(
  ["Business model", "Data Fiduciary", "EdTech company's role"],
  [
    ["App sold directly to parents or students (B2C)", "EdTech company", "Fiduciary — all of section 9 applies"],
    ["Learning platform licensed to schools, used on the school's instructions (B2B)", "The school", "Data Processor — must follow the school's contract; cannot use data for its own purposes"],
    ["Platform licensed to schools that also markets to the same students", "Both, for different purposes", "Processor for school use; Fiduciary for its own marketing — which needs parental consent and cannot be targeted advertising to children"],
    ["School ERP, fee or attendance software", "The school", "Data Processor"],
    ["Tutor marketplace connecting families with independent tutors", "The marketplace for its platform; each tutor for their own teaching records", "Fiduciary for accounts, matching and payments"],
    ["Test-prep or coaching platform with its own students", "The platform or coaching centre", "Fiduciary"],
    ["Proctoring or assessment vendor hired by an exam body", "The exam body", "Data Processor, unless it reuses data (for example to train models), which makes it a Fiduciary for that use"],
  ],
  "Role analysis for EdTech"
)}
<p>The role decides who must get consent, who answers rights requests and who reports breaches. Write it into every school contract.</p>

<h3 id="school-contracts">What a school contract should say</h3>
<p>Section 8(2) allows a Data Fiduciary to engage a Data Processor only under a valid contract, and section 8(1) keeps the school responsible for what the processor does.${cite(1)} A B2B EdTech contract should cover:</p>
${checklist([
  "Roles: the school is the Data Fiduciary; the vendor processes only on documented instructions",
  "Purposes: the specific educational activities covered, and a ban on any other use, including product marketing to students",
  "Whether the school's Fourth Schedule exemption is relied on, and for which features",
  "Who obtains parental consent where the exemption does not apply",
  "Security safeguards meeting Rule 6, and breach notice to the school without delay so it can meet Rule 7",
  "Sub-processors: list, approval and flow-down terms",
  "Retention and deletion at the end of the term and on the school's instruction",
  "Help with parents' rights requests and grievances",
  "Data location, if the school or its board requires it",
  "No use of student data to train general-purpose models without a lawful basis",
])}

<h2 id="consent">Verifiable parental consent</h2>
<p>Section 9(1) requires verifiable consent of a parent before processing any personal data of a child; for a person with disability who has a lawful guardian, the guardian's consent.${cite(1)} The DPDP (Removal of Difficulties) Order, 2026 adjusted the wording of section 9(1) so that it reads "of a child or of a person with disability", confirming that verifiable consent applies separately to both groups.${cite(3)}</p>
<p>Rule 10 says how. The Data Fiduciary must adopt appropriate technical and organisational measures, and observe due diligence to check that the person identifying as the parent is an identifiable adult, by reference to:${cite(2)}</p>
<ol>
  <li><strong>reliable details of identity and age already available</strong> with the Data Fiduciary — for example, a parent who is already a verified user; or</li>
  <li><strong>details of identity and age, or a virtual token mapped to them, issued by an authorised entity</strong> — an entity entrusted by law or government with issuing such details — including those made available through a Digital Locker service provider.</li>
</ol>
<p>Rule 10 does not prescribe a single method. It requires the Data Fiduciary to choose measures and to be able to show that a real adult gave consent.</p>

<h3 id="flow">A practical B2C flow</h3>
<ol>
  <li><strong>Age gate</strong> at sign-up — ask for date of birth neutrally, without hinting at the "right" answer. Confirming that a user is not a child is itself an exempt purpose under Part B of the Fourth Schedule.${cite(2)}</li>
  <li>If the learner is under 18, ask for the <strong>parent's account or contact</strong> and stop collecting the child's data until consent is complete.</li>
  <li><strong>Verify the parent</strong> — using details you already hold if the parent is an existing verified user, or an identity and age token from an authorised entity such as through DigiLocker.</li>
  <li>Show the parent the <strong>Rule 3 notice</strong> and record consent by purpose: core learning service, progress reports, optional features, marketing to the parent.</li>
  <li>Create the child's profile only after consent, and link it to the parent's account.</li>
  <li>Give the parent a <strong>dashboard</strong> to review data, change consents and withdraw.</li>
</ol>

<h3 id="age-assurance">Age assurance options</h3>
${table(
  ["Method", "Strength", "Notes"],
  [
    ["Self-declared date of birth", "Weak on its own", "Acceptable as a first gate, not as verification of the parent"],
    ["Checkbox \"I am a parent\"", "Not enough", "Does not check that the person is an identifiable adult"],
    ["Parent already holds a verified adult account", "Strong", "Rule 10's first path — reliable details already available"],
    ["Identity and age token through DigiLocker or another authorised entity", "Strong", "Rule 10's second path; collect only the age confirmation you need"],
    ["Payment by a card or account in the parent's name", "Supporting evidence", "Useful alongside other checks; does not by itself prove age"],
    ["School-issued credentials", "Strong for school-linked products", "Where the school is the Data Fiduciary, its own processes apply"],
  ],
  "Ways to check age and parenthood"
)}
${callout("tip", "Collect the minimum", "<p>Verification should confirm that the parent is an adult and link them to the child's account. Store the result and a reference to the token or check, not copies of identity documents, unless a law requires it.</p>")}

<h3 id="section-9-5">Can the age threshold change?</h3>
<p>Section 9(4) lets the Central Government exempt classes of Data Fiduciaries or purposes from section 9(1) and 9(3) — this is what Rule 12 and the Fourth Schedule do. Section 9(5) lets it notify an age above which a particular Data Fiduciary is exempt from those provisions, if it is satisfied that the Data Fiduciary processes children's data in a verifiably safe manner.${cite(1)} No such notification has been issued as of December 2026. Until one is, every user under 18 needs parental consent unless a Fourth Schedule exemption applies.</p>

<h2 id="disability">Learners with disabilities</h2>
<p>Rule 11 applies to persons with disability who, despite adequate support, cannot take legally binding decisions, and who have a lawful guardian. The Data Fiduciary must verify that the guardian was appointed by a court, a designated authority under the Rights of Persons with Disabilities Act, 2016, or a local level committee under the National Trust Act, 1999.${cite(2)} It does not apply to every learner with a disability: a student with a visual or hearing impairment who can make their own decisions consents like anyone else of their age. Special-education platforms should build a guardianship check alongside the parental check.</p>
`;

const body = PART_1 + EDTECH_PART_5 + EDTECH_PART_2 + EDTECH_PART_3 + EDTECH_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const edtechChildren: InsightUpdate = {
  excerpt:
    "A complete DPDP Act playbook for EdTech and children's data: roles with schools, verifiable parental consent under Rule 10, the bans on tracking and targeted ads, AI tutors and proctoring, Fourth Schedule exemptions, coaching ad rules, APAAR, breaches, penalties and a roadmap to May 2027.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
