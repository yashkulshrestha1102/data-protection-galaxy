// data/insight-content/edtech-childrens-data-dpdp-part2.ts
// Part 2: the section 9 bans, feature review, learning analytics, AI tutors, proctoring, live classes, child safety.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RoD Order · 4 Dark patterns · 5 Coaching ads · 6 Coaching centres · 7 APAAR).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const EDTECH_PART_2 = `
<h2 id="bans">The bans: detriment, tracking, monitoring and targeted ads</h2>
<p>Section 9(2) says a Data Fiduciary shall not undertake processing that is likely to cause any detrimental effect on the well-being of a child. Section 9(3) says it shall not undertake tracking or behavioural monitoring of children, or targeted advertising directed at children.${cite(1)} Three points matter for product teams:</p>
<ul>
  <li><strong>Parental consent does not lift the bans.</strong> Section 9(3) is a prohibition, not a consent requirement. A parent cannot agree to targeted advertising at their child.</li>
  <li><strong>Only the Fourth Schedule can switch section 9(3) off</strong>, and only for the listed classes and purposes.${cite(2)}</li>
  <li><strong>Section 9(2) is never switched off.</strong> Even exempt processing must not be likely to harm the child's well-being.</li>
</ul>
<p>The Act does not define "tracking" or "behavioural monitoring". Their ordinary meaning — following a child's activity over time or across contexts, and observing and analysing behaviour — covers much of what engagement and growth teams do. Until the Board or the courts give guidance, design on the cautious side.</p>

<h2 id="features">Feature-by-feature review</h2>
${table(
  ["Feature", "Risk level", "Why"],
  [
    ["Recording quiz scores to show progress to the learner and parent", "Lower", "Part of the service the parent consented to"],
    ["Certificates, attendance and completion records", "Lower", "Needed to deliver and evidence the course"],
    ["Adaptive lessons based on answers within the course", "Medium", "Close to the core service, but can become behavioural monitoring if it profiles beyond learning"],
    ["Recommendations of the next lesson within a subscribed course", "Medium", "Defensible if limited to learning content and course data"],
    ["Recommendations of new paid courses to the child", "High", "Close to targeted advertising directed at children"],
    ["Engagement tracking to drive streaks, nudges and notifications", "High", "Behavioural monitoring aimed at increasing use"],
    ["Time-on-app, attention or emotion analysis via webcam", "High", "Intrusive behavioural monitoring; also likely detrimental to well-being"],
    ["Public leaderboards with names and ranks", "High", "Exposes children's performance; risk to well-being"],
    ["Third-party analytics and ad SDKs in a child-facing app", "Prohibited in practice", "Tracking by third parties; advertising SDKs enable targeted ads"],
    ["Retargeting ads or personalised upsell banners to students", "Prohibited", "Targeted advertising directed at children"],
    ["Selling or sharing learner data with lenders or partners", "Prohibited in practice", "Likely detrimental to well-being and outside the consented purpose"],
  ],
  "EdTech features under section 9"
)}
<p class="lg-source-note">Risk levels are a practical assessment applying section 9 to common features. No guidance on these terms has yet been issued under the Act.</p>

<h2 id="analytics">Designing learning analytics that survive section 9</h2>
<p>Learning products need some feedback loop. The question is how to keep it about learning rather than about the child's behaviour in general.</p>
${steps([
  { title: "Tie every signal to a learning purpose", body: "Collect answers, scores and completion because they show what the learner knows. Do not collect signals — scroll depth, idle time, device switching — that do not change what the learner is taught." },
  { title: "Keep it inside the course", body: "Use a learner's data to adapt the course they are taking, not to build a profile that follows them across products or into marketing." },
  { title: "Aggregate for product improvement", body: "Improve content using cohort-level data — which question confuses most learners — rather than individual behavioural histories." },
  { title: "No third-party trackers in child experiences", body: "Remove advertising and cross-site analytics SDKs from any screen a child uses. Use first-party, minimal analytics." },
  { title: "Show parents what you use", body: "Explain in the notice and the parent dashboard which learning data drives adaptation and how long it is kept." },
  { title: "Review before launch", body: "Run every new data-driven feature through a short section 9 review: purpose, data, who sees it, could it harm the child, could it be called tracking." },
])}
${callout("info", "Data protection impact assessment", `<p>A formal DPIA is mandatory only for Significant Data Fiduciaries under section 10 and Rule 13.${cite(1, 2)} A large EdTech platform processing children's data at scale is a strong candidate for notification as one. Even without that, a written assessment of high-risk features is the best evidence that you took section 9 seriously.</p>`)}

