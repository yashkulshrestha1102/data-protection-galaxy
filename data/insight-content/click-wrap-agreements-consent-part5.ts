// data/insight-content/click-wrap-agreements-consent-part5.ts
// Part 5: dark patterns mapped to consent screens, intermediary rules on user agreements, GDPR comparison,
// worked examples, myths, an audit checklist.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 Planet49 · 4 Dark patterns · 5 GDPR · 6 Oravel v Bhalla · 7 Clickwrap cases · 8 E-Commerce Rules · 9 Consumer Protection Act · 10 IT Act · 11 BSA section 63 · 12 Consent Manager portal · 13 IT Rules amendment).
import { cite, table, checklist } from "../guide-content/html";

export const CW_PART_5 = `
<h2 id="dark-patterns-map">Dark patterns mapped to consent screens</h2>
<p>The Central Consumer Protection Authority's 2023 guidelines list specified dark patterns. Several describe exactly how weak consent screens work.${cite(4)}</p>
${table(
  ["Dark pattern", "How it appears in consent and sign-up flows"],
  [
    ["Forced action", "Requiring sign-up, app download or sharing of contacts to complete an unrelated purchase"],
    ["Confirm shaming", "Decline buttons such as \"No, I don't care about my health\""],
    ["Interface interference", "A bright \"Accept all\" beside a faint or hidden \"Manage\" or \"Reject\""],
    ["Nagging", "Repeated prompts to opt in after the user has declined"],
    ["Trick question", "Confusing wording or double negatives in consent options"],
    ["Subscription trap", "Easy sign-up but a hidden or multi-step cancellation"],
    ["Basket sneaking", "Pre-selected add-ons or donations at checkout"],
    ["False urgency", "Countdown timers pressuring a quick acceptance"],
  ],
  "Dark patterns in consent flows"
)}
<p class="lg-source-note">Dark patterns as listed in the 2023 guidelines.${cite(4)}</p>
<p>A flow that uses these patterns breaches consumer law and is unlikely to produce consent that is free, unambiguous and given by a clear affirmative action under the DPDP Act.${cite(1)} See <a href="/insight/marketing-consent-dpdp-act">marketing consent</a> and <a href="/insight/cookie-consent-dpdp-act">cookie consent</a>.</p>

<h2 id="intermediaries">Platforms and the IT Rules</h2>
<p>Intermediaries — social media services, marketplaces, app platforms and other services that host user content — must publish their rules, privacy policy and user agreement under the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and inform users of them. The October 2022 amendments strengthened these duties, including making intermediaries take reasonable efforts to cause users to comply and requiring the rules to be available in English or Eighth Schedule languages.${cite(13)} For platforms, the user agreement is therefore both a click-wrap contract and a regulatory document, and the DPDP consent layer sits alongside it.</p>

<h2 id="gdpr-comparison">How the GDPR treats the same click</h2>
${table(
  ["Question", "GDPR", "DPDP Act"],
  [
    ["Can terms acceptance be consent to processing?", "Consent must be distinguishable from other matters and not bundled with terms (Article 7)", "Consent must be specific and unconditional; bundling fails"],
    ["Can processing rely on the contract instead?", "Yes — Article 6(1)(b) for processing necessary for the contract", "No contract ground; section 7(a) covers data voluntarily provided for a specified purpose"],
    ["Pre-ticked boxes", "Invalid (Planet49)", "Invalid — no clear affirmative action"],
    ["Withdrawal", "As easy as giving consent", "Comparable ease (section 6(4))"],
    ["Proof", "Controller must demonstrate consent", "Data Fiduciary must prove notice and consent (section 6(10))"],
  ],
  "GDPR and DPDP Act on click-wrap"
)}
<p class="lg-source-note">GDPR Articles 6 and 7, the Planet49 judgment and the DPDP Act.${cite(1, 3, 5)}</p>

<h2 id="cw-examples">Worked examples</h2>
<h3>A fintech app's sign-up</h3>
<p>Before: one screen with \"I agree to the Terms, Privacy Policy and to receive offers from VaultPay and its partners\", pre-ticked, plus a contacts permission request at launch. After: terms accepted with a clearly labelled button; KYC and account data handled under section 7(a) and legal requirements; marketing and partner sharing each behind an unticked box; contacts requested only if the user chooses to invite friends; withdrawal in settings. The consent log records notice and terms versions separately.${cite(1)}</p>
<h3>An online course platform used by school students</h3>
<p>Before: \"I confirm I am 18 or older\" checkbox. After: an age question routes under-18 users to a parent verification step under Rule 10; no behavioural tracking or targeted advertising is applied to child accounts, consistent with section 9(3); parents can review and withdraw consent from a dashboard.${cite(1, 2)}</p>
<h3>A B2B HR software subscription</h3>
<p>Before: click-wrap terms with no data processing clauses. After: the click-wrap incorporates a data processing addendum by hyperlink, naming the customer as Data Fiduciary and the provider as Data Processor, with security, breach notice, sub-processor and deletion terms. The incorporation is made express, in line with the approach in <em>Oravel Stays v Nikhil Bhalla</em>.${cite(1, 6)}</p>

<h2 id="cw-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Accepting the terms means consenting to everything in the privacy policy.\"", "DPDP consent must be specific and unconditional; bundling fails."],
    ["\"Every data use needs consent.\"", "Data voluntarily provided for a specified purpose can rely on section 7(a) for that purpose."],
    ["\"Pre-ticked boxes are fine if users can untick them.\"", "They are not a clear affirmative action, and the E-Commerce Rules ban them for purchase consent."],
    ["\"An age checkbox protects us.\"", "Contracts with minors are void, and the DPDP Act needs verifiable parental consent."],
    ["\"Updating the privacy policy is enough for a new purpose.\"", "A new purpose needs a new notice and fresh consent or another valid ground."],
    ["\"Screenshots prove consent.\"", "Per-user, versioned records are the evidence — the burden is on the Data Fiduciary."],
  ],
  "Click-wrap myths"
)}

<h2 id="cw-audit">An audit checklist for existing flows</h2>
${checklist([
  "List every place where users accept terms or give consent — web, app, checkout, branch tablets, call centres, WhatsApp",
  "Check each for bundled consents, pre-ticked boxes and dark patterns",
  "Confirm each optional purpose has its own control and a matching withdrawal route",
  "Check that the notice is shown before or with the consent request and meets Rule 3",
  "Verify age checks and parental consent where children may use the service",
  "Review terms for clauses consumer commissions could declare unfair",
  "Make sure acceptance and consent logs are versioned, per user and tamper-evident",
  "Plan notices for consents collected before the Act under section 5(2)",
  "Test that the service works when every optional consent is declined",
])}
`;
