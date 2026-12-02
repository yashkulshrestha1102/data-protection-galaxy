// data/insight-content/consent-management-platform-dpdp-part3.ts
// Part 3: build vs buy, pricing models, vendor types, RFP questions, pilot test script, contract terms, red flags.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns · 4 TRAI 2025).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const CMP_PART_3 = `
<h2 id="build-buy">Build or buy?</h2>
<p>Building can make sense for a business with one website, one app and a handful of purposes. The cost of building is rarely the banner; it is everything behind it — records, versioning, translations, integrations, monitoring and maintenance as laws and tools change.</p>
${table(
  ["Factor", "Build in-house", "Buy a platform"],
  [
    ["Upfront cost", "Engineering time", "Licence plus implementation"],
    ["Ongoing cost", "Maintenance, new integrations, legal changes", "Subscription; some changes included"],
    ["Fit to your channels", "Exact fit", "Depends on vendor coverage"],
    ["Speed", "Slower for many channels", "Faster for standard channels"],
    ["Records and proof", "Must be designed carefully", "Usually built in"],
    ["Integrations", "Built one by one", "Connectors for common tools"],
    ["Data location and control", "Full control", "Depends on vendor hosting"],
    ["Vendor risk", "None", "Lock-in, vendor breach, vendor exit"],
  ],
  "Build vs buy"
)}
${checklist([
  "Build if: few channels and purposes, a strong engineering team, strict data-location needs, and tools you already control",
  "Buy if: many channels, languages, brands or marketing tools; limited engineering capacity; need to go live quickly",
  "Hybrid: buy the CMP for capture and records, build your own propagation into in-house systems",
])}

<h2 id="pricing">Pricing models</h2>
<p>CMP pricing is not standardised. Understand which metric drives the bill before comparing quotes.</p>
${table(
  ["Pricing basis", "Works for", "Watch for"],
  [
    ["Monthly active users or unique visitors", "Consumer sites with stable traffic", "Festive spikes pushing you into a higher tier"],
    ["Page views or consent sessions", "Content sites", "Bills rising with traffic rather than consent volume"],
    ["Number of domains or apps", "Businesses with few properties", "Groups with many brands or microsites"],
    ["Consent records stored", "Low-traffic B2B", "Long retention multiplying cost"],
    ["Enterprise licence", "Large groups", "Implementation and integration fees billed separately"],
  ],
  "How CMPs are priced"
)}
<p>Add the hidden costs: implementation partners, connectors charged per integration, translation of notices, internal engineering time to wire systems, and the effort of migrating legacy consents.</p>

<h2 id="vendor-types">Types of vendors</h2>
${table(
  ["Vendor type", "Strengths", "Gaps to check"],
  [
    ["Global cookie-consent specialists", "Mature tracker scanning and blocking; large customer base", "Offline channels, Indian languages, parental consent, India hosting"],
    ["Privacy management suites", "CMP plus records, rights requests, assessments, vendor risk", "Cost, complexity, whether the CMP module is as strong as specialists'"],
    ["India-focused DPDP consent platforms", "Indian languages, assisted channels, local hosting, Consent Manager roadmap", "Maturity, scale, security assurance, integrations with global tools"],
    ["Customer data platforms with consent features", "Consent state close to marketing data", "Proof, notice versioning and coverage beyond marketing"],
  ],
  "Vendor categories"
)}

<h2 id="rfp">RFP questions</h2>
<p>Ask every vendor the same questions in writing, and ask them to demonstrate the answers in the pilot.</p>
<h3>Legal coverage</h3>
<ol>
  <li>How does your platform support each requirement in sections 5, 6 and 9 of the DPDP Act and Rules 3 and 10?</li>
  <li>How do you prove that a given notice version, in a given language, was shown to a given person before they consented?</li>
  <li>How do you support the section 5(2) notice to people who consented before the Act's commencement?</li>
  <li>How will you accept consents and withdrawals through registered Consent Managers?</li>
</ol>
<h3>Channels and identity</h3>
<ol start="5">
  <li>Which channels do you support out of the box — web, Android, iOS, call centre, store, field, SMS, WhatsApp, email, paper?</li>
  <li>How do you link anonymous and known records, and resolve conflicting choices?</li>
  <li>How do you handle several legal entities and brands?</li>
