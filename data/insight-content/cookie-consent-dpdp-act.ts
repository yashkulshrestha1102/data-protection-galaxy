// data/insight-content/cookie-consent-dpdp-act.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Dark patterns guidelines · 4 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.darkPatterns, SRC.gdpr];

const faqs = [
  {
    q: "Does the DPDP Act have cookie rules?",
    a: "There is no cookie-specific provision in the DPDP Act or the DPDP Rules, 2025, and India has no equivalent of the EU ePrivacy Directive. But cookies and similar trackers that collect personal data — such as device IDs, IP addresses linked to a user, or advertising IDs — are processing of digital personal data, so the Act's consent and notice rules apply.",
  },
  {
    q: "Do Indian websites need a cookie banner?",
    a: "If the site uses analytics, advertising or other non-essential trackers that process personal data, consent is needed, and a banner or preference centre is the practical way to get it. Sites that use only cookies needed to deliver the service the visitor asked for have a much stronger case for not asking.",
  },
  {
    q: "Is \"by continuing to browse you accept cookies\" valid consent?",
    a: "No. Section 6(1) requires a clear affirmative action. Silence, continued browsing or pre-ticked boxes do not meet that standard.",
  },
  {
    q: "Can a site block access until cookies are accepted?",
    a: "For non-essential cookies, a cookie wall is risky: consent must be free and unconditional, and the dark patterns guidelines list forced action as a prohibited practice. Essential cookies needed to run the site do not depend on consent.",
  },
];

const body = `
<p class="lg-lead">India has no cookie law. But Indian websites and apps that run analytics, advertising pixels or session-recording tools are processing personal data — and the DPDP Act's consent standard is one of the strictest anywhere. This guide explains when you need a cookie banner, how to design one that meets section 6, and what the 2023 dark patterns guidelines add.</p>

<h2 id="why">Why cookies fall under the DPDP Act</h2>
<p>The DPDP Act applies to any digital personal data — data about an individual who is identifiable by or in relation to that data.${cite(1)} Cookie IDs, advertising IDs, device fingerprints and IP addresses tied to a user's account or behaviour can identify a person, especially when combined. Setting and reading them is "processing" under section 2(x).</p>
<p>There is no separate cookie provision and no ePrivacy-style rule as in the EU. The test is simply the DPDP Act's: is there consent, or does a section 7 legitimate use apply?</p>

<h2 id="categories">Which cookies need consent</h2>
${table(
  ["Category", "Examples", "Consent needed?"],
  [
    ["Strictly necessary", "Login session, shopping cart, load balancing, security tokens, remembering the cookie choice itself", "Generally no — they deliver the service the visitor asked for; disclose them in the notice"],
    ["Preferences", "Language, region, display settings", "Usually low risk; disclose, and ask if they track across sessions for other purposes"],
    ["Analytics", "Google Analytics, product analytics, heatmaps, session recording", "Yes, where they process personal data"],
    ["Advertising and retargeting", "Meta Pixel, Google Ads, programmatic ad tags", "Yes — and data is often shared with third parties"],
    ["Third-party embeds", "Video players, chat widgets, social plugins that set their own trackers", "Yes, for their tracking functions"],
  ],
  "Cookie categories and the DPDP Act (practical view)"
)}
<p class="lg-source-note">No regulator guidance on cookies has been issued under the DPDP Act yet. The classification above applies the section 6 and section 7 tests to common practice.</p>

<h2 id="banner">Designing a compliant banner</h2>
<p>Section 6(1) requires consent that is free, specific, informed, unconditional and unambiguous, by a clear affirmative action, and limited to the data necessary for the purpose.${cite(1)} Rule 3 requires a notice that is understandable on its own, itemises the data and purposes, and links to withdrawal, rights and complaints.${cite(2)}</p>
${checklist([
  "Load no non-essential trackers before the visitor chooses",
  "Offer \"Accept all\" and \"Reject all\" with equal size, colour and position",
  "Let visitors choose by category (analytics, advertising) — consent must be specific",
  "Show a short notice listing what is collected, for which purpose, and the main third parties",
  "Link to the full privacy notice, the rights request page and the way to complain",
  "Offer the notice in English and the main languages of your audience (section 5(3))",
  "Keep a \"Cookie settings\" link in the footer so withdrawal is as easy as consent (section 6(4))",
  "Record each choice with the banner version and time — the burden of proof is yours (section 6(10))",
  "When consent is withdrawn, stop the tags and tell vendors to stop processing (section 6(6))",
])}

<h2 id="dark-patterns">Dark patterns: the second rulebook</h2>
<p>The Central Consumer Protection Authority's Guidelines for Prevention and Regulation of Dark Patterns, 2023 apply to platforms offering goods or services in India.${cite(3)} Several of the 13 listed patterns appear in cookie banners:</p>
${table(
  ["Dark pattern", "In a cookie banner"],
  [
    ["Interface interference", "A bright \"Accept\" button next to a faint grey \"Reject\" link"],
    ["Forced action", "Blocking the site until the visitor accepts tracking"],
    ["Nagging", "Showing the banner again on every page after the visitor has refused"],
    ["Confirm shaming", "\"No thanks, I prefer a worse experience\""],
    ["Trick question", "Double negatives such as \"Uncheck to not disable tracking\""],
  ],
  "Banner designs to avoid"
)}

<h2 id="gdpr">If you also serve EU visitors</h2>
<p>For EU visitors, the ePrivacy rules require consent for storing or reading information on a device unless it is strictly necessary, and GDPR consent standards apply.${cite(4)} A banner built to the DPDP standard — opt-in by category, equal choices, easy withdrawal — usually meets both. Use geolocation only to change language or legal references, not to weaken the choice offered.</p>

<h2 id="apps">Mobile apps and SDKs</h2>
<p>Apps raise the same issue through SDKs: analytics, crash reporting, attribution and ad SDKs can collect device IDs and usage data. Map every SDK, switch off non-essential ones until consent, and remember that platform permissions (camera, location, contacts) are not the same as DPDP consent for your own purposes.</p>
${callout("warn", "Children", "<p>If your site or app is used by people under 18, section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at them, whatever the banner says. Age-gate first, then apply the right rules.</p>")}

<h2 id="audit">A 30-minute cookie audit</h2>
<ol>
  <li>Open your site in a private window and list every cookie and network request before you click anything.</li>
  <li>Click "Reject all" and repeat — nothing non-essential should load.</li>
  <li>Check the banner against the checklist above.</li>
  <li>Confirm that choices are logged and that the footer link reopens the settings.</li>
</ol>
<p>Related: <a href="/dpdpa-act/section-6">Section 6 — consent</a>, <a href="/dpdp-rules/rule-3">Rule 3 — notice</a>, <a href="/insight/consent-management-platform-dpdp">choosing a consent management platform</a> and our <a href="/consent-notice">consent notice builder</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const cookieConsent: InsightUpdate = {
  excerpt:
    "India has no cookie law, but analytics and ad trackers process personal data under the DPDP Act. When you need a cookie banner, how to design one that meets section 6, and the dark patterns to avoid.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
