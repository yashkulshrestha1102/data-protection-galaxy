// data/insight-content/cookie-consent-dpdp-act-part3.ts
// Part 3: technical implementation, server-side tagging, ad platforms, lower-data analytics, transfers, retention.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns summary · 4 GDPR · 5 Dark patterns text).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const COOKIE_PART_3 = `
<h2 id="implementation">Technical implementation</h2>
<p>A compliant banner is only half the job. The other half is making sure trackers actually respect the choice. Most failures found in audits are technical: tags hard-coded in the page template, a marketing team adding a pixel directly, or a plugin that loads its own analytics.</p>
${steps([
  { title: "Inventory every tag", body: "Open the site in a private window with developer tools. Record every cookie, local-storage item and network request to a third-party domain on the home page, a product or article page, checkout and the logged-in area." },
  { title: "Assign each to a category", body: "Necessary, preferences, analytics, advertising or embed. If you cannot say what a tag does or who added it, remove it." },
  { title: "Route everything through one gate", body: "Load non-essential tags only through a tag manager or consent tool that checks the stored choice. Remove hard-coded scripts from templates." },
  { title: "Block by default", body: "Mark non-essential scripts so they do not execute until consent (for example by loading them with a non-executable type and switching it on consent, or through tag-manager triggers)." },
  { title: "Handle embeds", body: "Replace video, map and social embeds with a click-to-load placeholder, or use privacy-enhanced embed modes, so the provider's trackers load only when the visitor chooses." },
  { title: "Test reject and withdraw", body: "Reject all and confirm no third-party analytics or ad requests fire. Accept, then withdraw, and confirm tags stop and cookies are removed where possible." },
  { title: "Monitor continuously", body: "Re-scan monthly and after every release. New tags appear as campaigns launch." },
])}

<h3 id="testing">A testing checklist for every release</h3>
${checklist([
  "Fresh private window: banner appears; no analytics or ad requests before a choice",
  "\"Reject all\": still no analytics or ad requests on any page type",
  "\"Accept all\": expected tags fire",
  "Analytics only: ad tags stay off",
  "Withdraw from the footer link: tags stop on the next page",
  "Mobile browser and app: same results",
  "Language versions of the banner display correctly",
  "Consent record written with the correct version and choices",
])}

<h2 id="server-side">Server-side tagging is not a loophole</h2>
<p>Server-side tagging moves tag execution from the visitor's browser to your own server, which then sends events to analytics and ad platforms. It can improve performance and give you more control over what is shared. It does not change the legal analysis: if personal data is processed for analytics or advertising, consent is still needed.${cite(1)} In fact, server-side setups need extra care, because the visitor cannot see or block the onward sharing. Make the server respect the consent state for every event, strip identifiers you do not need, and record which events are shared with whom.</p>

<h2 id="ad-platforms">Ad and analytics platforms as recipients</h2>
<p>Analytics and advertising providers often process data partly on your instructions and partly for their own purposes — improving their products, building audiences, measuring across sites. For the part they decide, they are separate Data Fiduciaries.${cite(1)} Three consequences:</p>
<ul>
  <li><strong>Access requests:</strong> section 11(1)(b) entitles a person to the identities of other Data Fiduciaries and Data Processors their data was shared with. Your list of recipients should include these platforms.</li>
  <li><strong>Notices:</strong> name the main providers in the banner's settings layer and in your policy.</li>
  <li><strong>Contracts:</strong> accept the platforms' data processing or controller terms, check data-sharing settings, and switch off sharing options you do not need.</li>
</ul>
${callout("tip", "Turn off what you do not use", "<p>Analytics and ad tools ship with data-sharing, enhanced measurement and audience features switched on. Each one sends more data, to more parties. Review settings and keep only what serves a purpose you can explain.</p>")}

<h2 id="less-data">Analytics with less personal data</h2>
<p>If you want measurement without asking for consent, the only safe route is analytics that does not process personal data at all — and that is harder than vendors sometimes suggest. Options, from most to least privacy-protective:</p>
${table(
  ["Approach", "What it does", "Consent position"],
  [
    ["Server log counts", "Aggregate page views from server logs, with IP addresses discarded or truncated early", "Low risk if no identifiers are kept"],
    ["Cookieless aggregate analytics", "No persistent identifiers; counts and trends only", "Low risk if truly non-identifying — check the vendor's method"],
    ["First-party analytics with short-lived IDs", "Session-level IDs, no cross-site tracking", "Still personal data in most cases — consent recommended"],
    ["Standard third-party analytics", "Persistent IDs, cross-session tracking, vendor processing", "Consent needed"],
  ],
  "Analytics options and consent"
)}
<p>Whatever you choose, describe it accurately in your notice. Claiming "anonymous analytics" when identifiers are stored is a misleading notice.</p>

<h2 id="transfers">Where the data goes</h2>
<p>Most analytics and ad platforms process data outside India. The DPDP Act allows transfers unless the destination is restricted by notification under section 16, subject to Rule 15 and sector rules.${cite(1, 2)} For cookie data this rarely blocks anything, but you should know and disclose where data goes, and regulated businesses — banks, payment firms, insurers — should check their own regulators' data-location rules before sending identifiers to overseas platforms.</p>

<h2 id="retention">Cookie lifetimes and data retention</h2>
<p>Two different clocks apply. The <strong>cookie lifetime</strong> is how long the identifier stays on the device. The <strong>data retention</strong> period is how long the platform keeps the events it collected. Both should be no longer than the purpose needs, and both belong in your cookie table.${cite(1)}</p>
${table(
  ["Item", "Reasonable starting point"],
  [
    ["Session and cart cookies", "Session, or a few days for carts"],
    ["Consent choice cookie", "6–12 months, then ask again"],
    ["Analytics identifiers", "Up to 13–14 months, often less"],
    ["Analytics event data in the platform", "Shortest retention setting that supports your reporting"],
    ["Advertising identifiers", "As short as campaign measurement needs"],
  ],
  "Lifetime and retention guide"
)}
`;
