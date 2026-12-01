// data/insight-content/marketing-consent-dpdp-act-part4.ts
// Part 4: wording templates, list cleaning and re-permission, vendors, retention, sector notes, worked example,
// penalties, 90-day plan, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 TRAI 2025 · 4 WhatsApp policy · 5 Dark patterns).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const MKT_PART_4 = `
<h2 id="wording">Wording you can adapt</h2>
<p><strong>Sign-up form, per channel:</strong></p>
<blockquote><p>Would you like offers and product news from [Brand]? Choose any: [ ] SMS &nbsp; [ ] WhatsApp &nbsp; [ ] Email. We'll use your name, contact details and purchase history to decide what to send. Stop at any time — reply STOP, click unsubscribe, or change this in your account. <a href="#">How we use your data</a></p></blockquote>
<p><strong>Keyword opt-in confirmation (SMS):</strong></p>
<blockquote><p>[Brand]: You're subscribed to offers by SMS. About 4 messages a month. Reply STOP to opt out. Privacy: [short link]</p></blockquote>
<p><strong>Opt-out confirmation:</strong></p>
<blockquote><p>[Brand]: You won't get any more offers by SMS. Order and delivery updates will continue. Change preferences: [short link]</p></blockquote>
<p><strong>Re-permission message to existing customers:</strong></p>
<blockquote><p>Hi [Name], we're updating how we send offers. If you'd like to keep hearing about sales and new arrivals from [Brand] on WhatsApp, tap "Yes, keep me posted". If you don't reply, we'll only send order updates. [Yes, keep me posted] [No thanks]</p></blockquote>
<p>Keep each message within the registered DLT template or the approved WhatsApp template, and keep the version number of each text in your consent records.</p>

<h2 id="existing-lists">Cleaning existing lists before May 2027</h2>
<p>Most businesses already hold large contact lists collected under older, looser practices. Section 5(2) requires a notice to people whose consent was given before the Act's commencement, as soon as reasonably practicable; processing can continue until they withdraw.${cite(1)} That does not cure lists where there was never any consent for marketing.</p>
${steps([
  { title: "Find out where each contact came from", body: "Tag contacts by source: checkout, sign-up form, event, partner, store billing, purchased list, unknown." },
  { title: "Separate consented from unconsented", body: "Keep contacts with a recorded, specific marketing opt-in. Move contacts collected only for transactions to transactional-only." },
  { title: "Send the section 5(2) notice", body: "For consented contacts, send a notice that meets section 5 and Rule 3, with an easy opt-out." },
  { title: "Run a re-permission campaign", body: "Ask transactional-only customers once to opt in through a clear, unbundled choice. Respect TRAI's 90-day rule for anyone who has opted out." },
  { title: "Delete what you cannot justify", body: "Purchased or unattributed lists without proof of consent should be deleted, not mailed." },
  { title: "Fix the sources", body: "Correct the forms, store processes and partner contracts that created unconsented contacts, so the list does not refill." },
])}
${table(
  ["Source", "Typical evidence", "Recommended action"],
  [
    ["Website sign-up with unticked box", "Form logs with timestamp", "Keep; send section 5(2) notice"],
    ["Checkout with pre-ticked box", "Form logs, but no affirmative action", "Transactional-only; re-permission"],
    ["Store billing phone numbers", "Usually none for marketing", "Transactional-only; ask for consent at next visit or by one re-permission message"],
    ["Event registrations", "Registration form", "Keep only if the form included a marketing choice"],
    ["Lead partners", "Partner's assurance", "Request evidence; suppress leads without it"],
    ["Bought lists", "None that names you", "Delete"],
  ],
  "Triage for existing contacts"
)}

