// data/insight-content/marketing-consent-dpdp-act-part5.ts
// Part 5: segmentation and profiling, group companies and acquired lists, rights requests, Consent Managers,
// AI-written messages and voice bots, overseas vendors, metrics, myths.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 TRAI 2025 · 4 WhatsApp policy · 5 Dark patterns).
import { cite, callout, table, checklist } from "../guide-content/html";

export const MKT_PART_5 = `
<h2 id="segmentation">Segmentation, profiling and data minimisation</h2>
<p>Consent under section 6(1) is limited to the personal data necessary for the specified purpose.${cite(1)} Marketing consent therefore does not license every possible use of customer data for targeting. Segmentation that a customer would reasonably expect from the notice — past purchases, city, preferred language, the channel they chose — sits comfortably inside a marketing consent that mentions it. Other uses need more care:</p>
${table(
  ["Data used for targeting", "Position"],
  [
    ["Purchase history with your business", "Within marketing consent if the notice mentions it"],
    ["Browsing and app behaviour", "Needs tracking consent as well — see the cookie guide"],
    ["Location in real time", "Separate permission; use only if the person turned on a location-based feature"],
    ["Inferred life events (pregnancy, illness, financial stress)", "High risk; avoid unless the person has specifically agreed"],
    ["Data bought or appended from third parties", "Needs a lawful basis for that specific use; usually not available"],
    ["Data from another group company", "A separate Data Fiduciary's data — needs consent that covers sharing"],
  ],
  "What can feed marketing segmentation"
)}
<p>Write the segmentation description into the notice in plain words — "we use what you've bought from us and your city to choose offers" — so that consent is informed about it.${cite(2)}</p>

<h2 id="group">Group companies, brands and acquired lists</h2>
<p>Each company in a group that decides why and how data is processed is its own Data Fiduciary. A bank's customer list does not become available to its insurance subsidiary because they share a logo. If group companies want to market to each other's customers, the original notice and consent must cover that sharing, naming the companies or a clearly defined group.${cite(1)}</p>
<ul>
  <li><strong>Multiple brands in one company:</strong> one company with several brands is one Data Fiduciary, but customers who signed up for one brand may not expect messages from another. Name the brands in the notice or ask brand by brand.</li>
  <li><strong>Acquisitions:</strong> when you buy a business, its contact lists come with whatever consent the seller obtained. Check the evidence during due diligence; marketing the acquired list under your brand is a new purpose unless the original consent covered it.</li>
  <li><strong>Co-marketing with partners:</strong> a partner who sends your offer to its own customers under its own consent keeps you out of the data flow. Receiving the partner's list is a different and riskier model.</li>
</ul>

<h2 id="rights">Rights requests from marketing contacts</h2>
<p>Marketing is where many DPDP rights requests will begin: "how did you get my number?" Prepare answers in advance.${cite(1, 2)}</p>
${table(
  ["Right", "What the person can ask", "What you need ready"],
  [
    ["Access (section 11)", "A summary of their data and the processing, and the identities of other Data Fiduciaries and Data Processors it was shared with", "The source of the contact, consent record, channels, vendors and ad platforms involved"],
    ["Correction and erasure (section 12)", "Correct, complete or update data; erase data no longer needed", "A process to update preferences and delete marketing data across tools"],
    ["Withdrawal (section 6(4))", "Stop marketing", "Same-day suppression across all channels"],
    ["Grievance redressal (section 13)", "Complain to you first", "A contact point and a response within the period set by the Rules — not more than 90 days under Rule 14"],
    ["Nomination (section 14)", "Name someone to exercise rights on death or incapacity", "A way to record and act on nominations"],
  ],
  "Rights requests in a marketing context"
)}
${callout("tip", "Answer \"where did you get my number?\" in one step", "<p>Store the source and consent record against every contact. A support agent who can say \"you ticked the WhatsApp box at checkout on 14 June 2027\" closes most complaints on the spot; one who cannot is facing a grievance and possibly a Board complaint.</p>")}

<h2 id="consent-managers">Consent Managers and marketing</h2>
<p>The DPDP Act creates registered Consent Managers — entities registered with the Data Protection Board that let people give, manage, review and withdraw consent through an accessible, transparent and interoperable platform (section 2(g)).${cite(1)} Rule 4 and the First Schedule set their registration conditions and duties.${cite(2)} If customers start managing marketing consents through a Consent Manager, businesses will need to accept consent and withdrawal instructions from it and reflect them in their suppression lists. Design your consent records so that the source "Consent Manager" can sit alongside web, app and store. See our guide to <a href="/insight/consent-managers-india">Consent Managers in India</a>.</p>

<h2 id="ai">AI-written messages, chatbots and voice bots</h2>
<p>Generative tools now write campaign copy, personalise messages for each customer and run voice calls. The DPDP Act does not have AI-specific rules, but the ordinary rules apply to the data these tools use:</p>
${checklist([
  "Customer data sent to an AI vendor for personalisation is processing by a Data Processor — contract, security and no training on your data without a lawful basis",
  "Personalisation must stay within what the marketing notice describes",
  "Voice bots and auto-dialled calls must be disclosed, as TRAI's 2025 amendments require for auto-dialers and robocalls",
  "Bots must recognise \"stop\" and \"don't call me\" in the languages they operate in, and write to the suppression list",
  "Generated content is reviewed for misleading claims and dark patterns before it is sent",
])}
<p>For a wider view, see our guide to <a href="/insight/ai-and-data-protection">AI and the DPDP Act</a>.</p>

<h2 id="overseas">Overseas marketing vendors</h2>
<p>Many email platforms, CRMs and marketing automation tools store data outside India. Section 16 allows transfers except to countries the Central Government restricts by notification, and sector rules that require local storage continue to apply.${cite(1)} Rule 15 adds that transfers are subject to any requirements the Central Government specifies by order in respect of making data available to a foreign State.${cite(2)} List where each tool stores data, and check sector regulators' rules — payment, banking and insurance data often have their own location requirements.</p>

<h2 id="metrics">Metrics that show your programme is healthy</h2>
${table(
  ["Metric", "Why it matters", "Warning sign"],
  [
    ["Opt-in rate per channel", "Shows whether customers want the channel", "Very high rates may suggest a pre-ticked or bundled choice"],
    ["Opt-out rate per campaign", "Shows fatigue or poor targeting", "Sudden spikes after a campaign"],
    ["Time to suppress", "Tests section 6(6) in practice", "Anything above one day"],
    ["TRAI complaints per header", "Early warning of sender action", "Any cluster — 5 complaints in 10 days can trigger action"],
    ["WhatsApp blocks and quality rating", "Platform's view of your consent practice", "Quality rating falling to medium or low"],
    ["Contacts without consent evidence", "Exposure under section 6(10)", "Any number above zero on promotional lists"],
    ["Rights requests and grievances about marketing", "Customer trust", "Repeated \"I never signed up\" complaints"],
  ],
  "Marketing compliance metrics"
)}

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"If the number isn't on DND, we can message it.\"", "DND status is a TRAI preference; DPDP consent is a separate requirement for marketing."],
    ["\"Customers gave us their number, so they agreed.\"", "Giving a number for delivery is consent for delivery, not for offers."],
    ["\"The lead vendor promised the data is consented.\"", "Section 6(10) puts the burden of proof on you. Ask for the evidence."],
    ["\"Hashing makes custom audiences anonymous.\"", "The platform matches hashes to identifiable users — it is still personal data."],
    ["\"Email is unregulated in India.\"", "There is no anti-spam law, but the DPDP Act covers marketing email to individuals."],
    ["\"B2B contacts are exempt.\"", "Named individuals at other companies are Data Principals too."],
    ["\"An unsubscribe link in the footer is enough.\"", "Withdrawal must work across every tool and vendor within a reasonable time."],
  ],
  "Marketing consent myths"
)}
<h2 id="peak-season">Festive sales and high-volume campaigns</h2>
<p>Diwali, end-of-season and flash sales are when most complaints arise: volumes multiply, agencies add channels, old lists get "reactivated" and frequency caps are lifted. Treat peak campaigns as a compliance event, not just a marketing one.</p>
<ul>
  <li><strong>Freeze the lists:</strong> send only to contacts with current consent on that channel. No one-off uploads of old or partner lists for the sale.</li>
  <li><strong>Keep frequency reasonable:</strong> customers who agreed to "about four messages a month" did not agree to four a day. Set caps per channel and tell people in the notice what to expect.</li>
  <li><strong>Watch complaints daily:</strong> TRAI's threshold of 5 complaints in 10 days is easy to reach during a mass campaign. Pause a header or template at the first sign of a cluster.</li>
  <li><strong>Check new templates and links:</strong> every new landing page, short link and call-back number must be registered before the campaign starts, or messages will be blocked.</li>
  <li><strong>Brief agencies in writing:</strong> remind every partner of the suppression list, the approved templates and the rule against using their own data.</li>
</ul>
`;
