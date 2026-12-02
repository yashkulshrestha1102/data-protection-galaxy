// data/insight-content/edtech-childrens-data-dpdp-part5.ts
// Part 5: parent notice and records, section 9(2) detriment, WhatsApp groups and shared devices, colleges,
// international comparison.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RoD Order · 4 Dark patterns · 5 Coaching ads · 6 Coaching centres · 7 APAAR · 8 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const EDTECH_PART_5 = `
<h2 id="parent-notice">The notice parents see</h2>
<p>Every consent request must come with a notice under section 5, and Rule 3 requires it to be understandable on its own, with an itemised description of the personal data and the specified purposes, and the means to withdraw consent, exercise rights and complain to the Board.${cite(1, 2)} For a parent consenting on a child's behalf, the notice should describe the child's data, not the parent's alone. A structure that works on a phone screen:</p>
<blockquote>
<p><strong>About [Child's name]'s data on [App]</strong></p>
<p><strong>What we collect:</strong> name, class, school (optional), answers and scores in lessons and tests, time spent on lessons, and messages your child sends to tutors.</p>
<p><strong>Why:</strong> to run the lessons you choose, adapt practice questions to your child's answers, show progress reports to you, and let tutors answer doubts.</p>
<p><strong>What we never do:</strong> show ads to your child, track your child on other apps or websites, or share your child's data with lenders or advertisers.</p>
<p><strong>Optional features</strong> (you choose): live class recordings · AI doubt-solver · monthly progress email to a second parent.</p>
<p><strong>Your choices:</strong> change or withdraw consent at any time in Parent settings. Ask for a copy, correction or deletion of your child's data. Complain to us at [contact], and to the Data Protection Board of India.</p>
</blockquote>
<p>Offer the notice in English and in the Eighth Schedule languages your families use, as section 5(3) allows them to choose.${cite(1)}</p>

<h3 id="consent-records">Parental consent records</h3>
<p>Section 6(10) places the burden of proving notice and consent on the Data Fiduciary.${cite(1)} For children, the record must also show how the parent was verified.</p>
${table(
  ["Field", "Example"],
  [
    ["Child account", "Learner ID L-55821, date of birth on file"],
    ["Parent account", "Parent ID P-20934"],
    ["Verification method", "Existing verified adult account / age token via DigiLocker (reference only)"],
    ["Verification result and time", "Adult confirmed, 2027-05-20 19:04 IST"],
    ["Notice version and language", "Parent notice v2, Marathi"],
    ["Purposes consented", "Core learning: yes · progress emails: yes · AI doubt-solver: no · recordings: yes"],
    ["Changes", "AI doubt-solver switched on 2027-07-02"],
  ],
  "A parental consent record"
)}

<h2 id="detriment">What counts as detrimental to a child's well-being?</h2>
<p>Section 9(2) prohibits processing likely to cause any detrimental effect on a child's well-being, and it applies even where an exemption removes the need for parental consent.${cite(1)} The Act does not list examples. Practices that are likely to raise the question in EdTech include:</p>
${table(
  ["Practice", "Possible detriment"],
  [
    ["Publishing ranks or scores that identify individual children", "Embarrassment, pressure, bullying"],
    ["Notifications late at night or during school hours designed to pull children back into the app", "Sleep and attention harms; compulsive use"],
    ["Sharing learning or behavioural data with lenders, recruiters or data brokers", "Decisions about the child or family based on childhood data"],
    ["Exposing a child's location or school to other users", "Physical safety risk"],
    ["Labelling children (\"slow learner\", \"at risk\") in records shared outside the teaching relationship", "Stigma that follows the child"],
    ["Keeping detailed behavioural histories for years after the course", "Old data used out of context"],
  ],
  "Section 9(2) red flags"
)}
<p>A useful internal test: would a reasonable parent, told exactly what you do with the data, think it could hurt their child? If yes, do not do it, even with consent.</p>

<h2 id="whatsapp-groups">WhatsApp groups, shared devices and family accounts</h2>
<p>Much Indian teaching happens outside formal platforms. Tuition teachers and coaching centres run batch WhatsApp groups; families share one phone between several children; siblings use the same login. Each creates data protection issues.</p>
<ul>
  <li><strong>Batch WhatsApp groups</strong> expose every member's phone number to all others — including children's and parents' numbers to strangers. Prefer broadcast lists or community announcement channels where members cannot see each other's numbers, add parents rather than children, and remove members when a batch ends.</li>
  <li><strong>Shared devices</strong> mean one child may see another's results or messages. Offer separate profiles with simple switching, and do not show sensitive results on lock-screen notifications.</li>
  <li><strong>Family accounts</strong> with several children should let parents give consent per child and see each child's data separately.</li>
  <li><strong>Teachers' personal phones</strong> holding class lists and photos are outside any security control. Schools should provide official channels and ask staff not to keep student data on personal devices.</li>
</ul>

<h2 id="higher-ed">Colleges and mixed-age learners</h2>
<p>Colleges, universities and skilling platforms usually serve adults, but first-year students and entrance-exam aspirants may be 17. A platform for mixed ages needs the same age gate as a K-12 app: adults consent for themselves, under-18s through a parent. Do not assume that "college" means "adult". For adult learners, the ordinary consent and notice rules apply, and section 9 does not.${cite(1)}</p>
${checklist([
  "Age gate on every sign-up, including for college and entrance-exam products",
  "Separate flows for adult and under-18 learners",
  "Placement and recruiter sharing only with the adult learner's specific consent",
  "Alumni and placement data kept only while the learner wants it",
])}

<h2 id="international">How India compares</h2>
<p>EdTech companies that also serve learners abroad, or that use global vendors, meet different thresholds elsewhere.</p>
${table(
  ["Point", "India — DPDP Act", "EU — GDPR", "United States — COPPA"],
  [
    ["Age threshold", "Under 18", "Under 16 for consent to online services, which member states may lower to 13 (Article 8)", "Under 13"],
    ["Consent", "Verifiable consent of the parent (Rule 10)", "Consent given or authorised by the holder of parental responsibility, with reasonable efforts to verify", "Verifiable parental consent"],
    ["Tracking and targeted ads", "Banned for children (section 9(3))", "No outright ban in the GDPR; children merit specific protection, especially for marketing and profiling", "Restricted through consent requirements"],
    ["Exemptions", "Fourth Schedule classes and purposes", "Other lawful bases besides consent may apply", "Limited exceptions, including for schools in some cases"],
  ],
  "Children's data: India, EU and US"
)}
<p class="lg-source-note">GDPR position from Article 8 and Recital 38.${cite(8)} COPPA summarised in general terms; check the current rule before relying on it.</p>
${callout("info", "Design to the strictest standard", "<p>A product built for Indian rules — under-18 threshold, verified parental consent, no tracking or targeted ads for children — will meet or exceed most other regimes on those points. The reverse is not true: a product designed for COPPA's under-13 line will fall short in India for every learner aged 13 to 17.</p>")}
<h2 id="governance">Who owns children's data inside the company</h2>
<p>In most EdTech companies, children's data decisions are spread across product, growth, sales, content, tutoring operations and engineering, and nobody sees the whole picture. Give one senior person accountability for section 9 compliance and set up a simple governance routine:</p>
${table(
  ["Activity", "Owner", "Frequency"],
  [
    ["Section 9 review of new features", "Product lead with privacy lead", "Before every launch"],
    ["Third-party SDK and tracker scan of child apps", "Engineering", "Every release"],
    ["Parental consent flow testing", "QA and privacy", "Quarterly"],
    ["Sales script and lead form review", "Sales head with privacy", "Quarterly"],
    ["Tutor conduct and safety report review", "Tutor operations", "Monthly"],
    ["School contract review", "Legal", "At renewal"],
    ["Board-level report on children's data risks", "Privacy lead", "Twice a year"],
  ],
  "Governance routine for children's data"
)}
<p>Record decisions. If a feature is borderline under section 9(3), write down why you launched it, what limits you set and who approved it. That record is what you show the Board if a complaint arrives.${cite(1)}</p>
<h2 id="existing-users">Moving existing learners onto parental consent</h2>
<p>Platforms with millions of existing under-18 accounts cannot switch everyone over on one day. Section 5(2) requires a notice, as soon as reasonably practicable, to people whose consent was given before the Act's commencement.${cite(1)} For children, the practical route is to bring the parent in before May 2027:</p>
<ol>
  <li>Identify accounts that belong, or may belong, to under-18 learners, using the age data you hold and the class or exam selected.</li>
  <li>Message the account asking for a parent to be added, explaining why in plain words.</li>
  <li>Run the parent through the Rule 10 verification and the new notice.</li>
  <li>Limit accounts without a verified parent to the minimum needed to keep the learner's purchased course running, and switch off optional features and marketing.</li>
  <li>Set a date after which unverified under-18 accounts are suspended and their data deleted, and tell families in advance.</li>
</ol>
<blockquote><p><strong>Sample message:</strong> "From May 2027, Indian law requires a parent's verified consent for learners under 18. Please add a parent to [Child]'s account by [date] so lessons continue without interruption. It takes about two minutes. [Add parent]"</p></blockquote>
`;