<h2 id="vendors">Vendors in the marketing stack</h2>
<p>SMS gateways, WhatsApp business solution providers, email platforms, CRM and marketing automation tools, call centres and agencies all process customer data on your behalf. Section 8(2) requires a valid contract with each Data Processor, and section 8(1) keeps you responsible for what they do.${cite(1)} Rule 6 requires reasonable security safeguards, including appropriate provisions in processor contracts.${cite(2)}</p>
${checklist([
  "Data Processor contract with each vendor: instructions, security, confidentiality, breach notice, deletion on exit",
  "Vendors forbidden from using your contacts for their own marketing or to enrich their databases",
  "Agencies that run campaigns from their own accounts brought under the same terms",
  "Suppression lists shared and honoured by every vendor",
  "Access to exports restricted and logged; no contact lists on personal email or messaging",
  "Sub-processors listed and approved",
])}
<p>See the <a href="/insight/data-processing-agreement-dpdp">data processing agreement guide</a> for clause-by-clause drafting.</p>

<h2 id="retention">How long to keep marketing data</h2>
<p>Section 8(7) requires erasure when the purpose is no longer being served or consent is withdrawn, unless retention is required by law.${cite(1)} Rule 8 adds time limits for certain classes of large Data Fiduciaries — e-commerce, online gaming and social media intermediaries above the thresholds in the Third Schedule — with erasure after three years of inactivity and 48 hours' prior notice to the person.${cite(2)} For marketing:</p>
${table(
  ["Data", "Suggested approach"],
  [
    ["Marketing contact and preferences", "Keep while consent is active; review inactive contacts (no opens or clicks) after 12–24 months"],
    ["Consent and withdrawal records", "Keep for the life of the consent plus a period to answer complaints; at least one year for processing logs"],
    ["Suppression list", "Keep the minimum needed to honour the opt-out — usually a hashed contact"],
    ["Campaign engagement data", "Aggregate after a set period; delete individual-level history you no longer use"],
    ["Call recordings", "Short, defined period for quality and disputes"],
  ],
  "Retention for marketing data"
)}

<h2 id="sectors">Sector notes</h2>
<h3>Banks, NBFCs and insurers</h3>
<p>Financial firms market heavily through call centres and direct sales agents. Cross-selling insurance or credit cards to loan customers is a new purpose needing consent. Agents' personal phones and spreadsheets are a common leak — require the use of registered 140-series lines and controlled CRMs, and include agents in Data Processor contracts. Sector regulators' codes on direct selling and fair practices apply alongside the DPDP Act.</p>
<h3>Real estate</h3>
<p>Leads from property portals, site-visit registers and channel partners are often resold. Accept only leads with consent evidence that names your project or business, and stop calling as soon as a person says no.</p>
<h3>D2C and e-commerce</h3>
<p>Abandoned-cart flows, WhatsApp campaigns and custom audiences are the core tools. Classify abandoned-cart messages as marketing, keep delivery messages clean, and run the re-permission campaign before May 2027.</p>
<h3>EdTech and coaching</h3>
<p>Many leads are students under 18. Verifiable parental consent is needed before processing their data, and targeted advertising to them is banned. Address counselling calls to parents with their consent, not to students directly.</p>
<h3>Healthcare</h3>
<p>Using diagnoses, prescriptions or test results to target offers is particularly sensitive and likely to draw complaints. Keep health data out of marketing segmentation unless the person has specifically agreed to it.</p>

