// data/insight-content/cookie-consent-dpdp-act-part5.ts
// Part 5: lawful grounds in depth, specific tracking uses, leaks as breaches, penalties, vendor due diligence,
// roles, multi-domain consent, measuring consent, myths, cookie policy template.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns summary · 4 GDPR · 5 Dark patterns text).
import { cite, callout, table, checklist } from "../guide-content/html";

export const COOKIE_PART_5 = `
<h2 id="grounds">No "legitimate interests" in India — why that matters for cookies</h2>
<p>Much of the cookie advice found online is written for Europe, where the GDPR lets a business rely on its "legitimate interests" for some processing, subject to a balancing test.${cite(4)} The DPDP Act has no such ground. Processing is lawful only with consent under section 6, or for one of the "certain legitimate uses" listed in section 7.${cite(1)} The section 7 list is closed and specific:</p>
${table(
  ["Section 7 clause", "What it covers", "Relevance to cookies and trackers"],
  [
    ["7(a)", "The specified purpose for which the person voluntarily provided their data, where they have not said they do not consent", "The main route for strictly necessary cookies — login, cart, checkout, security of the session the visitor started"],
    ["7(b), 7(c)", "Subsidies, benefits, services, licences and functions of the State", "Government portals only, and only for those functions"],
    ["7(d), 7(e)", "Legal obligations to disclose information to the State, and compliance with a judgment or order", "Rarely relevant to trackers"],
    ["7(f), 7(g), 7(h)", "Medical emergencies, epidemics and threats to public health, disasters and breakdowns of public order", "Not relevant to ordinary website tracking"],
    ["7(i)", "Employment purposes and safeguarding the employer from loss or liability", "Internal systems used by staff — see the <a href=\"/insight/employee-data-dpdp-act\">employee data guide</a> — not public websites"],
  ],
  "The section 7 legitimate uses and trackers"
)}
<p>The practical consequence is simple: a business cannot argue that analytics, advertising, personalisation or A/B testing are justified by its own interests. If those activities process personal data, they need consent. The only way around consent is to design the activity so that it does not process personal data at all, or so that it is genuinely part of delivering what the visitor voluntarily asked for.</p>
${callout("warn", "Copying a European banner is not enough", "<p>Some European banners show \"legitimate interest\" toggles switched on by default for analytics or ad measurement. That design has no basis under the DPDP Act. Remove legitimate-interest toggles from the version of the banner shown to Indian visitors and move those purposes under consent.</p>")}

<h2 id="specific-uses">Common tracking uses, one by one</h2>
<p>Banners usually group trackers into four or five categories, but the legal analysis sometimes changes inside a category. These are the uses that cause the most debate in practice.</p>
${table(
  ["Use", "What usually happens", "Ground and practical position"],
  [
    ["A/B testing", "Visitors are assigned to variants with an identifier; behaviour is compared", "Business purpose, not the visitor's — consent where an identifier is used; server-side random assignment without stored IDs is lower risk"],
    ["Personalisation and recommendations", "Browsing history drives product or content suggestions", "Consent, unless the visitor explicitly asked for a personalised feature (for example a saved \"recently viewed\" list in their account)"],
    ["Session recording and heatmaps", "Mouse movements, clicks and sometimes typed text are recorded", "Consent; mask all input fields; never run on payment, health, KYC or account pages"],
    ["Live chat widgets", "The provider sets IDs to keep the conversation thread and may track visits", "Loading the chat when the visitor opens it can fit section 7(a); background visitor tracking by the provider needs consent"],
    ["Form analytics", "Tools record which fields people fill and abandon", "Consent; never capture field contents; some tools capture typed text before submission, which is collection the visitor did not intend"],
    ["Affiliate and partner tracking", "Click IDs pass through URLs and cookies to credit partners", "Commercial purpose — consent, and name affiliate networks as recipients"],
    ["Fraud and bot detection", "Device signals and behaviour scoring at login, signup or checkout", "Can fit section 7(a) as part of a secure transaction the person started; keep the data separate from marketing and document the reasoning"],
    ["Load balancing and CDN cookies", "Route requests to servers, protect against attacks", "Strictly necessary — no consent, but disclose"],
    ["Push notification tokens", "Browser or app token to send notifications", "The permission prompt is the consent for receiving notifications; any marketing use of the token follows the <a href=\"/insight/marketing-consent-dpdp-act\">marketing consent rules</a>"],
  ],
  "How common uses map to lawful grounds (practical view)"
)}
<p class="lg-source-note">This mapping applies sections 6 and 7 to common practice. No cookie-specific guidance has been issued under the DPDP Act; re-check if the Board or the Ministry publishes any.</p>

<h2 id="leaks">When trackers leak data: a breach question</h2>
<p>Tracking scripts sometimes collect more than intended. A pixel placed on a site-wide template may send page URLs that include a search term, a medical condition, an order number or an email address. A session recording tool may capture typed text in a form. An outdated tag may forward form fields to an ad platform.</p>
<p>The DPDP Act defines a personal data breach as any unauthorised processing of personal data, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access, that compromises the confidentiality, integrity or availability of personal data (section 2(u)).${cite(1)} Sending personal data to an ad platform without a valid ground, or sending data the notice never mentioned, can fall within that definition. If it does, section 8(6) requires intimation to the Board and to each affected Data Principal, and Rule 7 sets the content and timing — intimation without delay, and a detailed report to the Board within 72 hours of becoming aware, or a longer period the Board allows.${cite(1, 2)}</p>
${checklist([
  "Review the URLs and event names your tags send — strip email addresses, phone numbers, search terms and IDs from query strings",
  "Turn off automatic form-field capture in analytics, ad and session recording tools",
  "Keep advertising tags off health, financial, children's and account pages",
  "When a leak is found: stop the tag, ask the vendor to delete the data, record what happened, and assess whether it is a reportable breach",
  "Add tag leakage to your <a href=\"/insight/data-breach-response-dpdp\">breach response plan</a> as a scenario",
])}
${callout("info", "Reasonable security safeguards", `<p>Section 8(5) requires reasonable security safeguards to prevent personal data breaches, and Rule 6 lists minimum measures including access control, logging and contractual safeguards with processors.${cite(1, 2)} Tag governance — knowing what runs on your pages and what it sends — is one of those safeguards for any business with a website.</p>`)}

<h2 id="penalties">What is at stake</h2>
<p>The Schedule to the DPDP Act sets maximum penalties by type of breach. Those most relevant to cookies and trackers are:${cite(1)}</p>
${table(
  ["Breach", "Maximum penalty"],
  [
    ["Failure to take reasonable security safeguards to prevent a personal data breach (section 8(5))", "₹250 crore"],
    ["Failure to give the Board or affected persons intimation of a breach (section 8(6))", "₹200 crore"],
    ["Breach of the additional obligations for children (section 9)", "₹200 crore"],
    ["Breach of any other provision of the Act or Rules — including invalid consent and deficient notices", "₹50 crore"],
  ],
  "DPDP Act penalties relevant to tracking"
)}
<p>Penalties are imposed by the Data Protection Board after an inquiry, and section 33(2) requires the Board to consider the nature, gravity and duration of the breach, the type of data, whether it was repetitive, any gain or loss, mitigation steps, and proportionality.${cite(1)} Separately, dark patterns in consent flows can attract action by the Central Consumer Protection Authority under the Consumer Protection Act, 2019.${cite(3)}</p>

<h2 id="vendors">Vendor due diligence for analytics and ad tech</h2>
<p>Every third-party script on your site is a vendor relationship, whether or not anyone signed a contract. Before a new tag goes live, ask these questions and keep the answers on file:</p>
${checklist([
  "What personal data does the tag collect by default, and what can be switched off?",
  "Does the vendor act only on our instructions, or also use the data for its own purposes (making it a separate Data Fiduciary for that part)?",
  "Where is the data processed and stored, and which sub-processors are involved?",
  "What is the default and minimum retention period, and can we set it?",
  "Can the tag be blocked until consent, and does it support a consent signal or mode?",
  "Does it set cookies or identifiers on our domain, the vendor's domain, or both?",
  "How do we send deletion or opt-out requests, and how quickly are they actioned?",
  "Does the vendor notify us of breaches, and how fast?",
  "Does it offer settings for users identified as under 18?",
  "Are the vendor's terms ones we can accept, and who in our business accepted them?",
])}
<p>For vendors that process data only on your behalf, put a written contract in place as section 8(2) requires — see the <a href="/insight/data-processing-agreement-dpdp">data processing agreement guide</a>.${cite(1)}</p>

<h2 id="raci">Who does what</h2>
${table(
  ["Task", "Marketing", "Engineering", "Legal / privacy", "Leadership"],
  [
    ["Request a new tag", "Owns", "Reviews feasibility", "Approves category and ground", "—"],
    ["Implement behind consent", "—", "Owns", "Checks", "—"],
    ["Banner text and translations", "Contributes", "Implements", "Owns", "—"],
    ["Monthly scan", "—", "Runs", "Reviews results", "—"],
    ["Vendor terms and settings", "Contributes", "Configures", "Owns", "Signs off major vendors"],
    ["Consent rate and impact reporting", "Owns", "Provides data", "Reviews for dark patterns", "Reviews quarterly"],
    ["Leak or breach response", "Contributes", "Stops the tag", "Owns assessment and intimation", "Informed; decides on notification"],
  ],
  "A responsibilities matrix for tracking"
)}

<h2 id="multi-domain">Multiple domains, subdomains and logged-in users</h2>
<p>Consent recorded on one domain does not automatically apply to another. A business with a main site, a shop on a subdomain, a help centre on a third-party domain and a separate app must decide how choices travel.</p>
<ul>
  <li><strong>Same organisation, several domains:</strong> either show the banner on each domain, or share the choice across domains through your consent tool. If you share it, say so in the banner ("your choice applies to [list of sites]").</li>
  <li><strong>Subdomains:</strong> a consent cookie set on the parent domain can be read by subdomains. Make sure every subdomain loads the same consent gate — a forgotten subdomain is a common gap.</li>
  <li><strong>Logged-in users:</strong> storing the choice against the account lets it follow the person across devices. Tell them you do this, and apply the most recent choice when two devices disagree.</li>
  <li><strong>Third-party hosted pages:</strong> help desks, job boards, event registration and payment pages run by vendors set their own trackers. Check their settings and include them in your scan.</li>
</ul>

<h2 id="measuring">Measuring consent without dark patterns</h2>
<p>Once a compliant banner goes live, accept rates fall and marketing teams push for changes. Keep the discussion on design choices that are allowed:</p>
${table(
  ["Allowed", "Not allowed"],
  [
    ["Clearer, shorter explanations of what analytics is used for", "A brighter or bigger \"Accept\" button than \"Reject\""],
    ["Better placement that does not block content", "Hiding \"Reject\" in a second layer"],
    ["Translations in the visitor's language", "Re-asking on every visit after a refusal"],
    ["Explaining a concrete benefit truthfully", "Guilt-laden wording for the refusal option"],
    ["Testing wording variants that all offer equal choice", "Testing variants designed to make refusal harder"],
  ],
  "Optimising consent rates — what stays within the rules"
)}
<p>Report consent rates by category and by device, track them over time, and review any proposed banner change against the dark patterns table before release.${cite(3, 5)} If reported traffic drops, model trends from aggregate data rather than finding ways to track people who refused.</p>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"India has no cookie law, so we need nothing.\"", "Trackers that process personal data fall under the DPDP Act's consent and notice rules from May 2027."],
    ["\"An 'OK, got it' banner is enough.\"", "A notice without a choice is not consent. Non-essential trackers need an opt-in."],
    ["\"Analytics is anonymous.\"", "Most analytics tools set persistent identifiers and collect IP addresses — personal data in most setups."],
    ["\"Server-side tagging removes the need for consent.\"", "It changes where processing happens, not whether it happens."],
    ["\"Our CMP vendor is responsible for compliance.\"", "The Data Fiduciary remains responsible under section 8(1), whatever tool it uses."],
    ["\"We can use legitimate interest like in Europe.\"", "The DPDP Act has no legitimate-interest ground."],
    ["\"A cookie wall is fine if we are a publisher.\"", "Consent must be unconditional, and forced action is a listed dark pattern."],
    ["\"Children are not our audience, so we can ignore section 9.\"", "If children use the service in practice, section 9 duties can still arise — age-gating protects you."],
  ],
  "Cookie myths"
)}

<h2 id="policy-template">A cookie policy outline</h2>
<p>A cookie policy — or a cookies section in your privacy notice — should answer the same questions as the banner, in more detail. A structure that works:</p>
<ol>
  <li><strong>Who we are:</strong> the legal name of the Data Fiduciary, and contact details of the person who answers privacy questions (Rule 9).${cite(2)}</li>
  <li><strong>What cookies and similar technologies are:</strong> two or three plain sentences covering cookies, pixels, local storage and SDKs.</li>
  <li><strong>Categories we use:</strong> necessary, preferences, analytics, advertising, embeds — what each does and whether it needs your consent.</li>
  <li><strong>The cookie table:</strong> name or provider, category, purpose, duration, first or third party (see the sample above).</li>
  <li><strong>Who receives data:</strong> the main analytics, advertising and embed providers, and whether they process data outside India.</li>
  <li><strong>How long data is kept:</strong> cookie lifetimes and platform retention settings.</li>
  <li><strong>Your choices:</strong> how to accept, reject, change or withdraw consent, with a link that reopens the settings panel.</li>
  <li><strong>Your rights:</strong> access, correction and erasure, grievance redressal and nomination under sections 11 to 14, and how to make a request.${cite(1)}</li>
  <li><strong>Complaints:</strong> how to raise a grievance with you first, and how to complain to the Data Protection Board.</li>
  <li><strong>Children:</strong> how you handle visitors under 18.</li>
  <li><strong>Changes:</strong> the version number and date, and how you tell people about material changes.</li>
</ol>
<p>Write it once in English and translate it into the languages your audience uses. Keep the version number in sync with the banner so your consent records point to the text people actually saw.</p>

<h2 id="consent-managers">Cookie tools and registered Consent Managers</h2>
<p>Two different things share the word "consent". A <strong>consent management platform</strong> is software a business buys to run its own banner, store choices and block tags. A <strong>Consent Manager</strong> under section 2(g) of the DPDP Act is a person registered with the Data Protection Board who acts as a single point of contact so that individuals can give, manage, review and withdraw consent through an accessible, transparent and interoperable platform.${cite(1)} Rule 4 and the First Schedule set the registration conditions and obligations for Consent Managers.${cite(2)}</p>
<p>For website cookies, the business's own tool remains the normal route. A registered Consent Manager becomes relevant if your users choose to manage consents through one, in which case you need to accept and act on consent instructions from it. Compare the two in our guides to <a href="/insight/consent-managers-india">Consent Managers</a> and <a href="/insight/consent-management-platform-dpdp">choosing a CMP</a>.</p>

<h2 id="browser-changes">Browser and platform changes</h2>
<p>Browsers increasingly restrict third-party cookies, partition storage by site, shorten the lifetime of cookies set by scripts and strip known tracking parameters from links. Mobile operating systems ask users before apps can access advertising identifiers. These changes reduce what trackers can do, but they do not replace legal compliance: a business remains responsible for the personal data it collects through whatever technique still works — first-party cookies, server-side events, hashed emails or device signals. As tracking moves to first-party and server-side methods, the consent gate has to move with it.</p>
${callout("tip", "Plan for less tracking anyway", "<p>Whatever the legal position, measurement built on aggregate reporting, first-party relationships and modelled conversions is more stable than measurement that depends on following individuals across sites. Building that way also makes DPDP compliance easier.</p>")}

<h2 id="annual-review">Annual review questions</h2>
<p>Once a year, or when the business changes significantly, the owner of the tag inventory should be able to answer yes to each of these:</p>
${checklist([
  "Every tracker on our sites and apps is listed, with an owner, category, purpose, provider and duration",
  "No non-essential tracker loads before a choice, on any page type or app build",
  "The banner offers equal accept and reject options and passes the dark patterns review",
  "Notices are available in the languages our audience uses",
  "Consent records exist for every choice, linked to the notice version shown",
  "Withdrawal works in one click from every page and in every app",
  "Vendor settings minimise data and retention, and vendor terms are on file",
  "Advertising trackers are absent from children's, health, financial and account pages",
  "Tag leakage is covered by our breach response plan",
  "Our cookie policy matches what the latest scan found",
])}
`;
