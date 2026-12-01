// data/insight-content/cookie-consent-dpdp-act-part4.ts
// Part 4: sector notes, worked audit, sample cookie table, quick audit, 60-day plan, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns summary · 4 GDPR · 5 Dark patterns text).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const COOKIE_PART_4 = `
<h2 id="sectors">Sector notes</h2>
<h3>E-commerce</h3>
<p>Retargeting pixels, conversion APIs and marketplace widgets are standard. Keep checkout and account pages free of non-essential trackers, because they carry the richest data — names, addresses, order contents. Conversion tracking that sends order values and hashed emails to ad platforms is advertising processing and needs consent.</p>
<h3>News and media</h3>
<p>Publishers depend on advertising and are tempted to use cookie walls. Under section 6(1), consent must be unconditional, and the dark patterns guidelines list forced action as prohibited.${cite(1, 3)} Safer models include contextual advertising that does not need tracking for those who reject, or a genuine subscription option offered transparently rather than as a pressure tactic.</p>
<h3>Banks, NBFCs and fintech</h3>
<p>Logged-in banking pages should carry only necessary and security trackers. Session recording on pages showing account balances, card details or KYC documents is high risk even with consent; mask fields or avoid it. Check regulators' rules before sending identifiers to overseas platforms.</p>
<h3>Health</h3>
<p>Pixels on appointment, symptom-checker or pharmacy pages can reveal health conditions to ad platforms through page URLs and event names. Remove advertising trackers from these pages entirely, and review analytics event names for health information.</p>
<h3>EdTech and children's services</h3>
<p>Section 9(3) bans tracking and targeted ads directed at children.${cite(1)} Age-gate before any non-essential tracker, keep advertising off child experiences, and limit analytics to what is needed to run the service. See the <a href="/insight/edtech-childrens-data-dpdp">EdTech playbook</a>.</p>
<h3>B2B and SaaS</h3>
<p>Marketing sites still need banners for analytics and ad tags. Inside the product, usage analytics is processing for the vendor's own purpose — see <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a> — and needs either consent or a careful argument that it is essential to providing the service.</p>

<h2 id="worked-audit">Worked audit: a mid-sized online retailer</h2>
<p>An online fashion retailer with 3 lakh monthly visitors asked for a cookie audit before the DPDP duties begin. The scan of five page types found 41 third-party domains.</p>
${table(
  ["Finding", "Risk", "Fix"],
  [
    ["Analytics and two ad pixels loaded before the banner appeared", "High", "Moved all tags into the tag manager behind consent triggers"],
    ["Banner had \"Accept\" button and a small \"Manage\" text link — no \"Reject all\"", "High", "Added equal-weight \"Reject all\"; settings toggles off by default"],
    ["Session recording ran on checkout, capturing typed addresses", "High", "Removed from checkout and account pages; masking enabled elsewhere"],
    ["Three pixels nobody could explain, added by a former agency", "Medium", "Removed"],
    ["Video embeds set third-party cookies on product pages", "Medium", "Click-to-load placeholders"],
    ["Banner reappeared on every page after rejection", "Medium", "Choice stored for 12 months; re-prompt only on purpose changes"],
    ["No record of consent versions", "Medium", "Consent tool configured to log version, choices and timestamp"],
    ["Cookie policy listed 9 cookies; site set 63", "Medium", "Policy regenerated from the scan; monthly re-scan scheduled"],
  ],
  "Illustrative audit findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>
<p>After the fix, about 55% of visitors accepted analytics and 38% accepted advertising. Reported traffic fell, but the data that remained came with valid consent, and the retailer modelled the rest from aggregate trends.</p>

<h2 id="cookie-table">A sample cookie table</h2>
${table(
  ["Name or provider", "Category", "Purpose", "Duration", "Third party?"],
  [
    ["session_id", "Necessary", "Keeps you logged in", "Session", "No"],
    ["cart", "Necessary", "Remembers items in your cart", "7 days", "No"],
    ["consent_choice", "Necessary", "Remembers your cookie choice", "12 months", "No"],
    ["lang", "Preferences", "Remembers your language", "12 months", "No"],
    ["[Analytics provider]", "Analytics", "Measures visits and site performance", "14 months", "Yes"],
    ["[Ad platform pixel]", "Advertising", "Measures ad results and shows you relevant ads elsewhere", "90 days", "Yes"],
    ["[Video provider]", "Embed", "Plays videos you choose to watch", "Set by provider", "Yes"],
  ],
  "Example cookie table for a policy page"
)}
<p>Generate the table from your scan rather than writing it by hand, and update it whenever tags change.</p>

<h2 id="quick-audit">A 30-minute cookie audit</h2>
<ol>
  <li>Open your site in a private window and list every cookie and network request before you click anything.</li>
  <li>Click "Reject all" and repeat — nothing non-essential should load.</li>
  <li>Check the banner against the specification and dark-pattern tables above.</li>
  <li>Confirm that choices are logged and that the footer link reopens the settings.</li>
  <li>Compare the tags you found with your cookie policy.</li>
</ol>

<h2 id="plan">A 60-day plan</h2>
${steps([
  { title: "Days 1–10: scan and inventory", body: "Scan all page types and app builds; list every tracker, owner and purpose; remove unexplained tags." },
  { title: "Days 11–20: decide categories and grounds", body: "Classify each tracker; agree which are necessary; document the reasoning for any section 7(a) reliance." },
  { title: "Days 21–35: build the banner", body: "Choose or configure a consent tool; write first and second layer text; translate; design equal-weight choices." },
  { title: "Days 36–45: implement blocking", body: "Move tags behind consent; click-to-load embeds; server-side rules respect consent; SDKs initialise after the app consent screen." },
  { title: "Days 46–55: test and record", body: "Run the release checklist on every page type and app; confirm consent logs." },
  { title: "Days 56–60: publish and monitor", body: "Publish the cookie table and policy; schedule monthly scans; brief marketing on the rule that new tags go through the gate." },
])}

<h2 id="governance">Who owns cookies?</h2>
<p>Cookies sit between marketing, engineering and legal, which is why they drift. Give one person ownership of the tag inventory and consent tool, require marketing to request new tags through that person, and include the scan in release checklists. The privacy contact under Rule 9 should be able to answer a visitor's question about any cookie on the site.${cite(2)}</p>
${callout("key", "The one rule that prevents most problems", "<p>No tag goes live except through the consent gate. Everything else — banners, policies, records — depends on that.</p>")}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>India has no cookie law, but trackers that process personal data fall under the DPDP Act's consent and notice rules.</li>
  <li>Necessary cookies can usually run without consent; analytics and advertising need it.</li>
  <li>Design with equal choices, specific categories, easy withdrawal and records — and check every screen against the 13 dark patterns.</li>
  <li>Technical blocking matters more than banner text: test reject-all on every release.</li>
  <li>Children's experiences must not carry tracking or targeted ads.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-6">Section 6 — consent</a>, <a href="/dpdp-rules/rule-3">Rule 3 — notice</a>, <a href="/insight/consent-management-platform-dpdp">choosing a consent management platform</a>, <a href="/insight/marketing-consent-dpdp-act">marketing consent</a> and our <a href="/consent-notice">consent notice builder</a>.</p>
`;