</ol>
<h3>Languages and design</h3>
<ol start="8">
  <li>Which Indian languages do you support today, and how are translations versioned?</li>
  <li>Can we control all wording and design, and do your templates give equal weight to accept and reject?</li>
</ol>
<h3>Propagation</h3>
<ol start="10">
  <li>How does a withdrawal reach our CRM, email, SMS, WhatsApp, ad platforms and processors, and how fast?</li>
  <li>How do we know a downstream system received and applied a withdrawal?</li>
  <li>What happens when a downstream system is unavailable?</li>
</ol>
<h3>Security and hosting</h3>
<ol start="13">
  <li>Where is our data hosted, and can it stay in India?</li>
  <li>Who are your sub-processors, and how will you tell us about changes?</li>
  <li>What security certifications or audit reports can you share?</li>
  <li>How quickly will you notify us of a breach affecting our data?</li>
</ol>
<h3>Commercials and exit</h3>
<ol start="17">
  <li>What drives the price, and what costs extra?</li>
  <li>In what format can we export all consent records and notice versions, and how quickly?</li>
  <li>What happens to our data when the contract ends?</li>
  <li>What support do you offer in Indian business hours?</li>
</ol>

<h2 id="pilot">A pilot test script</h2>
<p>Run the same scenarios with each shortlisted vendor, on a test site and test app, with your own purposes and notices.</p>
${steps([
  { title: "Fresh visitor, reject all", body: "No non-essential trackers fire; record shows denial with notice version." },
  { title: "Accept some purposes", body: "Only the chosen purposes are enabled downstream; record shows each choice." },
  { title: "Language switch", body: "Visitor reads the notice in Hindi or another chosen language; record shows the language version." },
  { title: "Log in and link", body: "Anonymous choices are linked to the customer record as your policy says." },
  { title: "Withdraw in the app", body: "Withdrawal reaches CRM, email, SMS and ad audience within the target time; each system confirms." },
  { title: "Assisted channel", body: "A call-centre agent records consent; the customer receives a confirmation with a change link." },
  { title: "Under-18 user", body: "Age gate routes to parental consent; child record links to parent record." },
  { title: "Export", body: "Export one person's full consent history and all notice versions in a usable format." },
  { title: "Failure", body: "Disconnect one downstream system; check alerts and retries, and that defaults are \"no consent\"." },
])}

<h2 id="contract">Contract terms for a CMP vendor</h2>
<p>A CMP vendor is normally your Data Processor. Section 8(2) requires a valid contract, and section 8(1) keeps you responsible for its processing.${cite(1)} Beyond standard processing terms — see the <a href="/insight/data-processing-agreement-dpdp">data processing agreement guide</a> — a CMP contract should include:</p>
${checklist([
  "Processing only on your instructions; no use of your consent data for the vendor's own analytics, benchmarking or product training without your agreement",
  `Rule 6 security measures and log retention of at least one year${cite(2)}`,
  "Breach notice within a short fixed period, with the details you need for Rule 7",
  "Hosting location and sub-processor approval",
  "Availability commitments for consent capture and APIs",
  "Full export of records and notice versions on request and at exit, in a documented format",
  "Deletion of your data after export at the end of the contract, with confirmation",
  "Cooperation with Board inquiries and your audits",
])}
${callout("warn", "Exit is where records get lost", `<p>Consent records are evidence you may need years later. If the export at exit loses notice versions or event history, you lose your proof under section 6(10). Test the export during the pilot, not when the contract ends.${cite(1)}</p>`)}

<h2 id="red-flags">Red flags in vendor selection</h2>
<ul>
  <li>"Fully DPDP compliant" claims with no mapping to sections and Rules.</li>
  <li>Records stored only as a current state, without event history and notice versions.</li>
  <li>No answer on offline or assisted channels in a business that relies on them.</li>
  <li>Default templates with highlighted accept buttons and hidden reject options.</li>
  <li>No India hosting option for a regulated business.</li>
  <li>Exports available only as summary reports, not full records.</li>
  <li>Breach notice terms measured in weeks.</li>
</ul>
`;