<h2 id="worked-example">Worked example: a D2C skincare brand</h2>
<p>A D2C brand with 6 lakh customer records reviewed its marketing before the DPDP duties begin.</p>
${table(
  ["Finding", "Risk", "Fix"],
  [
    ["Checkout had a pre-ticked \"Send me offers\" box covering SMS, WhatsApp and email", "High", "Replaced with three unticked channel boxes and a short notice"],
    ["Order confirmation template included a discount code", "High", "Split into a clean transactional template and a separate promotional one"],
    ["1.4 lakh numbers came from a giveaway run by an influencer agency, with no records", "High", "Suppressed; agency asked for evidence; none provided, so deleted"],
    ["WhatsApp STOP replies were handled manually, taking up to two weeks", "Medium", "Automated suppression synced to the BSP, CRM and SMS gateway"],
    ["Full customer list uploaded monthly to two ad platforms", "Medium", "Upload limited to contacts with marketing consent; notice updated to mention ad matching"],
    ["Former agency still had a copy of the customer list", "Medium", "Written deletion request and confirmation"],
  ],
  "Illustrative findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>
<p>After re-permission, 41% of the transactional-only customers opted in to at least one channel. Total marketing volume fell, but complaint rates and WhatsApp blocks dropped sharply, and click-through rates rose because messages went to people who had chosen them.</p>

<h2 id="penalties">What is at stake</h2>
${table(
  ["Exposure", "Source", "Maximum"],
  [
    ["Marketing without valid consent or notice", "DPDP Act Schedule — breach of other provisions", "₹50 crore"],
    ["Targeted advertising directed at children; processing without parental consent", "DPDP Act Schedule — section 9 obligations", "₹200 crore"],
    ["Customer data leaked through a vendor without reasonable safeguards", "DPDP Act Schedule — section 8(5)", "₹250 crore"],
    ["Repeat spam complaints", "TCCCPR, 2018 as amended", "Disconnection across operators for one year and blacklisting"],
    ["Unsolicited WhatsApp messages", "WhatsApp Business Messaging Policy", "Lower quality rating, messaging limits or account restriction"],
  ],
  "Consequences of getting marketing consent wrong"
)}
<p>The Board must consider the nature, gravity and duration of a breach, repetition and mitigation when setting a DPDP penalty (section 33(2)).${cite(1, 3, 4)}</p>

<h2 id="plan">A 90-day plan</h2>
${steps([
  { title: "Days 1–15: map the stack", body: "List every channel, tool, vendor, agency, lead source and template. Identify where contacts are captured and where consent is recorded." },
  { title: "Days 16–30: classify messages", body: "Label every template transactional, service or promotional. Remove offers from transactional and service templates." },
  { title: "Days 31–45: fix capture points", body: "Rebuild opt-ins with per-channel unticked choices, a Rule 3 notice and records. Train store and call-centre staff." },
  { title: "Days 46–60: build suppression", body: "One central suppression list wired to every tool and vendor; test STOP, unsubscribe and account settings on each channel." },
  { title: "Days 61–75: clean lists", body: "Triage contacts by source, send section 5(2) notices to consented contacts, run one re-permission campaign, delete what cannot be justified." },
  { title: "Days 76–90: contracts and monitoring", body: "Sign Data Processor contracts, audit lead partners, set up monthly checks of complaints, blocks, unsubscribes and consent rates." },
])}

<h2 id="checklist">Campaign checklist</h2>
${checklist([
  "Each message type classified as transactional, service or promotional",
  "Marketing consent captured per channel, with notice version, and recorded",
  "Opt-out in every promotional message, synced across tools the same day",
  "DLT registration, suffixes, templates and whitelisted links in place for SMS",
  "Promotional calls only from the 140 series; lists scrubbed against preferences and consent",
  "WhatsApp opt-in recorded; marketing and utility templates kept separate",
  "Custom audiences built only from consented contacts",
  "Lead partners provide consent evidence for every lead",
  "Vendors under contract as Data Processors",
  "Under-18 users excluded from targeted campaigns",
])}
${callout("key", "The principle behind all of it", "<p>Send marketing only to people who chose it, on the channels they chose, and stop the moment they ask. Everything else in this guide is a way to do that and prove it.</p>")}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Transactional messages can rely on section 7(a); marketing needs specific, recorded consent from May 2027.</li>
  <li>TRAI's TCCCPR, including the 2025 amendments, applies to SMS and calls in addition to the DPDP Act.</li>
  <li>WhatsApp needs a real opt-in under Meta's policy and the DPDP Act; keep marketing and utility templates apart.</li>
  <li>Custom audiences, referrals and lead partners all involve personal data and need the same discipline.</li>
  <li>Clean old lists now: notice, re-permission and deletion.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-6">Section 6 — consent</a>, <a href="/dpdpa-act/section-7">Section 7 — legitimate uses</a>, <a href="/dpdp-rules/rule-3">Rule 3 — notice</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a>, <a href="/insight/consent-management-platform-dpdp">consent management platforms</a> and <a href="/resources/case-studies/consent-management-ecommerce">our e-commerce consent case study</a>.</p>
`;