<h2 id="ai-tutors">AI tutors and generative AI</h2>
<p>AI tutors, doubt-solving chatbots and automated essay feedback process what children type, say and upload. The DPDP Act applies to all of it.</p>
${checklist([
  "Parental consent covers the AI feature specifically, with a plain explanation of what it does",
  "Children's prompts and uploads are not used to train models unless a lawful basis exists — and consent for training should be separate and optional",
  "AI vendors are Data Processors under contract, with no right to reuse inputs",
  "Conversation logs kept only as long as needed for the service, safety review and disputes",
  "Filters keep harmful content away from children — itself an exempt purpose under Part B of the Fourth Schedule",
  "No emotional or behavioural profiling from chat content",
  "Human review routes for safety concerns raised in conversations",
])}
<p>See our guide to <a href="/insight/ai-and-data-protection">AI and data protection</a> for training-data questions beyond children's data.</p>

<h2 id="proctoring">Online proctoring and assessments</h2>
<p>Remote proctoring watches a candidate through webcam, microphone and screen capture, and flags behaviour. It is behavioural monitoring in the plainest sense. Where a school or exam body uses it for its own assessments, the Fourth Schedule exemption for educational institutions can apply — for educational activities only.${cite(2)} A B2C test-prep platform running practice tests with proctoring needs verifiable parental consent and a clear reason why proctoring is needed at all.</p>
${checklist([
  "Use proctoring only for assessments where integrity genuinely matters",
  "Tell parents and learners exactly what is recorded, for how long, and who reviews it",
  "Prefer event flags over continuous recording; delete recordings after results are final and appeals closed",
  "Require human review before any adverse decision",
  "Never reuse recordings for product analytics or model training without a lawful basis",
  "Test for bias in automated flagging, especially across lighting conditions and devices",
])}

<h2 id="live-classes">Live classes, recordings and chat</h2>
<p>Live online classes capture children's faces, voices and messages. Recordings let absent learners catch up, but they create stores of children's personal data.</p>
${table(
  ["Practice", "Recommended approach"],
  [
    ["Recording live classes", "Tell parents in advance; let learners join with camera off; keep recordings for the course period only"],
    ["Sharing recordings", "Restrict to enrolled learners of that batch; no public uploads featuring children without parental consent"],
    ["Class chat", "Moderated; private messages between adult tutors and children disabled or logged and monitored"],
    ["Peer community forums", "Moderated; usernames instead of real names; no sharing of phone numbers or social handles"],
    ["Screenshots for marketing", "Not without specific parental consent; blur children otherwise"],
  ],
  "Live class practices"
)}

<h2 id="safety">Child safety on learning platforms</h2>
<p>Platforms where adults teach children one-to-one carry safeguarding risks that go beyond data protection. Data protection supports safety: keeping communications on the platform, logged and reviewable, protects children and tutors alike. Under the Protection of Children from Sexual Offences Act, 2012, any person who has knowledge or apprehension of an offence against a child must report it to the police or the Special Juvenile Police Unit. Build an internal escalation route so that safety reports reach someone who can act quickly, and record what was reported and when.</p>
${checklist([
  "Background verification of tutors before they teach children",
  "Communication between tutors and learners only through the platform",
  "One-click reporting for learners and parents",
  "Trained team to review reports and escalate to authorities",
  "Logs kept long enough to support investigations, with restricted access",
])}
`;
