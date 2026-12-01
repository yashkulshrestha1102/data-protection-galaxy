// data/insight-content/cookie-consent-dpdp-act-part2.ts
// Part 2: banner design, wording, records, withdrawal, dark patterns, children, EU visitors, apps.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns summary · 4 GDPR · 5 Dark patterns text).
import { cite, callout, table, checklist } from "../guide-content/html";

export const COOKIE_PART_2 = `
<h2 id="design">Designing a compliant banner</h2>
<p>Section 6(1) requires consent that is free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the data necessary for the purpose.${cite(1)} Each word translates into a design requirement.</p>
${table(
  ["Legal word", "Design requirement"],
  [
    ["Free", "Rejecting must be as easy as accepting; the site works without non-essential trackers"],
    ["Specific", "Separate choices per category (analytics, advertising), not one bundle"],
    ["Informed", "A notice that says what is collected, why and who receives it, before the choice"],
    ["Unconditional", "No cookie walls for non-essential tracking; no \"accept to continue\" for unrelated purposes"],
    ["Unambiguous, clear affirmative action", "A click on a button or toggle — never scrolling, browsing or closing the banner"],
    ["Limited to necessary data", "Each category collects only what its purpose needs"],
  ],
  "From section 6(1) to banner design"
)}
<h3 id="spec">A banner specification your designers can use</h3>
${checklist([
  "Load no non-essential trackers before the visitor chooses",
  "First layer: a two- or three-sentence explanation and three buttons — \"Accept all\", \"Reject all\", \"Choose settings\"",
  "\"Accept all\" and \"Reject all\" with equal size, colour, contrast and position",
  "Settings layer: a toggle per category, all non-essential toggles off by default",
  "Each category lists purpose, main providers and duration",
  "Links to the full policy, the rights request page and how to complain to the Board",
  "Language selector, or automatic display in the site's language with English available",
  "Keyboard accessible, readable on small screens, not covering the whole page on mobile",
  "A persistent \"Cookie settings\" link in the footer so withdrawal is as easy as consent (section 6(4))",
  "Choices remembered for a set period; ask again only if purposes change",
])}

<h3 id="wording">Wording you can adapt</h3>
<p><strong>First layer:</strong></p>
<blockquote><p>We use cookies that are needed to run this site. With your permission, we would also like to use analytics cookies to understand how the site is used, and advertising cookies to show you relevant ads on other sites. You can accept all, reject all, or choose. You can change your mind at any time in Cookie settings. <a href="#">Learn more</a></p><p>[Accept all] [Reject all] [Choose settings]</p></blockquote>
<p><strong>Settings layer, one category:</strong></p>
<blockquote><p><strong>Analytics (off)</strong> — Helps us understand which pages are visited and how the site performs. Collects a random identifier, pages viewed, device type and approximate location. Provider: [analytics provider], which may process data outside India. Kept for 14 months.</p></blockquote>
<p>Plain words, no legal jargon, and the same detail for every category.</p>

<h2 id="records">Consent records</h2>
<p>Section 6(10) puts the burden of proving notice and consent on the Data Fiduciary.${cite(1)} For cookies, a good record does not need the visitor's name — a pseudonymous ID is enough.</p>
${table(
  ["Field", "Example"],
  [
    ["Consent ID", "Random ID stored in the consent cookie"],
    ["Timestamp", "2027-06-04 10:32:18 IST"],
    ["Banner and notice version", "Banner v4, cookie notice v4 (Hindi)"],
    ["Choices", "Necessary: yes; analytics: yes; advertising: no"],
    ["Channel", "Web, mobile browser"],
    ["Linked account", "Customer ID, if the visitor was logged in"],
    ["Changes", "Withdrawal of analytics on 2027-08-12"],
  ],
  "A cookie consent record"
)}
<p>Keep records for as long as you rely on the consent, plus a reasonable period to answer complaints. Processing logs must be kept for at least one year under Rules 6(1)(e) and 8(3).${cite(2)}</p>

<h2 id="withdrawal">Withdrawal that actually works</h2>
<p>Withdrawal must be as easy as consent (section 6(4)), and after withdrawal the Data Fiduciary must stop processing within a reasonable time and make its processors stop too (section 6(6)).${cite(1)} For cookies this means three things:</p>
<ol>
  <li>A footer link that reopens the settings panel in one click.</li>
  <li>When a category is switched off, its tags stop firing immediately, and existing cookies for that category are deleted where the browser allows.</li>
  <li>Vendors are told: send deletion or opt-out signals to analytics and ad platforms where they support it, and stop sending new data.</li>
</ol>

<h2 id="dark-patterns">The 13 dark patterns — and banners</h2>
<p>The Central Consumer Protection Authority notified the Guidelines for Prevention and Regulation of Dark Patterns, 2023 on 30 November 2023. They apply to all platforms systematically offering goods or services in India, and to advertisers and sellers, and list 13 specified dark patterns.${cite(3, 5)} Several map directly onto consent design.</p>
${table(
  ["Dark pattern", "Meaning", "In a cookie banner"],
  [
    ["Interface interference", "Design that highlights some information and obscures other relevant information", "A bright \"Accept\" button next to a faint grey \"Reject\" link"],
    ["Forced action", "Requiring people to share personal data or sign up for something unrelated to get what they wanted", "Blocking the site until the visitor accepts tracking"],
    ["Nagging", "Repeated, persistent requests the user has not permitted", "Showing the banner on every page after the visitor has refused"],
    ["Confirm shaming", "Using guilt, fear or ridicule to push a choice", "\"No thanks, I prefer a worse experience\""],
    ["Trick question", "Confusing or vague wording such as double negatives", "\"Uncheck to not disable tracking\""],
    ["False urgency", "Fake scarcity or pressure", "\"Accept now to keep your discount\" when the discount does not depend on cookies"],
    ["Disguised advertisement", "Ads dressed up as content", "Sponsored content inside the consent panel"],
    ["Bait and switch", "Promising one outcome and delivering another", "\"Reject\" that actually opens another accept screen"],
  ],
  "Dark patterns that affect consent design"
)}
<p>The other five — basket sneaking, subscription trap, drip pricing, SaaS billing and rogue malware — concern checkout and billing rather than consent, but appear in the same journeys and deserve the same review.</p>
${callout("warn", "Two regulators, one screen", "<p>A misleading consent banner can be a DPDP problem (invalid consent) and a consumer protection problem (a dark pattern) at the same time. Design to satisfy both.</p>")}

<h2 id="children">Children</h2>
<p>If your site or app is used by people under 18, section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at them, whatever the banner says, and section 9(1) requires verifiable parental consent before processing their data.${cite(1)} The Fourth Schedule permits confirming that a user is not a child.${cite(2)} The practical sequence: age-gate first, then show the cookie choice only to adults, and run child experiences with necessary cookies only.</p>

<h2 id="eu">If you also serve EU visitors</h2>
<p>For EU visitors, the ePrivacy rules require consent for storing or reading information on a device unless it is strictly necessary, and GDPR consent standards apply.${cite(4)} A banner built to the DPDP standard — opt-in by category, equal choices, easy withdrawal — usually meets both. Use geolocation only to change language or legal references, not to weaken the choice offered to Indian visitors.</p>
${table(
  ["Point", "DPDP Act (India)", "EU (GDPR + ePrivacy)"],
  [
    ["Specific cookie law", "None", "Yes — ePrivacy rules on device access"],
    ["Strictly necessary exemption", "Via section 7(a) reasoning", "Explicit in ePrivacy rules"],
    ["Consent standard", "Free, specific, informed, unconditional, unambiguous, clear affirmative action", "Freely given, specific, informed, unambiguous, clear affirmative action"],
    ["Withdrawal", "As easy as giving consent", "As easy as giving consent"],
    ["Proof", "Burden on the Data Fiduciary", "Controller must be able to demonstrate consent"],
    ["Separate design regulator", "Dark patterns guidelines (consumer law)", "Consumer law and data protection authorities"],
  ],
  "India vs EU on cookies"
)}

<h2 id="apps">Mobile apps and SDKs</h2>
<p>Apps raise the same issue through SDKs: analytics, crash reporting, attribution and ad SDKs can collect device IDs and usage data from the first launch. Platform permissions — camera, location, contacts, or an operating system's tracking prompt — are not the same as DPDP consent for your own purposes; they control what the app can access, not what you may do with it.</p>
${checklist([
  "List every SDK in each app build and what it collects",
  "Initialise non-essential SDKs only after the in-app consent choice",
  "Show a short consent screen on first launch with the same equal-choice design",
  "Add a privacy settings page in the app for later changes",
  "Disable advertising IDs for users identified as under 18",
  "Check SDK vendors' terms: who controls the data, where it goes, how long it is kept",
])}
`;
