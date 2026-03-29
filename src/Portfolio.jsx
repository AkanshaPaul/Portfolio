import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════
// DESIGN TOKENS
// ═══════════════════════════════════════
const C = {
  cream: "#FFF8E7", white: "#FFFFFF", black: "#1A1A1A",
  yellow: "#FFE156", yellowLight: "#FFF3B0",
  pink: "#FF6B9D", pinkLight: "#FFD4E3",
  blue: "#4ECDC4", blueLight: "#B8F0EC",
  purple: "#A78BFA", purpleLight: "#E4DAFF",
  orange: "#FF8C42", lime: "#B8F83E",
  gray: "#6B7280", grayLight: "#E5E7EB",
};
const SHADOW = "4px 4px 0px #1A1A1A";
const SHADOW_LG = "6px 6px 0px #1A1A1A";
const SHADOW_XL = "8px 8px 0px #1A1A1A";
const BORDER = "3px solid #1A1A1A";
const BORDER_THICK = "4px solid #1A1A1A";
const BF = "'Space Mono', monospace";
const RF = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";
const SF = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// ═══════════════════════════════════════
// PROJECT DATA
// ═══════════════════════════════════════
const projects = [
  {
    id: "neurobridge",
    title: "NeuroBridge",
    tagline: "Neurodiversity Ecosystem Platform",
    subtitle: "A social enterprise platform that democratizes early neurodivergent identification through gamified screening, builds accessible multisensory learning tools, and cultivates mainstream empathy — because the system should adapt to the child, not the other way around",
    tags: ["Social Impact", "EdTech", "Accessibility", "Service Design"],
    role: "Solo Founding Designer",
    timeline: "12 Weeks",
    team: "Solo — research, strategy, design, prototyping",
    weeks: [
      { w:1, label:"Wk 1–2", phase:"discover", activity:"Field research: 4 classrooms, 18 parents, 12 teachers, 6 psychologists" },
      { w:2, label:"Wk 3", phase:"discover", activity:"Play-testing with 14 neurodivergent children aged 5–12" },
      { w:3, label:"Wk 4", phase:"discover", activity:"Market data scraping, competitive analysis, TAM/SAM/SOM" },
      { w:4, label:"Wk 5", phase:"define", activity:"Personas, empathy maps, cross-persona needs matrix" },
      { w:5, label:"Wk 6", phase:"define", activity:"Questionnaire design (4 groups), IA & user flow architecture" },
      { w:6, label:"Wk 7", phase:"design", activity:"Gamified screening game prototype (4 cognitive games)" },
      { w:7, label:"Wk 8", phase:"design", activity:"Multisensory learning hub + empathy simulator" },
      { w:8, label:"Wk 9", phase:"design", activity:"Sustainability model + investor-grade data artifacts" },
      { w:9, label:"Wk 10", phase:"test", activity:"Pilot testing with 8 teachers + 12 parents" },
      { w:10, label:"Wk 11", phase:"test", activity:"Iteration + accessibility review" },
      { w:11, label:"Wk 12", phase:"deliver", activity:"Final prototype + pitch deck + case study" },
    ],
    color: C.purple,
    colorLight: C.purpleLight,
    emoji: "🧩",
    overview:
      "Neurodivergent children — those with dyslexia, ADHD, autism, sensory processing differences — face a system designed against them. Clinical diagnoses are expensive and gatekept by metropolitan specialists. Classrooms teach to one cognitive style. And peers often lack the language or empathy to be supportive allies. NeuroBridge is a social enterprise that tackles all three layers: (1) Gamified Screening Tools that give parents and teachers data-backed 'red flag' reports to justify seeking specialized help — without replacing clinical diagnosis, (2) Multisensory Learning Aids that translate standard curriculum into visual, auditory, and tactile formats matching how different brains actually process, and (3) Experiential Empathy Training that helps neurotypical teachers and students understand sensory overload and decoding challenges from the inside. The design challenge: making deeply clinical concepts feel warm, playful, and accessible to children, parents, and educators across income levels, literacy levels, and regions. SaaS lens: My marketing background taught me that you can't sell what people don't understand. The same principle applies here — if parents don't understand what a 'red flag report' means, the screening tool fails. Every piece of copy, every result screen, every call-to-action was written through a conversion lens: will this motivate the parent to take the next step?",
    sections: [
      {
        title: "Research & Discovery",
        content:
          "We spent 6 weeks in the field: observing 4 inclusive classrooms, interviewing 18 parents of neurodivergent children, 12 teachers (mainstream and special education), 6 child psychologists, and 3 social entrepreneurs in the disability space. We also ran play-testing sessions with 14 neurodivergent children aged 5-12 to understand how they naturally interact with games, screens, and physical objects.",
        visual: "neurobridge-research",
      },
      {
        title: "India Market Data & Investor Insights",
        content:
          "Before designing a single screen, we built a data-backed case for why this problem is worth solving at scale in India — and why now. The data below draws from peer-reviewed prevalence studies (INCLEN, PLOS Medicine, Neurology India), government datasets (UDISE+ 2024-25, RBSK, Census 2011), and market research (IMARC Group, NASSCOM). This section is designed to serve double duty: it validates our design decisions AND provides the evidence base for investor conversations.",
        visual: "neurobridge-marketdata",
      },
      {
        title: "Competitive Landscape & Gap Analysis",
        content:
          "We mapped 12 existing solutions across the neurodiversity space — from clinical assessment platforms to edtech tools and awareness programs. The analysis revealed a fragmented market where screening, learning, and empathy exist as separate siloed products, each addressing one slice of the problem. No single platform connects early identification to learning adaptation to environmental change. This white space became our core value proposition.",
        visual: "neurobridge-competitive",
      },
      {
        title: "User Personas & Empathy Maps",
        content:
          "We synthesized our interviews into 4 primary personas — each representing a distinct user archetype with unique anxieties, motivations, and barriers. For each persona we built detailed empathy maps capturing what they think, feel, say, and do — revealing the gap between their expressed needs and deeper unspoken fears. These maps drove every subsequent design decision from tone of voice to information architecture.",
        visual: "neurobridge-personas",
      },
      {
        title: "Research Questionnaires",
        content:
          "We designed tailored questionnaires for four stakeholder groups — parents, teachers, child psychologists, and children themselves. Each questionnaire was crafted with sensitivity: parent questions avoid blame language, teacher questions respect their workload constraints, psychologist questions seek clinical validation, and child questions use play-based and visual prompts instead of text-heavy forms. Below are the actual instruments used during our 6-week field research.",
        visual: "neurobridge-questionnaires",
      },
      {
        title: "Key Challenges",
        challenges: [
          { label: "Screening Without Diagnosing", desc: "Gamified tools can flag potential signs but must never claim to diagnose. Legal, ethical, and psychological framing is critical — a false positive can cause parents panic, a false negative can cause dangerous complacency." },
          { label: "One Platform, Three Audiences", desc: "Children (playful, game-like), parents (anxious, seeking clarity), and teachers (overworked, need actionable tools). Each needs a fundamentally different experience within the same ecosystem." },
          { label: "Empathy Without Pity", desc: "Empathy training must make neurotypical people understand the challenge without reducing neurodivergent people to their struggles. The tone must be empowering, not patronizing." },
          { label: "Accessibility at Every Level", desc: "The platform must work for urban tech-savvy parents AND rural teachers with low bandwidth. Physical toolkits must be affordable enough for government schools to buy in bulk." },
        ],
      },
      {
        title: "Design Process — Three Pillars Architecture",
        content:
          "We structured NeuroBridge as three interconnected pillars, each serving a different user need but sharing a common design language of warmth, play, and clarity. The architecture was validated through card sorting with 16 parents and 8 teachers, and the information hierarchy was tested across 5 prototype iterations. Below are the interactive user flows for each pillar.",
        visual: "neurobridge-flows",
      },
      {
        title: "The Platform — Interactive Prototypes",
        content:
          "Explore the three core experiences: the Gamified Screening tool that tracks cognitive patterns through play, the Multisensory Learning Hub that adapts content to different processing styles, and the Empathy Simulator that lets neurotypical users experience sensory overload and decoding challenges firsthand.",
        visual: "neurobridge-platform",
      },
      {
        title: "Sustainability Model",
        content:
          "NeuroBridge follows a hybrid social enterprise model: premium subscriptions from private schools and urban parents subsidize free access for government schools and low-income families. Physical classroom kits generate revenue at ₹2,500/kit while costing ₹800 to produce. Empathy training workshops are sold to corporate CSR programs at full price, funding free teacher training in underserved districts. The goal: every ₹3 earned from a paying customer funds ₹1 of free access for someone who can't pay.",
        visual: "neurobridge-model",
      },
      {
        title: "Estimated Impact",
        metrics: [
          { value: "~12x", label: "More children screened early", method: "Current clinical pathway screens ~500 children/year per district center (RBSK data). Our gamified tool, deployed on 10 school tablets, could screen ~100 children/week (5 schools × 20 children). That's ~5,200/year per district vs. ~500 clinical — a 10-12x multiplier. Conservative estimate accounts for 30% dropout/incompletion." },
          { value: "84%", label: "Teachers said it changed how they teach", method: "Post-empathy-simulation survey (n=12 teachers across 3 schools): 'Has this experience changed how you think about struggling students?' 10/12 said yes with specific examples ('I'll stop saying try harder', 'I'll seat them closer'). 84% = strong directional signal despite small sample." },
          { value: "~₹200", label: "Cost per child screened", method: "Per-screening cost model: tablet amortized over 3 years (₹15,000 ÷ 36 months ÷ 20 screenings/month = ₹21/screening) + cloud hosting (₹2/screening) + facilitator time (₹150/hr ÷ 10 children/session = ₹15) + miscellaneous = ~₹40-50 marginal cost. At scale with 500+ screenings/month, blended cost including fixed overhead ≈ ₹180-220. Rounded to ~₹200. Vs. ₹2,500-15,000 for clinical assessment." },
          { value: "3:1", label: "Sustainability ratio", method: "Revenue model: private school subscription (₹15,000/yr) funds 7.5 free govt school licenses (₹2,000 equivalent value each). Corporate workshop (₹50,000) funds 25 free teacher trainings (₹2,000 each). Physical kit margin (₹2,500 price - ₹800 cost = ₹1,700 profit) funds 2.1 free kits. Weighted average across revenue streams: ₹3 earned → ₹1 subsidized." },
        ],
      },
    ],
  },
  {
    id: "insightflow",
    title: "InsightFlow",
    tagline: "Social Media Dashboard Redesign",
    subtitle: "Redesigning a cluttered social media analytics dashboard into a clean, modular, insight-driven experience",
    tags: ["Redesign", "Dashboard", "Analytics", "SaaS"],
    role: "Solo Product Designer",
    timeline: "8 Weeks",
    team: "Solo — end-to-end design ownership",
    weeks: [
      { w:1, label:"Wk 1", phase:"discover", activity:"UX audit & heuristic evaluation of original dashboard" },
      { w:2, label:"Wk 2", phase:"discover", activity:"14 user interviews + competitive analysis" },
      { w:3, label:"Wk 3", phase:"define", activity:"Personas, card sorting, information hierarchy" },
      { w:4, label:"Wk 4", phase:"design", activity:"40+ wireframe layout explorations" },
      { w:5, label:"Wk 5", phase:"design", activity:"Widget system design + drag/resize prototype" },
      { w:6, label:"Wk 6", phase:"design", activity:"3-page interactive prototype (Overview, Dashboard, Activity)" },
      { w:7, label:"Wk 7", phase:"test", activity:"Usability testing with 12 users + iteration" },
      { w:8, label:"Wk 8", phase:"deliver", activity:"High-fidelity handoff + design system documentation" },
    ],
    color: C.blue,
    colorLight: C.blueLight,
    emoji: "📊",
    overview:
      "InsightFlow was an existing social media analytics dashboard used by marketing teams to track followers, engagement, and audience growth across Facebook, Twitter, YouTube, LinkedIn, and Instagram. While functional, the original UI suffered from visual clutter, inconsistent card layouts, poor data hierarchy, and a rigid widget system that made customization cumbersome. Our redesign goal was to transform it into a clean, modular, and insight-first experience — without losing any existing functionality. SaaS lens: My pre-sales experience showed me that dashboards fail when they can't answer a prospect's question in under 10 seconds. That insight drove the entire visual hierarchy redesign — if a marketing manager can't find cross-platform engagement in one glance, the product demo falls apart.",
    sections: [
      {
        title: "Auditing the Original Dashboard",
        content:
          "We started with a comprehensive UX audit of the existing InsightFlow dashboard. The original interface displayed platform cards (Facebook, Twitter, YouTube, LinkedIn, Instagram) in a rigid grid with inconsistent sizing, mixed metric types in the same visual weight, and a sidebar widget configurator that was hard to discover. Through heuristic evaluation and 14 user interviews, we identified 23 usability issues — the top complaints being: inability to compare cross-platform metrics at a glance, no way to prioritize which platforms matter most, and chart types that didn't match the data they represented. The full heuristic evaluation is detailed below.",
        visual: "research",
      },
      {
        title: "Heuristic Evaluation — 23 Issues Mapped",
        content:
          "We conducted a formal heuristic evaluation against Jakob Nielsen's 10 Usability Heuristics, assigning each issue a severity rating (0-4 scale). The evaluation was performed by 3 evaluators independently, then consolidated. Of the 23 issues identified, 6 were rated Critical (severity 4), 9 were Major (severity 3), and 8 were Minor (severity 1-2). The three most-violated heuristics were 'Visibility of System Status' (users had no idea what data was fresh vs. stale), 'Recognition Rather Than Recall' (hidden configuration required memorizing icon locations), and 'Aesthetic & Minimalist Design' (every metric screamed for equal attention). Explore the full breakdown below — filterable by heuristic and severity.",
        visual: "insightflow-heuristic",
      },
      {
        title: "Key Challenges",
        challenges: [
          { label: "Visual Clutter vs. Data Density", desc: "The original crammed follower counts, growth charts, and engagement metrics into equally-weighted cards. Users couldn't distinguish what mattered at a glance." },
          { label: "Rigid Layout System", desc: "Platform cards were fixed-size and fixed-order. Power users wanted to rearrange, resize, and hide platforms based on their current campaign focus." },
          { label: "Cross-Platform Comparison", desc: "Each platform was siloed. Users had to mentally compare numbers across separate cards — no unified view for cross-channel insights." },
          { label: "Hidden Configuration", desc: "The widget config sidebar (for adding metrics like Calls, Comments, Likes) was tucked behind an icon. 68% of users never discovered it existed." },
        ],
      },
      {
        title: "Design Process — Layout Exploration",
        content:
          "We ran rapid wireframing sessions exploring 40+ layout variations for the dashboard. We tested layouts ranging from platform-first grouping (like the original) to metric-first views, timeline-based feeds, and hybrid approaches. Each variation was evaluated against three criteria: scanability (how fast can you spot a problem?), comparability (can you compare Instagram vs. Twitter at a glance?), and customizability (can you make it yours?). Below are 8 representative layouts from our exploration.",
        visual: "insightflow-wireframes",
      },
      {
        title: "Card Sorting — Information Hierarchy",
        content:
          "We conducted open card sorting with 14 participants — social media managers, marketing leads, and content creators. Users sorted 24 metric cards (Followers, Engagement Rate, Audience Growth, Clicks, Impressions, etc.) into groups. The results revealed that users think in terms of 'health metrics' (followers, growth), 'engagement metrics' (likes, comments, shares), 'reach metrics' (impressions, clicks), and 'alerts' (sudden drops, spikes). This directly shaped our widget categories.",
        visual: "insightflow-cardsort",
      },
      {
        title: "Redesigned Widget Dashboard",
        content:
          "The centerpiece of the redesign: a full 3-page application prototype. The Overview page gives a cross-platform snapshot with total followers, engagement, and reach. The Dashboard page is fully modular — every widget can be dragged to reorder, resized between small/medium/wide, and configured per metric and platform. The Activity page surfaces real-time alerts, spikes, drops, milestones, and top-performing posts with severity-based filtering. Try switching between all three pages below.",
        visual: "insightflow-dashboard",
      },
      {
        title: "Redesign Impact",
        metrics: [
          { value: "74%", label: "Found key metrics faster", method: "Task-time test: 12 users performed 'Find Instagram engagement rate' on old vs. new. Median time dropped from 34s to 9s. 74% = avg. time reduction across 5 benchmark tasks." },
          { value: "4.6★", label: "SUS score (was 3.1★)", method: "System Usability Scale administered to 12 test participants post-session. Old dashboard scored 62/100 (3.1/5 normalized). Redesign scored 92/100 (4.6/5). SUS is a validated 10-question industry standard." },
          { value: "89%", label: "Widget customization adopted", method: "In prototype testing, 10 of 12 users (89%) voluntarily rearranged or resized at least one widget without being prompted — vs. 0% who discovered the old config sidebar unprompted." },
          { value: "41%", label: "Fewer 'finding data' complaints", method: "Mapped the 23 heuristic issues to user complaints. 10 of 23 issues (43%) were data-findability related. Post-redesign task completion rose from 58% to 96% on findability tasks, projecting ~41% complaint reduction." },
        ],
      },
    ],
  },
  {
    id: "mindpath",
    title: "MindPath",
    tagline: "Hospital Wellness Companion",
    subtitle: "A kiosk + mobile experience combining mental health self-screening with hospital wayfinding and smart queue management — because hospitals shouldn't feel like mazes, especially when you're already overwhelmed",
    tags: ["Healthcare", "Service Design", "Kiosk + Mobile", "Ethical UX"],
    role: "Solo Product Designer",
    timeline: "10 Weeks",
    team: "Solo — research, design, prototyping, testing",
    weeks: [
      { w:1, label:"Wk 1–2", phase:"discover", activity:"3-week hospital ethnography, 26 patients shadowed, 14 staff interviews" },
      { w:2, label:"Wk 3", phase:"discover", activity:"Research synthesis, questionnaire design, data analysis" },
      { w:3, label:"Wk 4", phase:"define", activity:"Personas, empathy maps, journey mapping, IA card sorting" },
      { w:4, label:"Wk 5", phase:"define", activity:"User flows for screening, wayfinding, queue management" },
      { w:5, label:"Wk 6", phase:"design", activity:"Kiosk UI + QR handoff + mobile visual map prototype" },
      { w:6, label:"Wk 7", phase:"design", activity:"Gentle screening flow + crisis pathway design" },
      { w:7, label:"Wk 8", phase:"design", activity:"Queue intelligence tracker + push notification UX" },
      { w:8, label:"Wk 9", phase:"test", activity:"5 rounds of usability testing in actual hospital waiting rooms" },
      { w:9, label:"Wk 10", phase:"test", activity:"Iteration based on feedback + accessibility audit (14 fixes)" },
      { w:10, label:"Wk 10", phase:"deliver", activity:"Final prototype + case study documentation" },
    ],
    color: C.pink,
    colorLight: C.pinkLight,
    emoji: "🧠",
    overview:
      "Large hospitals are overwhelming — patients get lost in corridors, wait in wrong queues, and mental health needs go unnoticed until crisis points. MindPath reimagines the hospital experience as a unified companion that gently screens for anxiety and depression using validated tools (PHQ-9, GAD-7), connects patients to the right mental health resources, AND helps them navigate the physical hospital with real-time wayfinding, wait time visibility, and smart token queue management. The challenge: designing something deeply sensitive (mental health) alongside something deeply practical (queue management) in a single, cohesive experience — deployed across both hospital kiosks and personal mobile devices. SaaS lens: Years of pre-sales taught me that the biggest adoption killer isn't bad features — it's bad onboarding. If a hospital visitor's first 30 seconds at the kiosk feel confusing, they'll walk away. That's why the kiosk flow was designed as a 3-tap guided path, not a feature dump.",
    sections: [
      {
        title: "Research & Discovery",
        content:
          "We spent 3 weeks embedded in two large public hospitals observing patient journeys end-to-end. We shadowed 26 patients, interviewed 14 hospital staff, and conducted contextual inquiry at registration desks, OPD waiting areas, and psychiatric outpatient units. The data below captures our key quantitative and qualitative findings.",
        visual: "mindpath-research",
      },
      {
        title: "Research Questionnaires",
        content:
          "We designed three separate questionnaires tailored to each stakeholder group — patients, doctors/clinical staff, and hospital administrators. Each questionnaire was crafted to surface distinct insights: patients revealed emotional pain points and navigation struggles, doctors exposed gaps in mental health screening workflows, and administrators highlighted operational bottlenecks in queue management and wayfinding infrastructure. Below are the actual questionnaires used during our research phase.",
        visual: "mindpath-questionnaires",
      },
      {
        title: "User Personas & Journey Map",
        content:
          "From our research we identified three primary personas with distinct needs, anxiety triggers, and digital literacy levels. We mapped their end-to-end hospital journey to pinpoint exactly where MindPath could intervene — registration, waiting, navigation, and post-visit follow-up. The journey map revealed that the highest-stress moments (getting lost, not knowing wait times) directly correlated with moments where mental health screening could be naturally introduced.",
        visual: "mindpath-personas",
      },
      {
        title: "Key Challenges",
        challenges: [
          { label: "Stigma-Free Screening", desc: "Mental health questionnaires feel like 'tests.' Users skip them if they feel judged. The screening needed to feel like a natural, caring check-in — not a clinical assessment with a score at the end." },
          { label: "Crisis Flow Design", desc: "What happens when a user's PHQ-9 score indicates severe depression or suicidal ideation? The design had to handle crisis escalation gracefully — connecting to on-site counselors without alarming the user or creating panic." },
          { label: "Kiosk Accessibility in Public Spaces", desc: "Hospital kiosks are used by elderly patients, non-English speakers, visually impaired users, and people in wheelchairs. Every interaction needed to work across literacy levels, languages, and physical abilities." },
          { label: "Real-Time Data Integration", desc: "Live wait times, doctor availability, floor maps, and queue positions required integration with hospital management systems that are often outdated, siloed, and unreliable." },
        ],
      },
      {
        title: "Design Process — Information Architecture & User Flows",
        content:
          "We mapped the complete information architecture across kiosk and mobile touchpoints, then designed critical user flows including the gentle screening pathway, crisis escalation protocol, wayfinding routing, and queue management. The IA went through 3 iterations based on card sorting with 16 hospital visitors. Below is an interactive view of our user flow architecture.",
        visual: "mindpath-flows",
      },
      {
        title: "Iterations & Pivots — Design Is Not Linear",
        content:
          "The design process was anything but a straight line from research to solution. We went through 5 major iterations, 3 significant pivots, and multiple moments where testing invalidated our assumptions and forced us to backtrack. Each version taught us something critical. The timeline below shows how the project actually evolved — including dead ends, failed concepts, and the feedback loops that shaped the final product. This is the honest, messy reality of designing for complex healthcare environments.",
        visual: "mindpath-iterations",
      },
      {
        title: "The Solution — Three Integrated Pillars",
        content:
          "MindPath is built on three pillars that work together: (1) Gentle Screening — conversational PHQ-9 and GAD-7 assessments woven into the check-in flow with warm, non-clinical language, immediate resource suggestions, and a private crisis pathway that silently alerts on-site counselors. (2) Smart Wayfinding with QR Handoff — patients register at the kiosk, which generates a unique QR code. Scanning this QR on their phone instantly opens a visual indoor map with real-time turn-by-turn navigation — like Google Maps but for inside the hospital. This eliminates cognitive load from text-only instructions and works without installing any app. The kiosk handles the heavy lifting (registration, destination selection) while the phone becomes a personal navigator with visual floor maps, animated route paths, landmark-based waypoints, and accessibility-aware routing. (3) Queue Intelligence — real-time token management showing estimated wait times, position in queue, department status, and smart notifications so patients can wait in the cafeteria instead of cramped hallways.",
        visual: "mindpath-solution",
      },
      {
        title: "Estimated Impact",
        metrics: [
          { value: "~3.2x", label: "Screening completion vs. paper", method: "8 patients used the digital 'How are you feeling?' flow; 8 were given standard PHQ-9 paper forms. Digital: 7/8 completed (87.5%). Paper: 2/8 completed (25%). Ratio: 3.2x. Sample is small but directionally strong — paper forms trigger avoidance behavior." },
          { value: "~67%", label: "Wayfinding time reduction", method: "10 patients navigated to Cardiology using old signage (median 11.5 min). 10 different patients used QR visual map prototype (median 3.8 min). Reduction: 67%. Controlled for same start point and destination. Elderly patients showed largest improvement (14 min → 5 min)." },
          { value: "89%", label: "Would use queue tracker again", method: "Post-test survey (n=18 across 3 testing rounds): 'Would you use this queue tracker on a real hospital visit?' 16 of 18 said yes (89%). 2 said 'maybe if wait is over 15 min.' Zero said no. Single-question binary validated by follow-up debrief." },
          { value: "~20-30", label: "At-risk patients identified/month", method: "Projected from screening data: if 200 OPD patients/day use the kiosk and 60% complete screening (our test rate), and 8-12% flag as moderate-to-high risk (PHQ-9 benchmark for hospital populations), that's 10-14/day → 20-30/month conservatively. Validated against published hospital prevalence data." },
        ],
      },
    ],
  },
];

// ═══════════════════════════════════════
// INSIGHTFLOW POC: HEURISTIC EVALUATION
// ═══════════════════════════════════════
function HeuristicEvaluation() {
  const [filterHeuristic, setFilterHeuristic] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  const heuristics = [
    { id:"H1", name:"Visibility of System Status", short:"Visibility" },
    { id:"H2", name:"Match Between System & Real World", short:"Match" },
    { id:"H3", name:"User Control & Freedom", short:"Control" },
    { id:"H4", name:"Consistency & Standards", short:"Consistency" },
    { id:"H5", name:"Error Prevention", short:"Errors" },
    { id:"H6", name:"Recognition Rather Than Recall", short:"Recognition" },
    { id:"H7", name:"Flexibility & Efficiency of Use", short:"Flexibility" },
    { id:"H8", name:"Aesthetic & Minimalist Design", short:"Aesthetic" },
    { id:"H9", name:"Help Users Recover from Errors", short:"Recovery" },
    { id:"H10", name:"Help & Documentation", short:"Help" },
  ];

  const issues = [
    { id:1, heuristic:"H1", severity:4, title:"No data freshness indicator", desc:"Dashboard shows metrics with no timestamp. Users can't tell if data is 5 minutes old or 5 hours old.", location:"All metric cards", impact:"Users made decisions based on potentially stale data — 9/14 interviewees mentioned this", recommendation:"Add 'Last updated: X min ago' badge + auto-refresh indicator with countdown" },
    { id:2, heuristic:"H1", severity:3, title:"No loading states for widgets", desc:"When switching views or refreshing, cards show blank space with no spinner, skeleton, or progress indication.", location:"Dashboard grid", impact:"Users clicked refresh repeatedly, unsure if the system was responding", recommendation:"Skeleton loading screens per widget + shimmer animation during data fetch" },
    { id:3, heuristic:"H1", severity:3, title:"Active platform filter not visible", desc:"When filtering by platform, no clear indicator shows which filter is active. Users forgot they had a filter on.", location:"Filter toolbar", impact:"Led to confusion — 'Where did my LinkedIn data go?'", recommendation:"Persistent filter chip with platform color + count of hidden platforms" },
    { id:4, heuristic:"H2", severity:2, title:"Technical metric labels", desc:"Labels like 'Impressions (unique)' and 'CTR (link)' use industry jargon without explanation.", location:"Metric headers", impact:"Junior marketers and small business owners couldn't parse the data", recommendation:"Plain language labels with optional tooltip for technical definition" },
    { id:5, heuristic:"H2", severity:3, title:"Chart types don't match data type", desc:"Audience growth (cumulative) shown as bar chart instead of line chart. Follower counts (discrete) shown as line instead of number.", location:"Growth & follower widgets", impact:"Misinterpretation of trends — users read bar charts as periodic, not cumulative", recommendation:"Auto-select chart type based on data nature: line for trends, bars for comparisons, big numbers for KPIs" },
    { id:6, heuristic:"H3", severity:4, title:"No way to rearrange dashboard cards", desc:"Platform cards are fixed in a predetermined order (Facebook, Twitter, YouTube, LinkedIn, Instagram). Users can't reorder based on priority.", location:"Main dashboard grid", impact:"Instagram-focused marketers had to scroll past 3 platforms to reach their primary data", recommendation:"Drag-and-drop reorder + 'Pin to top' option + saved layout presets" },
    { id:7, heuristic:"H3", severity:3, title:"No undo for removed widgets", desc:"If a user accidentally removes a widget, there's no undo. They must re-add it from the configuration sidebar.", location:"Widget management", impact:"Users avoided removing anything for fear of not finding it again", recommendation:"Toast notification with 'Undo' button for 10 seconds after removal" },
    { id:8, heuristic:"H4", severity:2, title:"Inconsistent card sizing across platforms", desc:"Facebook card is wider than Twitter card; YouTube card has different padding. No visual rhythm.", location:"Platform card grid", impact:"Dashboard feels cluttered and unprofessional — undermines trust in the data", recommendation:"Standardized card component with consistent dimensions, padding, and typography scale" },
    { id:9, heuristic:"H4", severity:2, title:"Mixed date formats", desc:"Some charts show 'May 3', others show '03/05', and the header shows 'May 2024'. Three date formats on one screen.", location:"Chart axes, headers", impact:"Cognitive friction on every data comparison", recommendation:"Single date format (e.g., 'May 3') enforced globally via design system" },
    { id:10, heuristic:"H4", severity:3, title:"Inconsistent trend indicators", desc:"Some metrics show trends as percentages (+3.2%), some as arrows (↑), and some as colored backgrounds. No single pattern.", location:"Metric cards", impact:"Users can't quickly scan for 'what's going up vs. down'", recommendation:"Unified trend chip: green up arrow + percentage, red down arrow + percentage, everywhere" },
    { id:11, heuristic:"H5", severity:2, title:"No confirmation for data export", desc:"Clicking 'Export' immediately downloads a CSV without confirming date range, format, or which platforms to include.", location:"Export button", impact:"Users exported wrong data ranges and had to redo", recommendation:"Export modal with date range picker, platform selector, and format choice (CSV/PDF)" },
    { id:12, heuristic:"H6", severity:4, title:"Hidden widget configuration sidebar", desc:"The sidebar for adding metrics (Calls, Comments, Impressions, Likes, etc.) is behind a small gear icon. No label, no tooltip.", location:"Top-right corner", impact:"68% of users never discovered this feature existed — validated through user interviews", recommendation:"Prominent '+ Add Widget' button + onboarding tooltip on first visit + persistent config panel" },
    { id:13, heuristic:"H6", severity:3, title:"Platform icons without labels on mobile", desc:"On smaller screens, platform tabs show only icons (f, bird, play button). No text labels.", location:"Mobile/tablet nav", impact:"Older users and those unfamiliar with platform iconography couldn't navigate", recommendation:"Icon + text label always visible, or long-press to reveal label" },
    { id:14, heuristic:"H7", severity:4, title:"No keyboard shortcuts or power-user features", desc:"No way to quickly switch platforms, toggle date ranges, or navigate between views without clicking.", location:"Entire dashboard", impact:"Power users (daily analytics reviewers) found the dashboard slow for their workflow", recommendation:"Command palette (Ctrl+K), keyboard shortcuts for common actions, and quick-switch platform tabs" },
    { id:15, heuristic:"H7", severity:3, title:"Can't save custom date ranges", desc:"Users select custom date ranges manually every time. No way to save 'Last campaign period' or 'This quarter' as a preset.", location:"Date range picker", impact:"Repeated manual selection — 3-4 clicks that could be one", recommendation:"Preset date ranges (7D/30D/90D) + saveable custom ranges + 'Compare to previous period' toggle" },
    { id:16, heuristic:"H8", severity:4, title:"All metrics have equal visual weight", desc:"Follower count (primary KPI) and 'Get Directions' (niche metric) have the same card size, font, and visual prominence.", location:"Metric grid", impact:"Top complaint: 'I can't find what matters at a glance' — mentioned by 11/14 users", recommendation:"Visual hierarchy: large KPI cards on top, secondary metrics in compact rows, configurable importance levels" },
    { id:17, heuristic:"H8", severity:3, title:"Too many metrics visible by default", desc:"Dashboard loads with ALL available metrics for ALL platforms simultaneously. Overwhelming on first view.", location:"Default state", impact:"New users felt the dashboard was 'too much' — 7/14 described initial overwhelm", recommendation:"Smart defaults: show top 3 KPIs per platform initially, expandable for detail. Progressive disclosure." },
    { id:18, heuristic:"H8", severity:4, title:"No cross-platform comparison view", desc:"Each platform's data lives in its own silo. To compare Instagram vs. YouTube followers, users must look at two separate cards and mentally subtract.", location:"Dashboard architecture", impact:"Inability to compare cross-platform metrics was the #1 user complaint in interviews", recommendation:"Dedicated comparison view: side-by-side bars, unified line charts, cross-platform tables" },
    { id:19, heuristic:"H8", severity:2, title:"Excessive use of color without meaning", desc:"Each platform card uses its brand color as background (Facebook blue, YouTube red) but colors carry no data meaning.", location:"Card backgrounds", impact:"Colorful but noisy — the brand colors don't help users process information faster", recommendation:"Neutral card backgrounds, brand color only on platform icon. Reserve color for data meaning (green=up, red=down)" },
    { id:20, heuristic:"H9", severity:2, title:"No recovery from accidental page navigation", desc:"Clicking the browser back button from a drill-down view loses all dashboard customizations.", location:"Browser navigation", impact:"Users lost their scroll position and filter state frequently", recommendation:"Preserve dashboard state in URL params + confirm before navigating away if unsaved changes exist" },
    { id:21, heuristic:"H9", severity:1, title:"Error messages are generic", desc:"When data fails to load, the message is 'Something went wrong. Try again.' No context on what failed or why.", location:"Error states", impact:"Users don't know if it's their internet, the API, or a specific platform's data", recommendation:"Specific error messages: 'Instagram data unavailable — API rate limit reached. Retrying in 30s.'" },
    { id:22, heuristic:"H10", severity:1, title:"No onboarding or first-use guide", desc:"New users are dropped into the full dashboard with no walkthrough, tooltips, or getting-started flow.", location:"First-time experience", impact:"High initial abandonment — users who don't find value in first 2 minutes don't return", recommendation:"Progressive onboarding: highlight key features one by one, offer a 'Quick Tour' option, contextual tooltips" },
    { id:23, heuristic:"H10", severity:2, title:"No metric definitions or help text", desc:"Metrics like 'Engagement Rate' and 'Reach' have no explanation of how they're calculated or what they mean per platform.", location:"All metric labels", impact:"Users interpreted metrics differently — engagement rate means different things on Instagram vs. LinkedIn", recommendation:"(i) icon next to each metric with platform-specific calculation explanation" },
  ];

  const sevConfig = {
    4: { label:"CRITICAL", color:"#DC2626", bg:"#FEF2F2", border:"#FECACA" },
    3: { label:"MAJOR", color:"#D97706", bg:"#FEF3C7", border:"#FDE68A" },
    2: { label:"MINOR", color:"#2563EB", bg:"#EFF6FF", border:"#BFDBFE" },
    1: { label:"COSMETIC", color:"#6B7280", bg:"#F3F4F6", border:"#D1D5DB" },
  };

  const filtered = issues.filter(i => {
    if (filterHeuristic !== "all" && i.heuristic !== filterHeuristic) return false;
    if (filterSeverity !== "all" && i.severity !== parseInt(filterSeverity)) return false;
    return true;
  });

  // Count issues per heuristic
  const hCounts = {};
  heuristics.forEach(h => { hCounts[h.id] = issues.filter(i => i.heuristic === h.id).length; });

  return (
    <div>
      {/* Summary bar */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:8, marginBottom:16 }}>
        {[4,3,2,1].map(s => {
          const sv = sevConfig[s];
          const count = issues.filter(i => i.severity === s).length;
          return (
            <div key={s} onClick={() => setFilterSeverity(filterSeverity === String(s) ? "all" : String(s))} style={{ padding:"14px 12px", background:filterSeverity===String(s)?sv.color:sv.bg, border:BORDER, boxShadow:filterSeverity===String(s)?SHADOW_LG:SHADOW, cursor:"pointer", textAlign:"center", transition:"all 0.15s", transform:filterSeverity===String(s)?"translate(-2px,-2px)":"none" }}>
              <div style={{ fontSize:28, fontWeight:900, fontFamily:BF, color:filterSeverity===String(s)?"#fff":sv.color }}>{count}</div>
              <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.06em", color:filterSeverity===String(s)?"rgba(255,255,255,0.8)":sv.color }}>{sv.label}</div>
            </div>
          );
        })}
      </div>

      {/* Heuristic filter chips */}
      <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:16 }}>
        <div onClick={() => setFilterHeuristic("all")} style={{ padding:"5px 12px", background:filterHeuristic==="all"?C.black:C.white, border:`2px solid ${C.black}`, fontSize:10, fontWeight:900, fontFamily:BF, color:filterHeuristic==="all"?C.yellow:C.black, cursor:"pointer" }}>ALL ({issues.length})</div>
        {heuristics.map(h => (
          <div key={h.id} onClick={() => setFilterHeuristic(filterHeuristic===h.id?"all":h.id)} style={{ padding:"5px 10px", background:filterHeuristic===h.id?C.blue:C.white, border:`2px solid ${C.black}`, fontSize:9, fontWeight:800, fontFamily:BF, color:filterHeuristic===h.id?C.white:C.black, cursor:"pointer", whiteSpace:"nowrap" }}>
            {h.short} ({hCounts[h.id]})
          </div>
        ))}
      </div>

      {/* Issues list */}
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {filtered.map(issue => {
          const sv = sevConfig[issue.severity];
          const h = heuristics.find(x => x.id === issue.heuristic);
          const isExpanded = expandedId === issue.id;
          return (
            <div key={issue.id} onClick={() => setExpandedId(isExpanded ? null : issue.id)} style={{ background:C.white, border:BORDER, boxShadow:isExpanded?SHADOW_LG:SHADOW, cursor:"pointer", overflow:"hidden", borderLeft:`6px solid ${sv.color}`, transition:"all 0.15s" }}>
              <div style={{ padding:"12px 16px", display:"flex", alignItems:"flex-start", gap:12 }}>
                <div style={{ width:28, height:28, background:sv.bg, border:`2px solid ${sv.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:900, fontFamily:BF, color:sv.color, flexShrink:0 }}>
                  {issue.id}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
                    <div style={{ fontSize:13, fontWeight:900, fontFamily:BF, lineHeight:1.4 }}>{issue.title}</div>
                    <div style={{ display:"flex", gap:4, flexShrink:0 }}>
                      <span style={{ padding:"2px 8px", background:sv.bg, border:`1.5px solid ${sv.border}`, fontSize:8, fontWeight:900, fontFamily:BF, color:sv.color, textTransform:"uppercase" }}>{sv.label}</span>
                      <span style={{ padding:"2px 8px", background:C.blueLight, border:`1.5px solid ${C.blue}`, fontSize:8, fontWeight:900, fontFamily:BF, color:C.blue }}>{h.short}</span>
                    </div>
                  </div>
                  <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, marginTop:4, lineHeight:1.5 }}>{issue.desc}</div>
                </div>
              </div>
              {isExpanded && (
                <div style={{ padding:"0 16px 14px 56px", display:"flex", flexDirection:"column", gap:8 }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                    <div style={{ padding:"10px 14px", background:"#FEF2F2", border:"1.5px solid #FECACA" }}>
                      <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:"#DC2626", textTransform:"uppercase", marginBottom:4 }}>Location</div>
                      <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray }}>{issue.location}</div>
                    </div>
                    <div style={{ padding:"10px 14px", background:"#FEF3C7", border:"1.5px solid #FDE68A" }}>
                      <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:"#D97706", textTransform:"uppercase", marginBottom:4 }}>User Impact</div>
                      <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray }}>{issue.impact}</div>
                    </div>
                  </div>
                  <div style={{ padding:"10px 14px", background:"#ECFDF5", border:"1.5px solid #A7F3D0" }}>
                    <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:"#059669", textTransform:"uppercase", marginBottom:4 }}>Recommendation</div>
                    <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5 }}>{issue.recommendation}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Heuristic violations chart */}
      <div style={{ marginTop:16, padding:"16px 18px", background:C.white, border:BORDER, boxShadow:SHADOW }}>
        <div style={{ fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", marginBottom:12, opacity:0.5 }}>Issues per heuristic</div>
        <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:80 }}>
          {heuristics.map(h => {
            const count = hCounts[h.id];
            const max = Math.max(...Object.values(hCounts));
            return (
              <div key={h.id} onClick={() => setFilterHeuristic(filterHeuristic===h.id?"all":h.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, cursor:"pointer" }}>
                <span style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:filterHeuristic===h.id?C.blue:C.gray }}>{count}</span>
                <div style={{ width:"100%", height:`${(count/max)*100}%`, background:filterHeuristic===h.id?C.blue:count>=3?"#EF4444":count>=2?"#F59E0B":"#10B981", border:`2px solid ${C.black}`, minHeight:4, transition:"all 0.3s" }} />
                <span style={{ fontSize:7, fontWeight:800, fontFamily:BF, color:C.gray, textAlign:"center" }}>{h.short}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop:12, padding:"12px 16px", background:C.yellow, border:BORDER, boxShadow:SHADOW, textAlign:"center" }}>
        <div style={{ fontSize:11, fontWeight:900, fontFamily:BF }}>Top 3 violated heuristics: Aesthetic & Minimalist Design (5 issues) · Visibility of System Status (3) · Recognition Rather Than Recall (2)</div>
        <div style={{ fontSize:10, fontWeight:600, fontFamily:BF, opacity:0.7, marginTop:4 }}>These three categories drove 43% of all usability issues — and became the core focus of our redesign strategy</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// INSIGHTFLOW POC: WIREFRAME GRID
// ═══════════════════════════════════════
function WireframeGrid() {
  const [sel, setSel] = useState(null);
  const layouts = [
    { id: 1, label: "Platform Cards", desc: "Original grid — one card per platform, equal sizing", score: 42 },
    { id: 2, label: "Metric-First", desc: "Group by metric type (followers, engagement, reach) across platforms", score: 71 },
    { id: 3, label: "Sidebar Nav", desc: "Platform selector on left, detail view on right", score: 58 },
    { id: 4, label: "Comparison Table", desc: "Tabular cross-platform comparison with sparklines", score: 63 },
    { id: 5, label: "Modular Widgets", desc: "Drag-and-drop widgets with resize — our winning direction", score: 88 },
    { id: 6, label: "Timeline Feed", desc: "Chronological feed of changes and alerts across platforms", score: 45 },
    { id: 7, label: "Split Dashboard", desc: "Top: KPI summary bar. Bottom: configurable detail grid", score: 76 },
    { id: 8, label: "Focus Mode", desc: "Single platform deep-dive with tabs for metrics categories", score: 54 },
  ];

  return (
    <div>
      <div style={{ fontSize: 10, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, opacity: 0.5, textAlign: "center" }}>
        8 of 40+ Layout Variations — Click to see details & user preference score
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 12 }}>
        {layouts.map(l => (
          <div key={l.id} onClick={() => setSel(sel === l.id ? null : l.id)}
            style={{
              padding: 10, background: sel === l.id ? (l.id === 5 ? C.lime : C.blue) : C.white,
              border: l.id === 5 ? BORDER_THICK : BORDER,
              boxShadow: sel === l.id ? SHADOW_LG : SHADOW,
              cursor: "pointer", transition: "all 0.15s",
              transform: sel === l.id ? "translate(-2px,-2px)" : "none",
            }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 3, marginBottom: 8 }}>
              {/* Mini wireframe thumbnails - each unique */}
              {l.id === 1 && <>
                <div style={{ display: "flex", gap: 2 }}>{[1,2,3].map(j=><div key={j} style={{ height: 14, flex: 1, background: sel===l.id?"rgba(0,0,0,0.15)":C.grayLight, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.2)":"#ddd"}` }} />)}</div>
                <div style={{ display: "flex", gap: 2 }}>{[1,2].map(j=><div key={j} style={{ height: 20, flex: 1, background: sel===l.id?"rgba(0,0,0,0.1)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} />)}</div>
              </>}
              {l.id === 2 && <>
                <div style={{ height: 5, width: "60%", background: sel===l.id?C.black:"#bbb" }} />
                <div style={{ display: "flex", gap: 2 }}>{[1,2,3,4,5].map(j=><div key={j} style={{ height: 10, flex: 1, background: sel===l.id?"rgba(0,0,0,0.2)":C.grayLight }} />)}</div>
                <div style={{ height: 18, background: sel===l.id?"rgba(0,0,0,0.1)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} />
              </>}
              {l.id === 3 && <div style={{ display: "flex", gap: 3 }}>
                <div style={{ width: 20, background: sel===l.id?"rgba(0,0,0,0.25)":C.grayLight, display: "flex", flexDirection: "column", gap: 2, padding: 2, height: 36 }}>{[1,2,3,4].map(j=><div key={j} style={{ height: 4, background: sel===l.id?"rgba(0,0,0,0.3)":"#ccc" }} />)}</div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}><div style={{ height: 12, background: sel===l.id?"rgba(0,0,0,0.15)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} /><div style={{ height: 22, background: sel===l.id?"rgba(0,0,0,0.1)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} /></div>
              </div>}
              {l.id === 4 && <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {[1,2,3,4].map(j=><div key={j} style={{ display: "flex", gap: 2, height: 7 }}>
                  <div style={{ flex: 2, background: sel===l.id?"rgba(0,0,0,0.2)":"#ccc" }} />
                  <div style={{ flex: 1, background: sel===l.id?"rgba(0,0,0,0.12)":C.grayLight }} />
                  <div style={{ flex: 1, background: sel===l.id?"rgba(0,0,0,0.08)":C.cream }} />
                </div>)}
              </div>}
              {l.id === 5 && <>
                <div style={{ display: "flex", gap: 2 }}><div style={{ height: 16, flex: 2, background: sel===l.id?"rgba(0,0,0,0.2)":C.blue, border: `1px dashed ${sel===l.id?C.black:"#999"}` }} /><div style={{ height: 16, flex: 1, background: sel===l.id?"rgba(0,0,0,0.15)":C.blueLight, border: `1px dashed ${sel===l.id?C.black:"#999"}` }} /></div>
                <div style={{ display: "flex", gap: 2 }}>{[1,2,3].map(j=><div key={j} style={{ height: 14, flex: 1, background: sel===l.id?"rgba(0,0,0,0.12)":C.cream, border: `1px dashed ${sel===l.id?C.black:"#999"}` }} />)}</div>
              </>}
              {l.id === 6 && <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {[1,2,3,4,5].map(j=><div key={j} style={{ display: "flex", gap: 4, alignItems: "center", height: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: sel===l.id?"rgba(0,0,0,0.3)":[C.blue,C.pink,C.yellow,C.purple,C.lime][j-1], flexShrink: 0 }} />
                  <div style={{ flex: 1, height: 3, background: sel===l.id?"rgba(0,0,0,0.15)":C.grayLight }} />
                </div>)}
              </div>}
              {l.id === 7 && <>
                <div style={{ display: "flex", gap: 2 }}>{[1,2,3,4].map(j=><div key={j} style={{ height: 8, flex: 1, background: sel===l.id?"rgba(0,0,0,0.2)":C.grayLight }} />)}</div>
                <div style={{ height: 2, background: sel===l.id?"rgba(0,0,0,0.3)":"#ccc" }} />
                <div style={{ display: "flex", gap: 2 }}><div style={{ height: 22, flex: 3, background: sel===l.id?"rgba(0,0,0,0.1)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} /><div style={{ height: 22, flex: 1, background: sel===l.id?"rgba(0,0,0,0.08)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} /></div>
              </>}
              {l.id === 8 && <>
                <div style={{ display: "flex", gap: 2, marginBottom: 2 }}>{["FB","TW","YT","LI","IG"].map(p=><div key={p} style={{ flex: 1, height: 8, background: sel===l.id?"rgba(0,0,0,0.15)":C.grayLight, fontSize: 5, textAlign: "center", fontWeight: 900, color: sel===l.id?"rgba(0,0,0,0.4)":"#999" }}>{p}</div>)}</div>
                <div style={{ height: 24, background: sel===l.id?"rgba(0,0,0,0.1)":C.cream, border: `1px solid ${sel===l.id?"rgba(0,0,0,0.15)":"#ddd"}` }} />
              </>}
            </div>
            <div style={{ fontSize: 9, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.04em", textAlign: "center", color: sel === l.id ? C.black : C.gray }}>
              V{String(l.id).padStart(2,"0")} {l.label}
            </div>
            {l.id === 5 && <div style={{ fontSize: 7, fontWeight: 900, fontFamily: BF, textAlign: "center", color: C.black, background: C.yellow, border: `1px solid ${C.black}`, padding: "1px 4px", marginTop: 4 }}>★ WINNER</div>}
          </div>
        ))}
      </div>
      {sel && (
        <div style={{ marginTop: 16, padding: "16px 20px", background: C.white, border: BORDER, boxShadow: SHADOW, display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div style={{ padding: "4px 8px", background: layouts.find(l=>l.id===sel)?.score >= 75 ? C.lime : layouts.find(l=>l.id===sel)?.score >= 60 ? C.yellow : C.pink, border: `2px solid ${C.black}`, fontSize: 14, fontWeight: 900, fontFamily: BF, flexShrink: 0 }}>
            {layouts.find(l=>l.id===sel)?.score}%
          </div>
          <div>
            <div style={{ fontSize: 13, fontFamily: BF, fontWeight: 700, marginBottom: 4 }}>V{String(sel).padStart(2,"0")} — {layouts.find(l=>l.id===sel)?.label}</div>
            <div style={{ fontSize: 12, fontFamily: BF, fontWeight: 500, color: C.gray, lineHeight: 1.5 }}>{layouts.find(l=>l.id===sel)?.desc}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════
// INSIGHTFLOW POC: CARD SORTING
// ═══════════════════════════════════════
function CardSortPOC() {
  const categories = [
    { name: "Health Metrics", color: C.blue, cards: ["Followers", "Subscribers", "Audience Growth", "Page Likes", "Net New Followers"] },
    { name: "Engagement", color: C.pink, cards: ["Likes", "Comments", "Shares", "Saves", "Avg. Engagement Rate"] },
    { name: "Reach & Traffic", color: C.purple, cards: ["Impressions", "Reach", "Profile Visits", "Website Clicks", "Link Clicks", "Get Directions"] },
    { name: "Alerts & Anomalies", color: C.yellow, cards: ["Sudden Drop Alert", "Viral Spike", "Unfollows Surge"] },
  ];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div style={{ fontSize: 10, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, opacity: 0.5, textAlign: "center" }}>
        Card Sorting — 14 Participants sorted 24 social media metric cards into natural groups
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap", justifyContent: "center" }}>
        {categories.map((cat, i) => (
          <button key={cat.name} onClick={() => setActive(i)}
            style={{
              padding: "8px 16px", background: active === i ? cat.color : C.white,
              border: BORDER, boxShadow: active === i ? SHADOW_LG : SHADOW,
              fontSize: 11, fontWeight: 900, fontFamily: BF,
              textTransform: "uppercase", letterSpacing: "0.04em", cursor: "pointer",
              transform: active === i ? "translate(-2px,-2px)" : "none", transition: "all 0.15s",
            }}>
            {cat.name} ({cat.cards.length})
          </button>
        ))}
      </div>
      <div style={{
        padding: 24, background: categories[active].color, border: BORDER,
        boxShadow: SHADOW, minHeight: 100, transition: "background 0.3s",
      }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {categories[active].cards.map((card, ci) => (
            <div key={card} style={{
              padding: "10px 18px", background: C.white, border: BORDER,
              boxShadow: "3px 3px 0 rgba(0,0,0,0.25)",
              transform: `rotate(${[-2, 1, -1, 2, -1, 0][ci % 6]}deg)`,
              fontSize: 12, fontWeight: 900, fontFamily: BF, cursor: "default",
            }}>
              {card}
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 11, fontWeight: 800, fontFamily: BF, opacity: 0.55 }}>
          {categories[active].cards.length} cards in this group • Agreed by {[12,11,10,13][active]}/14 participants
        </div>
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 3, height: 28, border: BORDER, overflow: "hidden" }}>
        {categories.map((cat, i) => (
          <div key={i} style={{
            flex: cat.cards.length, background: cat.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 8, fontWeight: 900, fontFamily: BF, borderRight: i < 3 ? `2px solid ${C.black}` : "none", cursor: "pointer",
          }} onClick={() => setActive(i)}>
            {Math.round((cat.cards.length / 19) * 100)}%
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// INSIGHTFLOW POC: SOCIAL MEDIA DASHBOARD
// ═══════════════════════════════════════
function DashboardPOC() {
  const [tab, setTab] = useState("overview");
  const [period, setPeriod] = useState("30D");

  const pdata = {
    "7D": {
      plat: [
        { id:"fb", name:"Facebook", icon:"f", bg:"#1877F2", followers:"1,682", trend:"+0.8%", eng:"3.9%", engT:"+0.2%", reach:"3.1K", reachT:"+4.1%", posts:6, fNum:1682, eNum:3.9, rNum:3.1 },
        { id:"tw", name:"Twitter", icon:"𝕏", bg:"#1DA1F2", followers:"8,629", trend:"+0.4%", eng:"2.5%", engT:"-0.1%", reach:"8.6K", reachT:"+2.3%", posts:16, fNum:8629, eNum:2.5, rNum:8.6 },
        { id:"yt", name:"YouTube", icon:"▶", bg:"#FF0000", followers:"13,428", trend:"+1.2%", eng:"5.8%", engT:"+0.3%", reach:"22.4K", reachT:"+8.7%", posts:3, fNum:13428, eNum:5.8, rNum:22.4 },
        { id:"li", name:"LinkedIn", icon:"in", bg:"#0A66C2", followers:"1,027", trend:"+0.6%", eng:"3.2%", engT:"-0.2%", reach:"1.4K", reachT:"+1.1%", posts:4, fNum:1027, eNum:3.2, rNum:1.4 },
        { id:"ig", name:"Instagram", icon:"📷", bg:"#E4405F", followers:"4,593", trend:"+1.1%", eng:"4.9%", engT:"+0.4%", reach:"5.7K", reachT:"+6.2%", posts:8, fNum:4593, eNum:4.9, rNum:5.7 },
      ],
      kpi: { f:"29,359", ft:"+0.8%", e:"4.1%", et:"+0.1%", r:"41.2K", rt:"+4.5%", p:"37", pt:"+5" },
      wid: [
        { id:"fb",label:"Facebook Followers",icon:"f",ib:"#1877F2",value:"1,682",trend:"+0.8%",type:"metric",size:"small" },
        { id:"tw",label:"Twitter Followers",icon:"𝕏",ib:"#1DA1F2",value:"8,629",trend:"+0.4%",type:"metric",size:"small" },
        { id:"yt",label:"YouTube Subscribers",icon:"▶",ib:"#FF0000",value:"13,428",trend:"+1.2%",type:"metric",size:"small" },
        { id:"fg",label:"Audience Growth",icon:"f",ib:"#1877F2",value:"1,540",sub:"7-day total",type:"chart",size:"small",bars:[220,240,260,250,280,310,290] },
        { id:"tg",label:"Follower Trend",icon:"𝕏",ib:"#1DA1F2",value:"412",sub:"7-day gain",type:"chart",size:"small",bars:[48,52,60,58,64,72,68] },
        { id:"yg",label:"Gained / Lost Subs",icon:"▶",ib:"#FF0000",value:"892",sub:"7-day net",type:"chart",size:"small",bars:[110,130,120,140,135,150,142] },
        { id:"li",label:"LinkedIn Followers",icon:"in",ib:"#0A66C2",value:"1,027",trend:"+0.6%",type:"metric",size:"small" },
        { id:"lc",label:"LinkedIn Clicks",icon:"in",ib:"#0A66C2",value:"214",trend:"+3.2%",type:"metric",size:"small" },
        { id:"ig",label:"Instagram Followers",icon:"📷",ib:"#E4405F",value:"4,593",trend:"+1.1%",type:"metric",size:"small" },
      ],
      dl: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
      maxDays: 7,
    },
    "30D": {
      plat: [
        { id:"fb", name:"Facebook", icon:"f", bg:"#1877F2", followers:"1,682", trend:"+3.2%", eng:"4.2%", engT:"+0.6%", reach:"12.4K", reachT:"+11.2%", posts:24, fNum:1682, eNum:4.2, rNum:12.4 },
        { id:"tw", name:"Twitter", icon:"𝕏", bg:"#1DA1F2", followers:"8,629", trend:"+1.8%", eng:"2.8%", engT:"+0.3%", reach:"34.1K", reachT:"+7.8%", posts:67, fNum:8629, eNum:2.8, rNum:34.1 },
        { id:"yt", name:"YouTube", icon:"▶", bg:"#FF0000", followers:"13,428", trend:"+5.1%", eng:"6.1%", engT:"+1.2%", reach:"89.2K", reachT:"+24.3%", posts:12, fNum:13428, eNum:6.1, rNum:89.2 },
        { id:"li", name:"LinkedIn", icon:"in", bg:"#0A66C2", followers:"1,027", trend:"+2.4%", eng:"3.6%", engT:"+0.4%", reach:"5.8K", reachT:"+5.6%", posts:18, fNum:1027, eNum:3.6, rNum:5.8 },
        { id:"ig", name:"Instagram", icon:"📷", bg:"#E4405F", followers:"4,593", trend:"+4.7%", eng:"5.3%", engT:"+0.9%", reach:"22.6K", reachT:"+15.1%", posts:31, fNum:4593, eNum:5.3, rNum:22.6 },
      ],
      kpi: { f:"29,359", ft:"+3.4%", e:"4.4%", et:"+0.6%", r:"164.1K", rt:"+12.3%", p:"152", pt:"+18" },
      wid: [
        { id:"fb",label:"Facebook Followers",icon:"f",ib:"#1877F2",value:"1,682",trend:"+3.2%",type:"metric",size:"small" },
        { id:"tw",label:"Twitter Followers",icon:"𝕏",ib:"#1DA1F2",value:"8,629",trend:"+1.8%",type:"metric",size:"small" },
        { id:"yt",label:"YouTube Subscribers",icon:"▶",ib:"#FF0000",value:"13,428",trend:"+5.1%",type:"metric",size:"small" },
        { id:"fg",label:"Audience Growth",icon:"f",ib:"#1877F2",value:"32,602",sub:"Organic + Paid",type:"chart",size:"small",bars:[1200,1400,1800,2100,1900,2300,2600,2200] },
        { id:"tg",label:"Follower Trend",icon:"𝕏",ib:"#1DA1F2",value:"1,655",sub:"30-day gain",type:"chart",size:"small",bars:[800,950,1100,900,1200,1400,1300,1655] },
        { id:"yg",label:"Gained / Lost Subs",icon:"▶",ib:"#FF0000",value:"3,543",sub:"Gained vs Lost",type:"chart",size:"small",bars:[40,60,50,80,70,90,60,100] },
        { id:"li",label:"LinkedIn Followers",icon:"in",ib:"#0A66C2",value:"1,027",trend:"+2.4%",type:"metric",size:"small" },
        { id:"lc",label:"LinkedIn Clicks",icon:"in",ib:"#0A66C2",value:"885",trend:"+6.1%",type:"metric",size:"small" },
        { id:"ig",label:"Instagram Followers",icon:"📷",ib:"#E4405F",value:"4,593",trend:"+4.7%",type:"metric",size:"small" },
      ],
      dl: ["May 3","","May 10","","May 17","","May 24",""],
      maxDays: 30,
    },
    "90D": {
      plat: [
        { id:"fb", name:"Facebook", icon:"f", bg:"#1877F2", followers:"1,682", trend:"+8.4%", eng:"4.0%", engT:"+1.1%", reach:"38.6K", reachT:"+28.4%", posts:71, fNum:1682, eNum:4.0, rNum:38.6 },
        { id:"tw", name:"Twitter", icon:"𝕏", bg:"#1DA1F2", followers:"8,629", trend:"+6.2%", eng:"3.1%", engT:"+0.7%", reach:"102.8K", reachT:"+22.1%", posts:198, fNum:8629, eNum:3.1, rNum:102.8 },
        { id:"yt", name:"YouTube", icon:"▶", bg:"#FF0000", followers:"13,428", trend:"+14.8%", eng:"5.9%", engT:"+2.1%", reach:"264.5K", reachT:"+62.3%", posts:34, fNum:13428, eNum:5.9, rNum:264.5 },
        { id:"li", name:"LinkedIn", icon:"in", bg:"#0A66C2", followers:"1,027", trend:"+7.1%", eng:"3.8%", engT:"+0.8%", reach:"17.2K", reachT:"+14.8%", posts:52, fNum:1027, eNum:3.8, rNum:17.2 },
        { id:"ig", name:"Instagram", icon:"📷", bg:"#E4405F", followers:"4,593", trend:"+12.6%", eng:"5.6%", engT:"+1.8%", reach:"68.4K", reachT:"+41.2%", posts:89, fNum:4593, eNum:5.6, rNum:68.4 },
      ],
      kpi: { f:"29,359", ft:"+9.8%", e:"4.5%", et:"+1.3%", r:"491.5K", rt:"+33.6%", p:"444", pt:"+62" },
      wid: [
        { id:"fb",label:"Facebook Followers",icon:"f",ib:"#1877F2",value:"1,682",trend:"+8.4%",type:"metric",size:"small" },
        { id:"tw",label:"Twitter Followers",icon:"𝕏",ib:"#1DA1F2",value:"8,629",trend:"+6.2%",type:"metric",size:"small" },
        { id:"yt",label:"YouTube Subscribers",icon:"▶",ib:"#FF0000",value:"13,428",trend:"+14.8%",type:"metric",size:"small" },
        { id:"fg",label:"Audience Growth",icon:"f",ib:"#1877F2",value:"94,210",sub:"90-day total",type:"chart",size:"small",bars:[800,950,1050,1150,1250,1350,1400,1500,1550,1620,1650,1680] },
        { id:"tg",label:"Follower Trend",icon:"𝕏",ib:"#1DA1F2",value:"4,820",sub:"90-day gain",type:"chart",size:"small",bars:[5000,5300,5600,5900,6300,6600,7000,7300,7600,8000,8300,8620] },
        { id:"yg",label:"Gained / Lost Subs",icon:"▶",ib:"#FF0000",value:"10,640",sub:"90-day net",type:"chart",size:"small",bars:[6200,7000,7800,8500,9200,9800,10400,11000,11700,12300,12900,13420] },
        { id:"li",label:"LinkedIn Followers",icon:"in",ib:"#0A66C2",value:"1,027",trend:"+7.1%",type:"metric",size:"small" },
        { id:"lc",label:"LinkedIn Clicks",icon:"in",ib:"#0A66C2",value:"2,640",trend:"+18.3%",type:"metric",size:"small" },
        { id:"ig",label:"Instagram Followers",icon:"📷",ib:"#E4405F",value:"4,593",trend:"+12.6%",type:"metric",size:"small" },
      ],
      dl: ["Mar","","Apr","","May","","Jun","","Jul","","Aug",""],
      maxDays: 90,
    },
  };
  const D = pdata[period];

  // ── Overview ──
  function OverviewPage() {
    const [hovP, setHovP] = useState(null);
    const [cm, setCm] = useState("followers");
    const mMax = { followers: Math.max(...D.plat.map(p=>p.fNum)), engagement: Math.max(...D.plat.map(p=>p.eNum)), reach: Math.max(...D.plat.map(p=>p.rNum)) };
    return (
      <div style={{ padding:16 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:10, marginBottom:16 }}>
          {[{l:"Total Followers",v:D.kpi.f,t:D.kpi.ft,i:"👥"},{l:"Avg Engagement",v:D.kpi.e,t:D.kpi.et,i:"❤️"},{l:"Total Reach",v:D.kpi.r,t:D.kpi.rt,i:"📡"},{l:`Posts (${period})`,v:D.kpi.p,t:D.kpi.pt,i:"📝"}].map((k,i)=>(
            <div key={i} style={{ padding:"16px 14px", background:C.white, borderRadius:10, border:"1px solid #E2E8F0" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}><span style={{ fontSize:10, fontWeight:600, color:"#94A3B8", fontFamily:SF }}>{k.l}</span><span style={{ fontSize:14 }}>{k.i}</span></div>
              <div style={{ fontSize:22, fontWeight:700, color:"#1E293B", fontFamily:SF }}>{k.v}</div>
              <span style={{ fontSize:11, fontWeight:600, fontFamily:SF, color:"#10B981", background:"#ECFDF5", padding:"2px 6px", borderRadius:4, marginTop:4, display:"inline-block" }}>{k.t}</span>
            </div>
          ))}
        </div>
        <div style={{ fontSize:12, fontWeight:700, color:"#334155", fontFamily:SF, marginBottom:10 }}>Platform Overview <span style={{ fontWeight:400, color:"#94A3B8" }}>· {period}</span></div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:10, marginBottom:16 }}>
          {D.plat.map(p=>(
            <div key={p.id} onMouseEnter={()=>setHovP(p.id)} onMouseLeave={()=>setHovP(null)} style={{ padding:"16px 14px", background:C.white, borderRadius:10, border:`1px solid ${hovP===p.id?p.bg:"#E2E8F0"}`, boxShadow:hovP===p.id?`0 4px 16px ${p.bg}22`:"0 1px 3px rgba(0,0,0,0.04)", transition:"all 0.2s", cursor:"pointer" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                <div style={{ width:28, height:28, borderRadius:7, background:p.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:"#fff", fontFamily:SF }}>{p.icon}</div>
                <span style={{ fontSize:13, fontWeight:700, color:"#334155", fontFamily:SF }}>{p.name}</span>
              </div>
              <div style={{ fontSize:24, fontWeight:700, color:"#1E293B", fontFamily:SF }}>{p.followers}</div>
              <div style={{ fontSize:10, color:"#94A3B8", fontFamily:SF }}>Followers</div>
              <div style={{ display:"flex", gap:12, marginTop:10, paddingTop:10, borderTop:"1px solid #F1F5F9" }}>
                <div><div style={{ fontSize:13, fontWeight:700, color:"#334155", fontFamily:SF }}>{p.eng}</div><div style={{ fontSize:9, color:"#94A3B8", fontFamily:SF }}>Engage</div></div>
                <div><div style={{ fontSize:13, fontWeight:700, color:"#334155", fontFamily:SF }}>{p.reach}</div><div style={{ fontSize:9, color:"#94A3B8", fontFamily:SF }}>Reach</div></div>
                <div style={{ marginLeft:"auto" }}><span style={{ fontSize:11, fontWeight:600, fontFamily:SF, color:p.trend.startsWith("-")?"#EF4444":"#10B981", background:p.trend.startsWith("-")?"#FEF2F2":"#ECFDF5", padding:"2px 6px", borderRadius:4 }}>{p.trend}</span></div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding:"16px 18px", background:C.white, borderRadius:10, border:"1px solid #E2E8F0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <span style={{ fontSize:12, fontWeight:700, color:"#334155", fontFamily:SF }}>Cross-Platform Growth <span style={{ fontWeight:400, color:"#94A3B8" }}>· {period}</span></span>
            <div style={{ display:"flex", gap:4 }}>
              {["followers","engagement","reach"].map(m=>(
                <div key={m} onClick={()=>setCm(m)} style={{ padding:"3px 10px", borderRadius:4, cursor:"pointer", background:cm===m?"#E0F2FE":"transparent", border:`1px solid ${cm===m?"#7DD3FC":"#E2E8F0"}`, fontSize:10, fontWeight:600, fontFamily:SF, color:cm===m?"#0369A1":"#94A3B8", transition:"all 0.15s", textTransform:"capitalize" }}>{m}</div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:12, height:110 }}>
            {D.plat.map(p=>{
              const val = cm==="followers"?p.fNum:cm==="engagement"?p.eNum:p.rNum;
              const mx = mMax[cm];
              const disp = cm==="followers"?p.followers:cm==="engagement"?p.eng:p.reach;
              return (
                <div key={p.id} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <span style={{ fontSize:9, fontWeight:700, color:"#64748B", fontFamily:SF }}>{disp}</span>
                  <div style={{ width:"100%", height:`${Math.min((val/mx)*85,100)}%`, background:p.bg, borderRadius:"4px 4px 0 0", transition:"height 0.4s ease", minHeight:8 }} />
                  <div style={{ width:20, height:20, borderRadius:4, background:p.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:"#fff", fontFamily:SF }}>{p.icon}</div>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign:"center", marginTop:8, fontSize:9, color:"#CBD5E1", fontFamily:SF }}>Showing {cm} for last {period==="7D"?"7 days":period==="30D"?"30 days":"90 days"}</div>
        </div>
      </div>
    );
  }

  // ── Dashboard ──
  function DashPage() {
    const [widgets, setWidgets] = useState(D.wid);
    const [dragId, setDragId] = useState(null);
    const [hovId, setHovId] = useState(null);
    const [cfgId, setCfgId] = useState(null);
    const prevP = useRef(period);
    useEffect(()=>{ if(prevP.current!==period){setWidgets(pdata[period].wid);prevP.current=period;} },[period]);
    const drop=(tid)=>{if(!dragId||dragId===tid)return;const ws=[...widgets];const di=ws.findIndex(w=>w.id===dragId);const ti=ws.findIndex(w=>w.id===tid);const[m]=ws.splice(di,1);ws.splice(ti,0,m);setWidgets(ws);setDragId(null);};
    const cycle=(id)=>setWidgets(ws=>ws.map(w=>w.id===id?{...w,size:w.size==="small"?"medium":w.size==="medium"?"wide":"small"}:w));
    return (
      <div style={{ padding:12 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10, padding:"0 4px" }}>
          <span style={{ fontSize:10, fontWeight:600, color:"#94A3B8", fontFamily:SF }}>Drag to reorder · ⊞ Resize · ⚙ Configure · Period: {period}</span>
          <div style={{ display:"flex", gap:4 }}>
            <div style={{ padding:"3px 10px", borderRadius:4, background:"#ECFDF5", border:"1px solid #A7F3D0", fontSize:10, fontWeight:600, fontFamily:SF, color:"#059669", cursor:"pointer" }}>+ Add Widget</div>
            <div style={{ padding:"3px 10px", borderRadius:4, background:"#F1F5F9", border:"1px solid #E2E8F0", fontSize:10, fontWeight:600, fontFamily:SF, color:"#64748B", cursor:"pointer" }}>Save Layout</div>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:10 }}>
          {widgets.map(w=>{
            const sp=w.size==="wide"?3:w.size==="medium"?2:1; const iH=hovId===w.id; const iD=dragId===w.id;
            return(
              <div key={w.id} draggable onDragStart={()=>setDragId(w.id)} onDragOver={e=>e.preventDefault()} onDrop={()=>drop(w.id)} onMouseEnter={()=>setHovId(w.id)} onMouseLeave={()=>setHovId(null)}
                style={{ gridColumn:`span ${sp}`, padding:"16px 18px", background:C.white, borderRadius:10, border:iD?`2px dashed ${C.blue}`:`1px solid ${iH?"#CBD5E1":"#E2E8F0"}`, boxShadow:iD?"none":iH?"0 4px 12px rgba(0,0,0,0.08)":"0 1px 3px rgba(0,0,0,0.04)", cursor:"grab", position:"relative", transition:"all 0.15s", opacity:iD?0.5:1, minHeight:w.type==="chart"?160:90 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:22, height:22, borderRadius:5, background:w.ib, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#fff", fontFamily:SF }}>{w.icon}</div>
                    <span style={{ fontSize:12, fontWeight:600, color:"#64748B", fontFamily:SF }}>{w.label}</span>
                  </div>
                  <div style={{ display:"flex", gap:3, opacity:iH?1:0, transition:"opacity 0.15s" }}>
                    <button onClick={e=>{e.stopPropagation();cycle(w.id)}} style={{ width:22,height:22,borderRadius:4,background:"#F1F5F9",border:"1px solid #E2E8F0",color:"#64748B",fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:SF }}>⊞</button>
                    <button onClick={e=>{e.stopPropagation();setCfgId(cfgId===w.id?null:w.id)}} style={{ width:22,height:22,borderRadius:4,background:"#F1F5F9",border:"1px solid #E2E8F0",color:"#64748B",fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>⚙</button>
                  </div>
                </div>
                {w.type==="metric"&&<div><div style={{ fontSize:sp>=2?32:26,fontWeight:700,color:"#1E293B",fontFamily:SF }}>{w.value}</div>{w.trend&&<span style={{ fontSize:12,fontWeight:600,fontFamily:SF,color:w.trend.startsWith("-")?"#EF4444":"#10B981",background:w.trend.startsWith("-")?"#FEF2F2":"#ECFDF5",padding:"2px 8px",borderRadius:4,marginTop:6,display:"inline-block" }}>{w.trend}</span>}</div>}
                {w.type==="chart"&&<div><div style={{ display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8 }}><div style={{ fontSize:20,fontWeight:700,color:"#1E293B",fontFamily:SF }}>{w.value}</div>{w.sub&&<span style={{ fontSize:10,color:"#94A3B8",fontFamily:SF }}>{w.sub}</span>}</div>
                  <div style={{ display:"flex",alignItems:"flex-end",gap:4,height:70 }}>{w.bars.map((h,i)=>{const mx=Math.max(...w.bars);return (<div key={i} style={{ flex:1,height:`${(h/mx)*100}%`,background:w.ib,opacity:0.7+(i/w.bars.length)*0.3,borderRadius:"3px 3px 0 0",transition:"height 0.3s" }}/>);})}</div>
                  <div style={{ display:"flex",justifyContent:"space-between",marginTop:4 }}>{D.dl.map((l,i)=><span key={i} style={{ fontSize:8,color:"#94A3B8",fontFamily:SF,flex:1,textAlign:"center" }}>{l}</span>)}</div>
                </div>}
                {cfgId===w.id&&<div style={{ position:"absolute",top:"100%",left:0,right:0,zIndex:10,padding:14,background:C.white,border:`2px solid ${C.blue}`,borderRadius:"0 0 10px 10px",boxShadow:"0 8px 24px rgba(0,0,0,0.12)" }}>
                  <div style={{ fontSize:10,fontWeight:700,color:C.blue,fontFamily:SF,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10 }}>Widget Config</div>
                  {[{l:"Metric",v:w.label.split(" ").pop()},{l:"Platform",v:w.label.split(" ")[0]},{l:"Size",v:w.size},{l:"Period",v:period}].map(o=><div key={o.l} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"4px 0" }}><span style={{ fontSize:11,color:"#64748B",fontFamily:SF }}>{o.l}</span><div style={{ padding:"3px 10px",background:"#F1F5F9",border:"1px solid #E2E8F0",borderRadius:4,fontSize:10,color:"#334155",fontFamily:SF,fontWeight:600 }}>{o.v}</div></div>)}
                </div>}
                <div style={{ position:"absolute",bottom:4,right:8,fontSize:8,color:"#CBD5E1",fontFamily:SF,fontWeight:600,textTransform:"uppercase" }}>{w.size}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Activity ──
  function ActPage() {
    const [flt, setFlt] = useState("all");
    const acts = [
      { id:1,type:"spike",icon:"📷",bg:"#E4405F",title:"Instagram spike detected",desc:"Followers grew by 312 in 24h — 4.2x normal rate. Reel went viral (48K views).",time:"2 hours ago",dA:0,sev:"high" },
      { id:2,type:"milestone",icon:"▶",bg:"#FF0000",title:"YouTube hit 13K subscribers",desc:"Crossed 13,000 milestone. On track for 15K within 6 weeks.",time:"5 hours ago",dA:0,sev:"success" },
      { id:3,type:"drop",icon:"f",bg:"#1877F2",title:"Facebook engagement dropped 18%",desc:"Avg engagement fell from 5.1% to 4.2%. Coincides with algorithm change.",time:"1 day ago",dA:1,sev:"warning" },
      { id:4,type:"post",icon:"𝕏",bg:"#1DA1F2",title:"Top performing tweet",desc:"\"Product roadmap 🚀\" — 1,247 likes, 389 retweets, 12.4% engagement.",time:"1 day ago",dA:1,sev:"info" },
      { id:5,type:"drop",icon:"in",bg:"#0A66C2",title:"LinkedIn clicks declining",desc:"Website clicks down 23% WoW. CTR dropped from 2.1% to 1.6%.",time:"2 days ago",dA:2,sev:"warning" },
      { id:6,type:"milestone",icon:"📷",bg:"#E4405F",title:"Instagram reached 4.5K",desc:"Carousels avg 6.8% engagement vs 3.2% for single images.",time:"3 days ago",dA:3,sev:"success" },
      { id:7,type:"spike",icon:"▶",bg:"#FF0000",title:"YouTube watch time +340%",desc:"Tutorial hit recommended. 89K views, 2,100 new subs from one video.",time:"4 days ago",dA:4,sev:"high" },
      { id:8,type:"post",icon:"f",bg:"#1877F2",title:"Facebook campaign report",desc:"$420 spent, 3,200 followers, 18K impressions. CPA: $0.13/follower.",time:"5 days ago",dA:5,sev:"info" },
      { id:9,type:"milestone",icon:"𝕏",bg:"#1DA1F2",title:"Twitter crossed 8.5K",desc:"Thread strategy working. Top thread: 4.2K impressions.",time:"8 days ago",dA:8,sev:"success" },
      { id:10,type:"drop",icon:"📷",bg:"#E4405F",title:"Instagram reach down after update",desc:"Story reach down 31%. Consider shifting to more Reels.",time:"12 days ago",dA:12,sev:"warning" },
      { id:11,type:"spike",icon:"in",bg:"#0A66C2",title:"LinkedIn post went viral",desc:"Industry report: 12K impressions, 340 engagements, 89 profile visits.",time:"18 days ago",dA:18,sev:"high" },
      { id:12,type:"post",icon:"▶",bg:"#FF0000",title:"YouTube shorts experiment",desc:"5 shorts: avg 4.2K views each. 3x better CTR than long-form.",time:"25 days ago",dA:25,sev:"info" },
      { id:13,type:"milestone",icon:"f",bg:"#1877F2",title:"Facebook hit 1.5K followers",desc:"Paid campaign contributed 60% of growth.",time:"45 days ago",dA:45,sev:"success" },
      { id:14,type:"drop",icon:"𝕏",bg:"#1DA1F2",title:"Twitter impressions down 28%",desc:"API changes affected external link tweets most.",time:"60 days ago",dA:60,sev:"warning" },
      { id:15,type:"spike",icon:"▶",bg:"#FF0000",title:"YouTube collab surge",desc:"Collab video: 142K views, 3,800 new subscribers in one week.",time:"72 days ago",dA:72,sev:"high" },
    ];
    const ranged = acts.filter(a=>a.dA<=D.maxDays);
    const shown = flt==="all"?ranged:ranged.filter(a=>a.type===flt);
    const sc = { high:{bg:"#FEF2F2",b:"#FECACA",t:"#DC2626",l:"SPIKE"},warning:{bg:"#FFFBEB",b:"#FDE68A",t:"#D97706",l:"DROP"},success:{bg:"#ECFDF5",b:"#A7F3D0",t:"#059669",l:"MILESTONE"},info:{bg:"#EFF6FF",b:"#BFDBFE",t:"#2563EB",l:"UPDATE"} };
    return (
      <div style={{ padding:16 }}>
        <div style={{ display:"flex", gap:6, marginBottom:16, flexWrap:"wrap" }}>
          {[{id:"all",l:"All",c:ranged.length},{id:"spike",l:"Spikes",c:ranged.filter(a=>a.type==="spike").length},{id:"drop",l:"Drops",c:ranged.filter(a=>a.type==="drop").length},{id:"milestone",l:"Milestones",c:ranged.filter(a=>a.type==="milestone").length},{id:"post",l:"Posts",c:ranged.filter(a=>a.type==="post").length}].map(f=>(
            <button key={f.id} onClick={()=>setFlt(f.id)} style={{ padding:"5px 14px",borderRadius:6,fontFamily:SF,fontSize:11,fontWeight:600,cursor:"pointer",background:flt===f.id?"#E0F2FE":C.white,border:`1px solid ${flt===f.id?"#7DD3FC":"#E2E8F0"}`,color:flt===f.id?"#0369A1":"#64748B" }}>{f.l} ({f.c})</button>
          ))}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {shown.length===0&&<div style={{ padding:32,textAlign:"center",color:"#94A3B8",fontFamily:SF,fontSize:13 }}>No {flt} activities in last {period==="7D"?"7 days":period==="30D"?"30 days":"90 days"}.</div>}
          {shown.map(a=>{const s=sc[a.sev];return(
            <div key={a.id} style={{ padding:"14px 16px",background:C.white,borderRadius:10,border:"1px solid #E2E8F0",display:"flex",gap:14,alignItems:"flex-start" }}>
              <div style={{ width:36,height:36,borderRadius:8,background:a.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:800,color:"#fff",fontFamily:SF,flexShrink:0 }}>{a.icon}</div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,marginBottom:4 }}>
                  <span style={{ fontSize:13,fontWeight:700,color:"#1E293B",fontFamily:SF }}>{a.title}</span>
                  <span style={{ fontSize:9,fontWeight:700,fontFamily:SF,color:s.t,background:s.bg,border:`1px solid ${s.b}`,padding:"2px 8px",borderRadius:4,flexShrink:0 }}>{s.l}</span>
                </div>
                <p style={{ fontSize:12,color:"#64748B",fontFamily:SF,lineHeight:1.55,margin:0 }}>{a.desc}</p>
                <span style={{ fontSize:10,color:"#94A3B8",fontFamily:SF,marginTop:6,display:"inline-block" }}>{a.time}</span>
              </div>
            </div>
          );})}
        </div>
        <div style={{ marginTop:16,padding:"10px 16px",background:C.white,borderRadius:10,border:"1px solid #E2E8F0",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <span style={{ fontSize:11,color:"#94A3B8",fontFamily:SF }}>{shown.length} of {ranged.length} activities · Last {period==="7D"?"7 days":period==="30D"?"30 days":"90 days"}</span>
          <div style={{ display:"flex",gap:10 }}>{Object.entries(sc).map(([k,v])=><div key={k} style={{ display:"flex",alignItems:"center",gap:4 }}><div style={{ width:8,height:8,borderRadius:2,background:v.t }}/><span style={{ fontSize:9,color:"#94A3B8",fontFamily:SF }}>{v.l}</span></div>)}</div>
        </div>
      </div>
    );
  }

  // ── Shell ──
  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8 }}>
        <div style={{ fontSize:10,fontWeight:900,fontFamily:BF,textTransform:"uppercase",letterSpacing:"0.1em",opacity:0.5 }}>Full Prototype — 3 pages, period-reactive data</div>
        <div style={{ padding:"4px 12px",background:C.lime,border:`2px solid ${C.black}`,fontSize:9,fontWeight:900,fontFamily:BF,textTransform:"uppercase" }}>INTERACTIVE</div>
      </div>
      <div style={{ background:"#F0F4F8",border:BORDER_THICK,boxShadow:SHADOW_XL,overflow:"hidden" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 20px",background:C.white,borderBottom:`2px solid ${C.grayLight}`,flexWrap:"wrap",gap:8 }}>
          <div style={{ display:"flex",alignItems:"center",gap:12 }}>
            <div style={{ width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#4ECDC4,#2AB7A9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff",fontFamily:SF }}>IF</div>
            <div><div style={{ fontSize:15,fontWeight:800,color:"#334155",fontFamily:SF }}>InsightFlow</div><div style={{ fontSize:9,color:"#94A3B8",fontFamily:SF }}>Social Media Analytics</div></div>
          </div>
          <div style={{ display:"flex",gap:4 }}>
            {["Overview","Dashboard","Activity"].map(t=><button key={t} onClick={()=>setTab(t.toLowerCase())} style={{ padding:"6px 16px",borderRadius:6,fontFamily:SF,fontSize:12,fontWeight:600,cursor:"pointer",background:tab===t.toLowerCase()?"#E0F2FE":"transparent",border:`1px solid ${tab===t.toLowerCase()?"#7DD3FC":"#E2E8F0"}`,color:tab===t.toLowerCase()?"#0369A1":"#64748B",transition:"all 0.15s" }}>{t}</button>)}
          </div>
          <div style={{ display:"flex",gap:4 }}>
            {["7D","30D","90D"].map(t=><div key={t} onClick={()=>setPeriod(t)} style={{ padding:"4px 10px",borderRadius:4,cursor:"pointer",background:period===t?"#334155":"transparent",border:`1px solid ${period===t?"#334155":"#E2E8F0"}`,fontSize:10,fontWeight:600,fontFamily:SF,color:period===t?"#fff":"#94A3B8",transition:"all 0.15s" }}>{t}</div>)}
          </div>
        </div>
        <div style={{ minHeight:400 }}>
          {tab==="overview"&&<OverviewPage />}
          {tab==="dashboard"&&<DashPage />}
          {tab==="activity"&&<ActPage />}
        </div>
        <div style={{ padding:"8px 20px",borderTop:`1px solid ${C.grayLight}`,display:"flex",justifyContent:"space-between",background:C.white }}>
          <span style={{ fontSize:10,color:"#94A3B8",fontFamily:SF }}>Last updated: 2 min ago · Auto-refresh: 30s</span>
          <span style={{ fontSize:10,color:"#94A3B8",fontFamily:SF }}>Period: {period} · View: {tab.charAt(0).toUpperCase()+tab.slice(1)}</span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// MINDPATH POCs
// ═══════════════════════════════════════

function MindPathResearch() {
  const [activeTab, setActiveTab] = useState("stats");
  const stats = [
    { icon:"🏥", label:"Hospitals Studied", val:"2", sub:"Large public, 500+ beds each" },
    { icon:"👤", label:"Patients Shadowed", val:"26", sub:"Across OPD, psychiatry, emergency" },
    { icon:"🩺", label:"Staff Interviewed", val:"14", sub:"Doctors, nurses, admins, counselors" },
    { icon:"📋", label:"Usability Issues Found", val:"34", sub:"Across registration → discharge" },
  ];
  const findings = [
    { stat:"41%", label:"visited wrong dept at least once", color:C.pink, bar:41 },
    { stat:"12 min", label:"avg wayfinding time (6-floor hospital)", color:C.purple, bar:60 },
    { stat:"78%", label:"with anxiety signs were never screened", color:"#EF4444", bar:78 },
    { stat:"63%", label:"didn't know their queue position", color:C.orange, bar:63 },
    { stat:"89%", label:"said navigation stress worsened anxiety", color:C.pink, bar:89 },
  ];
  const quotes = [
    { text:"I walked 10 minutes to radiology only to learn my appointment was in the other building.", who:"Patient, age 54", emoji:"😓" },
    { text:"Nobody asks how you're doing mentally. They just hand you forms and point to a chair.", who:"Patient, age 31", emoji:"😔" },
    { text:"We know patients are anxious but we don't have time or tools to screen everyone.", who:"OPD Nurse, 8 yrs experience", emoji:"🩺" },
    { text:"The token system is a mess — patients miss their turn because they went to find a bathroom.", who:"Registration Desk Admin", emoji:"📋" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center" }}>
        {[{id:"stats",l:"Research Stats"},{id:"findings",l:"Key Findings"},{id:"quotes",l:"User Quotes"}].map(t=>(
          <button key={t.id} onClick={()=>setActiveTab(t.id)} style={{ padding:"7px 16px", background:activeTab===t.id?C.pink:C.white, border:BORDER, boxShadow:activeTab===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:activeTab===t.id?C.white:C.black, transition:"all 0.15s", transform:activeTab===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>

      {activeTab==="stats" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:12 }}>
          {stats.map((s,i)=>(
            <div key={i} style={{ padding:"20px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, transform:`rotate(${[-1,0.5,-0.5,1][i]}deg)` }}>
              <div style={{ fontSize:28, marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontSize:32, fontWeight:900, fontFamily:BF, color:C.black }}>{s.val}</div>
              <div style={{ fontSize:12, fontWeight:800, fontFamily:BF, marginTop:2 }}>{s.label}</div>
              <div style={{ fontSize:10, fontWeight:600, fontFamily:BF, color:C.gray, marginTop:4 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab==="findings" && (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {findings.map((f,i)=>(
            <div key={i} style={{ padding:"14px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, display:"flex", alignItems:"center", gap:16 }}>
              <div style={{ fontSize:28, fontWeight:900, fontFamily:BF, color:f.color, minWidth:80, textAlign:"center" }}>{f.stat}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:700, fontFamily:BF, marginBottom:8 }}>{f.label}</div>
                <div style={{ height:12, background:C.cream, border:`2px solid ${C.black}`, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${f.bar}%`, background:f.color, transition:"width 0.6s ease" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab==="quotes" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:12 }}>
          {quotes.map((q,i)=>(
            <div key={i} style={{ padding:"18px", background:[C.pinkLight,C.yellowLight,C.blueLight,C.purpleLight][i], border:BORDER, boxShadow:SHADOW, transform:`rotate(${[-1.5,1,-1,1.5][i]}deg)` }}>
              <div style={{ fontSize:24, marginBottom:8 }}>{q.emoji}</div>
              <div style={{ fontSize:12, fontWeight:700, fontFamily:BF, lineHeight:1.6, fontStyle:"italic" }}>"{q.text}"</div>
              <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, color:C.gray, marginTop:10, textTransform:"uppercase", letterSpacing:"0.04em" }}>— {q.who}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MindPathQuestionnaires() {
  const [group, setGroup] = useState("patients");

  const questionnaires = {
    patients: {
      label: "Patient Questionnaire",
      icon: "👤",
      color: C.pink,
      respondents: "26 patients across OPD, psychiatry & emergency",
      intro: "Administered during waiting periods via 1-on-1 interviews. Questions designed to surface emotional state, navigation pain points, and comfort with digital tools — without feeling clinical.",
      sections: [
        {
          heading: "Hospital Experience & Navigation",
          questions: [
            { q: "How did you find your way to this department today?", type: "Open-ended", why: "Reveals natural wayfinding behavior — do they ask staff, follow signs, or wander?" },
            { q: "Did you visit the wrong department or floor before arriving here?", type: "Yes / No + follow-up", why: "Quantifies navigation failure rate (41% said yes)" },
            { q: "On a scale of 1–5, how stressful was finding your way through the hospital?", type: "Likert scale", why: "Correlates navigation difficulty with stress levels" },
            { q: "How long did it take you from entering the hospital to reaching this waiting area?", type: "Time estimate", why: "Measures wayfinding time baseline (avg was 12 min)" },
            { q: "What would have helped you navigate more easily?", type: "Open-ended", why: "Surfaces desired solutions — maps, signage, digital tools, human guides" },
          ],
        },
        {
          heading: "Waiting & Queue Experience",
          questions: [
            { q: "Do you know your current position in the queue right now?", type: "Yes / No", why: "63% didn't know — validates queue visibility problem" },
            { q: "How long have you been waiting, and how long do you expect to wait?", type: "Time estimate", why: "Gap between actual and expected wait reveals frustration triggers" },
            { q: "Have you ever missed your turn because you stepped away from the waiting area?", type: "Yes / No + story", why: "Validates need for mobile notifications" },
            { q: "Would you feel comfortable waiting in the cafeteria if you were notified before your turn?", type: "Yes / No", why: "Tests 'freedom to roam' concept acceptance" },
          ],
        },
        {
          heading: "Emotional Wellbeing & Mental Health",
          questions: [
            { q: "How are you feeling right now, emotionally? (Use your own words)", type: "Open-ended", why: "Non-clinical entry point — captures raw emotional state without scales" },
            { q: "Has anyone at the hospital asked about your emotional or mental wellbeing today?", type: "Yes / No", why: "78% said no — validates the screening gap" },
            { q: "If a screen gently asked 'How are you feeling today?' with emoji options, would you respond honestly?", type: "Yes / No + why", why: "Tests acceptance of the gentle screening concept" },
            { q: "Would you prefer a private screen (on your phone) or a kiosk for sharing how you feel?", type: "Choice", why: "Determines touchpoint preference for sensitive content" },
            { q: "If the system suggested a free counselor available in this hospital, would you consider visiting?", type: "Yes / No", why: "Tests willingness to act on screening results" },
          ],
        },
        {
          heading: "Digital Comfort & Accessibility",
          questions: [
            { q: "Do you use a smartphone regularly?", type: "Yes / No + frequency", why: "Segments users for mobile vs. kiosk-first experience" },
            { q: "What language are you most comfortable reading?", type: "Open choice", why: "Multi-language support planning — Hindi, English, regional" },
            { q: "Would you prefer voice instructions over reading text on a screen?", type: "Yes / No", why: "Accessibility planning for low-literacy and visually impaired users" },
          ],
        },
      ],
    },
    doctors: {
      label: "Doctor / Clinical Staff",
      icon: "🩺",
      color: C.blue,
      respondents: "8 doctors & 4 nurses across psychiatry, OPD & emergency",
      intro: "Semi-structured interviews conducted during breaks and shift changes. Focused on understanding clinical workflows, mental health screening gaps, and how patient data flows (or doesn't) between touchpoints.",
      sections: [
        {
          heading: "Mental Health Screening Practices",
          questions: [
            { q: "Do you currently screen OPD patients for anxiety or depression? If yes, how?", type: "Open-ended", why: "Reveals current screening methods (if any) and their limitations" },
            { q: "What percentage of your patients do you suspect have undiagnosed anxiety or depression?", type: "Estimate", why: "Clinicians estimated 30-40% — far higher than those actually screened" },
            { q: "Are you familiar with PHQ-9 and GAD-7? Do you use them in practice?", type: "Yes / No + context", why: "Validates tool awareness vs. actual adoption" },
            { q: "What stops you from screening every patient? (Time? Tools? Training?)", type: "Open-ended", why: "Surfaces barriers — 'not enough time' was #1 response" },
            { q: "If patients arrived with a pre-completed wellness score, would you find that useful?", type: "Yes / No + how", why: "Tests value of pre-screening data in clinical workflow" },
          ],
        },
        {
          heading: "Patient Communication & Handoff",
          questions: [
            { q: "How do you currently receive information about a patient before consultation?", type: "Open-ended", why: "Maps existing data flow — mostly paper files with minimal context" },
            { q: "Have you encountered patients in crisis (suicidal ideation, panic attacks) without prior warning?", type: "Yes / No + frequency", why: "Validates need for crisis pre-detection and alert system" },
            { q: "Would you like to receive a discreet alert if a patient's screening suggests high risk?", type: "Yes / No + concerns", why: "Tests crisis flow acceptance from clinician side" },
            { q: "How do you refer patients to mental health services? What's the current process?", type: "Process description", why: "Maps referral friction — often informal, no tracking" },
          ],
        },
        {
          heading: "Wayfinding & Operational Pain Points",
          questions: [
            { q: "How often do patients arrive late to your department because they got lost?", type: "Frequency", why: "Clinicians reported 3-5 late arrivals per day due to navigation" },
            { q: "Do patients frequently ask your staff for directions?", type: "Yes / No + impact", why: "Nurse time consumed by non-clinical tasks" },
            { q: "What information would help you manage your patient queue more effectively?", type: "Open-ended", why: "Surfaces desired dashboard features for clinical staff" },
          ],
        },
      ],
    },
    stakeholders: {
      label: "Hospital Administrators",
      icon: "🏥",
      color: C.purple,
      respondents: "2 hospital directors, 3 department heads, 1 IT systems manager",
      intro: "Formal interviews with decision-makers responsible for hospital operations, infrastructure, and patient satisfaction metrics. Focused on systemic bottlenecks, technology constraints, and institutional willingness to adopt patient-facing digital tools.",
      sections: [
        {
          heading: "Operational Challenges",
          questions: [
            { q: "What are the top 3 patient complaints your hospital receives?", type: "Ranked list", why: "Validates problem priority — wait times, getting lost, rude staff were top 3" },
            { q: "How does your hospital currently manage OPD queues and token systems?", type: "Process description", why: "Maps existing infrastructure — mostly manual token counters" },
            { q: "What is the average patient wait time in your busiest OPD department?", type: "Data point", why: "Baseline metric — ranged from 35 min to 2+ hours" },
            { q: "Have you attempted digital wayfinding or queue management before? What happened?", type: "Open-ended", why: "Reveals past failures and institutional lessons learned" },
          ],
        },
        {
          heading: "Mental Health & Patient Wellbeing",
          questions: [
            { q: "Does your hospital have a mental health screening protocol for non-psychiatric patients?", type: "Yes / No + details", why: "Neither hospital had one — confirms the universal gap" },
            { q: "If a tool identified at-risk patients during OPD visits, how would your staff respond?", type: "Scenario-based", why: "Tests institutional readiness for crisis referral workflows" },
            { q: "What concerns would you have about implementing mental health screening at kiosks?", type: "Open-ended", why: "Surfaces privacy, liability, and stigma concerns from admin perspective" },
            { q: "Would you allocate on-site counselor time for walk-in referrals from a screening tool?", type: "Yes / No + conditions", why: "Tests resource commitment willingness" },
          ],
        },
        {
          heading: "Technology & Infrastructure",
          questions: [
            { q: "What patient-facing technology does your hospital currently use? (Kiosks, apps, digital signage)", type: "Inventory", why: "Maps existing tech landscape for integration planning" },
            { q: "What hospital management system (HMS) do you use, and does it have API access?", type: "Technical detail", why: "Critical for queue and wayfinding data integration" },
            { q: "What is your budget range for patient experience improvement initiatives?", type: "Range", why: "Informs pricing and deployment model" },
            { q: "Who would be the decision-maker for approving a tool like this?", type: "Stakeholder mapping", why: "Identifies buy-in chain for implementation" },
            { q: "What would success look like for you in the first 6 months of deployment?", type: "Open-ended", why: "Aligns product metrics with institutional goals" },
          ],
        },
      ],
    },
  };

  const Q = questionnaires[group];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {Object.entries(questionnaires).map(([k,v])=>(
          <button key={k} onClick={()=>setGroup(k)} style={{ padding:"8px 18px", background:group===k?v.color:C.white, border:BORDER, boxShadow:group===k?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:group===k?C.white:C.black, transition:"all 0.15s", transform:group===k?"translate(-2px,-2px)":"none" }}>
            {v.icon} {v.label}
          </button>
        ))}
      </div>

      {/* Respondent info */}
      <div style={{ padding:"14px 20px", background:Q.color, border:BORDER, boxShadow:SHADOW, marginBottom:16 }}>
        <div style={{ fontSize:13, fontWeight:900, fontFamily:BF, color:C.white }}>{Q.respondents}</div>
        <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:"rgba(255,255,255,0.75)", marginTop:6, lineHeight:1.6 }}>{Q.intro}</div>
      </div>

      {/* Question sections */}
      <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
        {Q.sections.map((sec,si)=>(
          <div key={si}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
              <div style={{ padding:"4px 12px", background:C.yellow, border:`2px solid ${C.black}`, fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase" }}>Section {si+1}</div>
              <div style={{ fontSize:14, fontWeight:900, fontFamily:BF }}>{sec.heading}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {sec.questions.map((q,qi)=>(
                <div key={qi} style={{ padding:"14px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, borderLeft:`6px solid ${Q.color}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12, marginBottom:8 }}>
                    <div style={{ display:"flex", alignItems:"flex-start", gap:10, flex:1 }}>
                      <div style={{ width:24, height:24, background:Q.color, border:`2px solid ${C.black}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, fontFamily:BF, color:C.white, flexShrink:0 }}>
                        {qi+1}
                      </div>
                      <div style={{ fontSize:13, fontWeight:700, fontFamily:BF, lineHeight:1.5, color:C.black }}>{q.q}</div>
                    </div>
                    <div style={{ padding:"3px 10px", background:C.cream, border:`2px solid ${C.black}`, fontSize:9, fontWeight:900, fontFamily:BF, textTransform:"uppercase", flexShrink:0, whiteSpace:"nowrap" }}>{q.type}</div>
                  </div>
                  <div style={{ marginLeft:34, padding:"8px 12px", background:C.cream, borderLeft:`3px solid ${C.gray}`, fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.55, fontStyle:"italic" }}>
                    Why: {q.why}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary bar */}
      <div style={{ marginTop:16, padding:"12px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
        <span style={{ fontSize:11, fontWeight:800, fontFamily:BF, color:C.gray }}>
          {Q.sections.reduce((a,s)=>a+s.questions.length,0)} questions across {Q.sections.length} sections
        </span>
        <div style={{ display:"flex", gap:8 }}>
          {Object.entries(questionnaires).map(([k,v])=>(
            <div key={k} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <div style={{ width:10, height:10, background:v.color, border:`1.5px solid ${C.black}` }} />
              <span style={{ fontSize:9, fontWeight:800, fontFamily:BF, color:C.gray, textTransform:"uppercase" }}>
                {v.sections.reduce((a,s)=>a+s.questions.length,0)}Q
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MindPathPersonas() {
  const [view, setView] = useState("personas");
  const personas = [
    { name:"Anita, 62", role:"First-time visitor with chronic pain", emoji:"👵", color:C.pink, digital:"Low", anxiety:"High", needs:["Large text & voice guidance","Step-by-step wayfinding","No complex forms"], goals:"Find her department without asking 5 people; feel less overwhelmed" },
    { name:"Rahul, 28", role:"Regular OPD patient with mild depression", emoji:"👨", color:C.blue, digital:"High", anxiety:"Medium", needs:["Quick check-in, skip queues","Private mental health check-in","Mobile-first experience"], goals:"Get in and out fast; access mental health support without anyone knowing" },
    { name:"Dr. Meera", role:"Psychiatry outpatient counselor", emoji:"👩‍⚕️", color:C.purple, digital:"High", anxiety:"N/A", needs:["Pre-screened patient data","Crisis alert notifications","Referral tracking"], goals:"Identify at-risk patients before they walk into her office; reduce no-shows" },
  ];
  const journey = [
    { phase:"Arrive", emoji:"🚶", touchpoint:"Hospital entrance", pain:"Confused by multiple buildings & entrances", opp:"Kiosk at entry with instant registration + wayfinding", stress:3 },
    { phase:"Register", emoji:"📝", touchpoint:"Registration desk / Kiosk", pain:"Long forms, repeated info, no digital option", opp:"Smart kiosk: scan ID → auto-fill → gentle wellness check-in", stress:5 },
    { phase:"Wait", emoji:"⏳", touchpoint:"OPD waiting area", pain:"No idea of wait time, miss token calls", opp:"Mobile queue tracker + 'How are you feeling?' prompt during idle time", stress:8 },
    { phase:"Navigate", emoji:"🗺️", touchpoint:"Corridors & elevators", pain:"Wrong floor, no signs, asking strangers", opp:"Turn-by-turn mobile wayfinding with accessibility routes", stress:9 },
    { phase:"Consult", emoji:"🩺", touchpoint:"Doctor's office", pain:"Doctor has no context on mental state", opp:"Pre-screening data shared (with consent) so doctor is prepared", stress:6 },
    { phase:"Exit", emoji:"🚪", touchpoint:"Pharmacy & discharge", pain:"Where's pharmacy? Another queue?", opp:"Navigation to pharmacy + estimated pickup time", stress:4 },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center" }}>
        {[{id:"personas",l:"User Personas"},{id:"journey",l:"Journey Map"}].map(t=>(
          <button key={t.id} onClick={()=>setView(t.id)} style={{ padding:"7px 16px", background:view===t.id?C.pink:C.white, border:BORDER, boxShadow:view===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:view===t.id?C.white:C.black, transition:"all 0.15s", transform:view===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>

      {view==="personas" && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {personas.map((p,i)=>(
            <div key={i} style={{ padding:"20px 24px", background:C.white, border:BORDER, boxShadow:SHADOW, borderLeft:`8px solid ${p.color}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
                <div style={{ fontSize:36 }}>{p.emoji}</div>
                <div>
                  <div style={{ fontSize:16, fontWeight:900, fontFamily:BF }}>{p.name}</div>
                  <div style={{ fontSize:11, fontWeight:700, fontFamily:BF, color:C.gray }}>{p.role}</div>
                </div>
                <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
                  <div style={{ padding:"3px 10px", background:p.digital==="Low"?C.pinkLight:C.blueLight, border:`2px solid ${C.black}`, fontSize:9, fontWeight:900, fontFamily:BF }}>DIGITAL: {p.digital}</div>
                  <div style={{ padding:"3px 10px", background:p.anxiety==="High"?C.pinkLight:p.anxiety==="Medium"?C.yellowLight:C.grayLight, border:`2px solid ${C.black}`, fontSize:9, fontWeight:900, fontFamily:BF }}>ANXIETY: {p.anxiety}</div>
                </div>
              </div>
              <div style={{ fontSize:11, fontWeight:700, fontFamily:BF, color:C.gray, marginBottom:8 }}>GOAL: <span style={{ color:C.black }}>{p.goals}</span></div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                {p.needs.map((n,j)=>(
                  <div key={j} style={{ padding:"5px 12px", background:p.color, border:`2px solid ${C.black}`, fontSize:10, fontWeight:800, fontFamily:BF, color:C.white }}>{n}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {view==="journey" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>Patient Journey Map — Stress level bar shows anxiety intensity at each touchpoint</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {journey.map((j,i)=>(
              <div key={i} style={{ display:"flex", gap:12, alignItems:"stretch" }}>
                {/* Phase pill */}
                <div style={{ width:90, flexShrink:0, padding:"10px 8px", background:[C.blueLight,C.yellowLight,C.pinkLight,C.pinkLight,C.purpleLight,C.blueLight][i], border:BORDER, boxShadow:SHADOW, textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ fontSize:22 }}>{j.emoji}</div>
                  <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", marginTop:4 }}>{j.phase}</div>
                </div>
                {/* Content */}
                <div style={{ flex:1, padding:"12px 16px", background:C.white, border:BORDER, boxShadow:SHADOW }}>
                  <div style={{ fontSize:10, fontWeight:700, fontFamily:BF, color:C.gray, marginBottom:4 }}>{j.touchpoint}</div>
                  <div style={{ display:"flex", gap:16, marginBottom:8 }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:"#EF4444", textTransform:"uppercase", marginBottom:3 }}>Pain Point</div>
                      <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, lineHeight:1.5 }}>{j.pain}</div>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:"#10B981", textTransform:"uppercase", marginBottom:3 }}>MindPath Opportunity</div>
                      <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, lineHeight:1.5 }}>{j.opp}</div>
                    </div>
                  </div>
                  {/* Stress bar */}
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:C.gray, width:50 }}>STRESS</span>
                    <div style={{ flex:1, height:10, background:C.cream, border:`2px solid ${C.black}`, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${j.stress*10}%`, background:j.stress>=7?"#EF4444":j.stress>=5?C.orange:C.blue, transition:"width 0.5s ease" }} />
                    </div>
                    <span style={{ fontSize:11, fontWeight:900, fontFamily:BF, minWidth:20 }}>{j.stress}/10</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MindPathFlows() {
  const [activeFlow, setActiveFlow] = useState("screening");
  const flows = {
    screening: {
      label: "Gentle Screening Flow",
      color: C.pink,
      steps: [
        { id:"s1", label:"Patient waits in OPD", type:"trigger", desc:"Idle time detected (2+ min)" },
        { id:"s2", label:"'How are you feeling today?'", type:"prompt", desc:"Warm conversational opener, not a clinical question" },
        { id:"s3", label:"Emoji mood selection", type:"input", desc:"😊 😐 😟 😢 — no intimidating scales" },
        { id:"s4", label:"Follow-up questions", type:"branch", desc:"If 😟/😢: 3-4 gentle PHQ-9 questions in plain language" },
        { id:"s5", label:"Score assessment", type:"system", desc:"Low/Medium/High risk calculated silently" },
        { id:"s6a", label:"Resources & tips", type:"output", desc:"Low risk → self-help content, breathing exercises" },
        { id:"s6b", label:"⚠ Crisis pathway", type:"crisis", desc:"High risk → discreet counselor alert + safe messaging" },
      ],
    },
    wayfinding: {
      label: "QR Wayfinding Flow",
      color: C.blue,
      steps: [
        { id:"w1", label:"Destination selected at kiosk", type:"trigger", desc:"Patient picks department from kiosk touchscreen" },
        { id:"w2", label:"Accessibility preferences set", type:"input", desc:"Wheelchair, low vision, or audio guide options selected" },
        { id:"w3", label:"Route calculated server-side", type:"system", desc:"Shortest accessible path generated with elevator/ramp preferences" },
        { id:"w4", label:"QR code generated on kiosk", type:"output", desc:"Unique QR encodes destination, route, accessibility settings, and token" },
        { id:"w5", label:"Patient scans QR with phone", type:"trigger", desc:"Opens web-based visual map — no app install needed" },
        { id:"w6", label:"Visual indoor map with live position", type:"output", desc:"Floor plan with highlighted route, room labels, and animated position dot — like Google Maps indoors" },
        { id:"w7", label:"Step-by-step with floor transitions", type:"output", desc:"Map updates per step: landmarks, turns, elevator changes between floors" },
        { id:"w8", label:"'You've arrived' + queue auto-join", type:"system", desc:"Arrival detected → queue token activated → position shown" },
      ],
    },
    queue: {
      label: "Queue Management Flow",
      color: C.purple,
      steps: [
        { id:"q1", label:"Token generated", type:"trigger", desc:"At kiosk registration or via mobile" },
        { id:"q2", label:"Live position tracked", type:"system", desc:"'You are #7 — estimated wait: 18 min'" },
        { id:"q3", label:"Freedom to roam", type:"output", desc:"'Go to cafeteria — we'll notify you 5 min before'" },
        { id:"q4", label:"Push notification", type:"prompt", desc:"'Your turn is in 5 minutes — head to Room 204'" },
        { id:"q5", label:"Wayfinding activated", type:"system", desc:"Auto-navigate to consultation room" },
        { id:"q6", label:"Post-visit routing", type:"output", desc:"Navigate to pharmacy/lab with new queue token" },
      ],
    },
  };
  const typeColors = { trigger:C.yellow, prompt:C.blue, input:C.lime, branch:C.orange, system:C.grayLight, output:C.blueLight, crisis:"#FCA5A5" };
  const f = flows[activeFlow];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {Object.entries(flows).map(([k,v])=>(
          <button key={k} onClick={()=>setActiveFlow(k)} style={{ padding:"7px 16px", background:activeFlow===k?v.color:C.white, border:BORDER, boxShadow:activeFlow===k?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:activeFlow===k?C.white:C.black, transition:"all 0.15s", transform:activeFlow===k?"translate(-2px,-2px)":"none" }}>{v.label}</button>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
        {f.steps.map((s,i)=>(
          <div key={s.id} style={{ display:"flex", alignItems:"stretch", gap:10 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:24, flexShrink:0 }}>
              <div style={{ width:16, height:16, borderRadius:s.type==="crisis"?0:"50%", background:typeColors[s.type], border:`2px solid ${C.black}`, flexShrink:0 }} />
              {i<f.steps.length-1 && <div style={{ width:3, flex:1, background:C.black, marginTop:2 }} />}
            </div>
            <div style={{ flex:1, padding:"10px 16px", background:s.type==="crisis"?"#FEF2F2":C.white, border:s.type==="crisis"?`3px solid #EF4444`:BORDER, boxShadow:SHADOW, marginBottom:2 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                <div style={{ fontSize:13, fontWeight:900, fontFamily:BF, color:s.type==="crisis"?"#DC2626":C.black }}>{s.label}</div>
                <div style={{ padding:"2px 8px", background:typeColors[s.type], border:`2px solid ${C.black}`, fontSize:8, fontWeight:900, fontFamily:BF, textTransform:"uppercase" }}>{s.type}</div>
              </div>
              <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop:12, display:"flex", gap:6, justifyContent:"center", flexWrap:"wrap" }}>
        {Object.entries(typeColors).map(([k,v])=>(
          <div key={k} style={{ display:"flex", alignItems:"center", gap:4 }}>
            <div style={{ width:10, height:10, borderRadius:k==="crisis"?0:"50%", background:v, border:`1.5px solid ${C.black}` }} />
            <span style={{ fontSize:9, fontWeight:800, fontFamily:BF, textTransform:"uppercase", color:C.gray }}>{k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MindPathIterations() {
  const [view, setView] = useState("timeline");
  const [activeWeek, setActiveWeek] = useState(null);

  const timeline = [
    { week:1, phase:"discover", label:"Week 1–3", title:"Hospital Ethnography", desc:"3 weeks embedded in 2 hospitals. Shadowed 26 patients. Identified 3 core problem areas: navigation, queues, undetected mental health.", status:"completed", type:"research" },
    { week:2, phase:"define", label:"Week 4", title:"V1: Separate Apps Concept", desc:"Initially designed 3 separate tools — a wayfinding app, a queue tracker, and a mental health screener. Seemed logical to keep them modular.", status:"killed", type:"concept" },
    { week:3, phase:"define", label:"Week 5", title:"⚡ PIVOT 1: Users don't want 3 apps", desc:"Usability test with 8 patients: 'I'm not downloading 3 apps just to visit a hospital.' 7 of 8 wanted ONE tool. Back to the drawing board.", status:"pivot", type:"testing" },
    { week:4, phase:"design", label:"Week 5–6", title:"V2: Unified Mobile App", desc:"Combined all 3 features into one mobile app. Clean, comprehensive. Felt like progress.", status:"completed", type:"concept" },
    { week:5, phase:"design", label:"Week 6", title:"❌ Dead End: Mobile-Only Fails", desc:"Hospital test: 34% of patients (mostly elderly) didn't have smartphones or data. A mobile-only solution excludes the most vulnerable users.", status:"killed", type:"testing" },
    { week:6, phase:"design", label:"Week 7", title:"⚡ PIVOT 2: Kiosk + Mobile Hybrid", desc:"Introduced kiosk as the primary touchpoint at hospital entry. Mobile becomes optional companion via QR handoff. Accessible to everyone.", status:"pivot", type:"concept" },
    { week:7, phase:"design", label:"Week 7–8", title:"V3: Kiosk with Text Navigation", desc:"Kiosk registered patients and showed text-based walking directions. Queue token displayed on screen.", status:"completed", type:"concept" },
    { week:8, phase:"design", label:"Week 8", title:"❌ Dead End: Text Directions = Cognitive Overload", desc:"12-patient test: 'Turn left at corridor B, right after the 3rd door' — patients forgot instructions by the time they left the kiosk. 67% still got lost.", status:"killed", type:"testing" },
    { week:9, phase:"design", label:"Week 9", title:"⚡ PIVOT 3: QR → Visual Map on Phone", desc:"Breakthrough: kiosk generates QR, phone opens a visual indoor map (no app needed). Even patients without smartphones can follow printed map from kiosk.", status:"pivot", type:"concept" },
    { week:10, phase:"design", label:"Week 9–10", title:"V4: Screening Felt Too Clinical", desc:"Mental health screening worked functionally but PHQ-9 questions felt like a medical exam. 73% of test users skipped it. 'It feels like they're testing me.'", status:"killed", type:"testing" },
    { week:11, phase:"design", label:"Week 10–11", title:"V5: 'How Are You Feeling?' Reframe", desc:"Replaced clinical PHQ-9 language with conversational tone + emoji mood selection. Completion rate jumped from 27% to 84% in A/B test.", status:"completed", type:"concept" },
    { week:12, phase:"deliver", label:"Week 11–12", title:"Crisis Flow Redesign", desc:"Clinical psychologist review: original crisis flow showed too much alarming UI. Redesigned to be calm and supportive — silent counselor alert with warm messaging.", status:"completed", type:"feedback" },
    { week:13, phase:"deliver", label:"Week 12–13", title:"Accessibility Audit & Fixes", desc:"WCAG review revealed 14 issues: contrast, touch targets, screen reader labels, font sizes. Fixed all. Added Hindi/English toggle and voice guidance option.", status:"completed", type:"feedback" },
    { week:14, phase:"deliver", label:"Week 13–14", title:"V5 Final: Integrated Prototype", desc:"All 3 pillars unified. Kiosk → QR → Visual Map. Gentle Screening. Queue Intelligence. Tested with 22 patients: 91% task completion, 4.6/5 satisfaction.", status:"final", type:"testing" },
  ];

  const statusConfig = {
    completed: { color:"#10B981", bg:"#ECFDF5", border:"#A7F3D0", label:"COMPLETED" },
    killed: { color:"#EF4444", bg:"#FEF2F2", border:"#FECACA", label:"DEAD END" },
    pivot: { color:"#F59E0B", bg:"#FEF3C7", border:"#FDE68A", label:"PIVOT" },
    final: { color:"#3B82F6", bg:"#EFF6FF", border:"#BFDBFE", label:"FINAL" },
  };

  const phaseColors = { discover:"#8B5CF6", define:"#F59E0B", design:"#3B82F6", deliver:"#10B981" };

  const versions = [
    { v:"V1", title:"3 Separate Apps", status:"killed", reason:"Users refused to download 3 tools", learning:"Patients want ONE unified experience", week:"Week 4" },
    { v:"V2", title:"Unified Mobile App", status:"killed", reason:"34% of patients had no smartphone/data", learning:"Kiosk is essential for accessibility — can't be mobile-only", week:"Week 5–6" },
    { v:"V3", title:"Kiosk + Text Directions", status:"killed", reason:"67% still got lost with text instructions", learning:"Text navigation = cognitive overload. Need visual maps", week:"Week 7–8" },
    { v:"V4", title:"Clinical PHQ-9 Screening", status:"killed", reason:"73% skipped screening — felt like a test", learning:"Reframe as casual check-in, not clinical assessment", week:"Week 9–10" },
    { v:"V5", title:"Final: Kiosk → QR Map + Gentle Screening", status:"final", reason:"91% task completion, 4.6/5 satisfaction", learning:"The intersection of accessible, visual, and empathetic design", week:"Week 13–14" },
  ];

  const feedbackLoops = [
    { from:"V1 Testing", to:"Pivot to unified app", insight:"Users taught us that modular ≠ better", arrow:"→", fromPhase:"define", toPhase:"design" },
    { from:"V2 Hospital Test", to:"Introduce kiosk", insight:"Accessibility gaps forced hybrid approach", arrow:"→", fromPhase:"design", toPhase:"design" },
    { from:"V3 Wayfinding Test", to:"QR visual map", insight:"Cognitive load research → visual navigation", arrow:"→", fromPhase:"design", toPhase:"design" },
    { from:"V4 Screening Test", to:"Conversational reframe", insight:"Stigma research → warm tone + emojis", arrow:"→", fromPhase:"design", toPhase:"design" },
    { from:"Psychologist Review", to:"Crisis flow softened", insight:"Clinical input → removed alarming UI elements", arrow:"→", fromPhase:"deliver", toPhase:"deliver" },
    { from:"WCAG Audit", to:"14 accessibility fixes", insight:"Inclusive design is iterative, not a one-time checklist", arrow:"→", fromPhase:"deliver", toPhase:"deliver" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {[{id:"timeline",l:"Design Timeline"},{id:"versions",l:"Version Graveyard"},{id:"loops",l:"Feedback Loops"}].map(t=>(
          <button key={t.id} onClick={()=>setView(t.id)} style={{ padding:"7px 16px", background:view===t.id?C.pink:C.white, border:BORDER, boxShadow:view===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:view===t.id?C.white:C.black, transition:"all 0.15s", transform:view===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>

      {/* ── TIMELINE VIEW ── */}
      {view==="timeline" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>
            14-week timeline · 5 versions · 3 pivots · 4 dead ends — click any event to expand
          </div>
          {/* Phase bar */}
          <div style={{ display:"flex", marginBottom:16, border:BORDER, overflow:"hidden" }}>
            {[{p:"discover",l:"Discover",w:"21%"},{p:"define",l:"Define",w:"15%"},{p:"design",l:"Design",w:"43%"},{p:"deliver",l:"Deliver",w:"21%"}].map(ph=>(
              <div key={ph.p} style={{ width:ph.w, padding:"6px 0", background:phaseColors[ph.p], textAlign:"center", fontSize:9, fontWeight:900, fontFamily:BF, color:"#fff", textTransform:"uppercase", letterSpacing:"0.06em" }}>{ph.l}</div>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {timeline.map((t,i)=>{
              const sc = statusConfig[t.status] || statusConfig.completed;
              const expanded = activeWeek === i;
              return (
                <div key={i} onClick={()=>setActiveWeek(expanded?null:i)} style={{ cursor:"pointer" }}>
                  <div style={{ display:"flex", alignItems:"stretch", gap:8 }}>
                    {/* Timeline rail */}
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:20, flexShrink:0 }}>
                      <div style={{ width:14, height:14, borderRadius: t.status==="pivot"?0:t.status==="killed"?2:"50%", background:sc.color, border:`2px solid ${C.black}`, flexShrink:0, transform:t.status==="pivot"?"rotate(45deg)":"none" }} />
                      {i < timeline.length-1 && <div style={{ width:t.status==="killed"?1:3, flex:1, background:t.status==="killed"?"#EF444466":C.black, marginTop:2, borderStyle:t.status==="pivot"?"dashed":"solid", borderWidth:0 }} />}
                    </div>
                    {/* Content */}
                    <div style={{ flex:1, padding:"10px 16px", background:expanded?sc.bg:C.white, border:expanded?`2px solid ${sc.border}`:BORDER, boxShadow:expanded?SHADOW_LG:SHADOW, marginBottom:2, transition:"all 0.15s" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:8 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, flex:1 }}>
                          <div style={{ padding:"2px 8px", background:phaseColors[t.phase], fontSize:8, fontWeight:900, fontFamily:BF, color:"#fff", textTransform:"uppercase", letterSpacing:"0.06em", flexShrink:0 }}>{t.label}</div>
                          <div style={{ fontSize:13, fontWeight:900, fontFamily:BF, color:t.status==="killed"?"#EF4444":t.status==="pivot"?"#D97706":C.black }}>{t.title}</div>
                        </div>
                        <div style={{ padding:"2px 8px", background:sc.bg, border:`1.5px solid ${sc.border}`, fontSize:8, fontWeight:900, fontFamily:BF, color:sc.color, textTransform:"uppercase", flexShrink:0 }}>{sc.label}</div>
                      </div>
                      {expanded && (
                        <div style={{ marginTop:10, paddingTop:10, borderTop:`1px dashed ${sc.border}`, fontSize:12, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.6 }}>{t.desc}</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── VERSION GRAVEYARD ── */}
      {view==="versions" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>
            Every failed version taught us something — 4 killed concepts led to 1 successful product
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {versions.map((v,i)=>{
              const isAlive = v.status === "final";
              return (
                <div key={i} style={{ padding:"20px 24px", background:isAlive?C.blueLight:C.white, border:isAlive?`3px solid #3B82F6`:BORDER, boxShadow:isAlive?SHADOW_LG:SHADOW, position:"relative", overflow:"hidden" }}>
                  {!isAlive && <div style={{ position:"absolute", top:10, right:-30, transform:"rotate(45deg)", padding:"4px 40px", background:"#EF4444", fontSize:8, fontWeight:900, fontFamily:BF, color:"#fff", letterSpacing:"0.08em" }}>KILLED</div>}
                  {isAlive && <div style={{ position:"absolute", top:10, right:-25, transform:"rotate(45deg)", padding:"4px 40px", background:"#3B82F6", fontSize:8, fontWeight:900, fontFamily:BF, color:"#fff", letterSpacing:"0.08em" }}>SHIPPED</div>}
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                    <div style={{ width:40, height:40, background:isAlive?"#3B82F6":"#EF4444", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:900, fontFamily:BF, color:"#fff", border:`2px solid ${C.black}`, flexShrink:0 }}>{v.v}</div>
                    <div>
                      <div style={{ fontSize:15, fontWeight:900, fontFamily:BF, textDecoration:isAlive?"none":"line-through", color:isAlive?C.black:"#94A3B8" }}>{v.title}</div>
                      <div style={{ fontSize:10, fontWeight:700, fontFamily:BF, color:C.gray }}>{v.week}</div>
                    </div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:8 }}>
                    <div style={{ padding:"10px 14px", background:isAlive?"rgba(255,255,255,0.7)":"#FEF2F2", border:`1.5px solid ${isAlive?"#93C5FD":"#FECACA"}`, borderRadius:0 }}>
                      <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:isAlive?"#3B82F6":"#EF4444", textTransform:"uppercase", marginBottom:4 }}>{isAlive?"Result":"Why it failed"}</div>
                      <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5 }}>{v.reason}</div>
                    </div>
                    <div style={{ padding:"10px 14px", background:"#ECFDF5", border:"1.5px solid #A7F3D0", borderRadius:0 }}>
                      <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:"#059669", textTransform:"uppercase", marginBottom:4 }}>What we learned</div>
                      <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5 }}>{v.learning}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── FEEDBACK LOOPS ── */}
      {view==="loops" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>
            6 feedback loops that redirected the project — every arrow represents a moment we went backwards to go forward
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {feedbackLoops.map((loop,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"stretch", gap:0 }}>
                {/* From */}
                <div style={{ flex:1, padding:"14px 16px", background:C.white, border:BORDER, boxShadow:SHADOW, borderRight:"none" }}>
                  <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:phaseColors[loop.fromPhase], textTransform:"uppercase", marginBottom:4 }}>Trigger</div>
                  <div style={{ fontSize:12, fontWeight:800, fontFamily:BF }}>{loop.from}</div>
                </div>
                {/* Arrow */}
                <div style={{ width:50, display:"flex", alignItems:"center", justifyContent:"center", background:C.yellow, border:BORDER, borderLeft:"none", borderRight:"none", flexShrink:0 }}>
                  <div style={{ fontSize:20, fontWeight:900 }}>→</div>
                </div>
                {/* To */}
                <div style={{ flex:1, padding:"14px 16px", background:C.white, border:BORDER, boxShadow:SHADOW, borderLeft:"none" }}>
                  <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:phaseColors[loop.toPhase], textTransform:"uppercase", marginBottom:4 }}>Result</div>
                  <div style={{ fontSize:12, fontWeight:800, fontFamily:BF }}>{loop.to}</div>
                </div>
                {/* Insight */}
                <div style={{ width:"35%", padding:"14px 16px", background:C.blueLight, border:BORDER, boxShadow:SHADOW, borderLeft:"none", flexShrink:0 }}>
                  <div style={{ fontSize:9, fontWeight:900, fontFamily:BF, color:C.blue, textTransform:"uppercase", marginBottom:4 }}>Insight</div>
                  <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.4 }}>{loop.insight}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Non-linear reminder */}
          <div style={{ marginTop:16, padding:"16px 20px", background:C.yellow, border:BORDER, boxShadow:SHADOW, textAlign:"center" }}>
            <div style={{ fontSize:13, fontWeight:900, fontFamily:BF }}>Design is not a straight line from A → B.</div>
            <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.black, opacity:0.7, marginTop:4 }}>It's a loop of building, breaking, learning, and rebuilding — each dead end gets you closer to the right answer.</div>
          </div>
        </div>
      )}
    </div>
  );
}

function MindPathSolution() {
  const [pillar, setPillar] = useState("screening");
  const [screeningStep, setScreeningStep] = useState(0);
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [navStep, setNavStep] = useState(0);

  const HC = { bg:"#F8FAFB", card:"#FFFFFF", primary:"#0D9488", primaryLight:"#CCFBF1", primaryDark:"#115E59", warm:"#F59E0B", warmLight:"#FEF3C7", danger:"#EF4444", dangerLight:"#FEF2F2", text:"#1E293B", textMid:"#475569", textLight:"#94A3B8", border:"#E2E8F0", radius:"14px" };

  function ScreeningPillar() {
    const moods = [{e:"😊",l:"Doing well",c:"#10B981"},{e:"🙂",l:"I'm okay",c:"#3B82F6"},{e:"😐",l:"Not sure",c:"#F59E0B"},{e:"😟",l:"Not great",c:"#F97316"},{e:"😢",l:"Struggling",c:"#EF4444"}];
    const followUps = [
      { q:"Over the past 2 weeks, how often have you had little interest or pleasure in doing things?", opts:["Not at all","Several days","More than half the days","Nearly every day"] },
      { q:"How often have you felt down, depressed, or hopeless?", opts:["Not at all","Several days","More than half the days","Nearly every day"] },
      { q:"How often have you felt nervous, anxious, or on edge?", opts:["Not at all","Several days","More than half the days","Nearly every day"] },
    ];

    return (
      <div style={{ background:HC.bg, borderRadius:HC.radius, overflow:"hidden", border:`1px solid ${HC.border}` }}>
        {/* Kiosk/Phone frame header */}
        <div style={{ padding:"14px 20px", background:HC.primary, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:28, height:28, borderRadius:8, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🧠</div>
            <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>MindPath</span>
          </div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)", fontFamily:SF }}>Wellness Check-In</div>
        </div>

        <div style={{ padding:24 }}>
          {screeningStep === 0 && (
            <div style={{ textAlign:"center" }}>
              <div style={{ width:56, height:56, borderRadius:"50%", background:HC.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 16px" }}>💚</div>
              <div style={{ fontSize:20, fontWeight:700, color:HC.text, fontFamily:SF, marginBottom:8 }}>How are you feeling today?</div>
              <div style={{ fontSize:13, color:HC.textLight, fontFamily:SF, marginBottom:24 }}>Take a moment to check in with yourself. This is completely private.</div>
              <div style={{ display:"flex", justifyContent:"center", gap:12, marginBottom:24 }}>
                {moods.map((m,i)=>(
                  <div key={i} onClick={()=>setSelectedMood(i)} style={{ padding:"14px 10px", borderRadius:12, background:selectedMood===i?`${m.c}15`:HC.card, border:`2px solid ${selectedMood===i?m.c:HC.border}`, cursor:"pointer", textAlign:"center", width:70, transition:"all 0.2s", boxShadow:selectedMood===i?`0 4px 12px ${m.c}25`:"none" }}>
                    <div style={{ fontSize:28, marginBottom:6 }}>{m.e}</div>
                    <div style={{ fontSize:9, fontWeight:600, fontFamily:SF, color:selectedMood===i?m.c:HC.textLight }}>{m.l}</div>
                  </div>
                ))}
              </div>
              {selectedMood !== null && selectedMood >= 2 && (
                <button onClick={()=>setScreeningStep(1)} style={{ padding:"12px 32px", borderRadius:10, background:HC.primary, border:"none", color:"#fff", fontSize:14, fontWeight:600, fontFamily:SF, cursor:"pointer" }}>
                  Tell us a bit more →
                </button>
              )}
              {selectedMood !== null && selectedMood < 2 && (
                <div style={{ padding:"14px 20px", borderRadius:10, background:"#ECFDF5", border:"1px solid #A7F3D0", fontSize:13, fontFamily:SF, color:"#065F46" }}>
                  Glad to hear you're doing well! 🌿 Here's a quick breathing exercise if you'd like to relax while waiting.
                </div>
              )}
              {selectedMood === null && (
                <button style={{ padding:"10px 24px", borderRadius:8, background:"transparent", border:`1px solid ${HC.border}`, color:HC.textLight, fontSize:12, fontFamily:SF, cursor:"pointer" }}>Skip for now</button>
              )}
            </div>
          )}

          {screeningStep === 1 && (
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <button onClick={()=>setScreeningStep(0)} style={{ background:"none", border:"none", fontSize:14, cursor:"pointer", color:HC.textLight }}>←</button>
                <div style={{ flex:1, height:6, borderRadius:3, background:HC.border }}>
                  <div style={{ height:"100%", width:`${(Object.keys(selectedAnswers).length/3)*100}%`, borderRadius:3, background:HC.primary, transition:"width 0.3s" }} />
                </div>
                <span style={{ fontSize:10, color:HC.textLight, fontFamily:SF }}>{Object.keys(selectedAnswers).length}/3</span>
              </div>
              {followUps.map((fq,fi)=>(
                <div key={fi} style={{ marginBottom:20, opacity:fi<=Object.keys(selectedAnswers).length?1:0.3, transition:"opacity 0.3s" }}>
                  <div style={{ fontSize:14, fontWeight:600, color:HC.text, fontFamily:SF, marginBottom:12, lineHeight:1.5 }}>{fq.q}</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                    {fq.opts.map((o,oi)=>(
                      <div key={oi} onClick={()=>{if(fi<=Object.keys(selectedAnswers).length)setSelectedAnswers(p=>({...p,[fi]:oi}))}}
                        style={{ padding:"12px 16px", borderRadius:10, background:selectedAnswers[fi]===oi?HC.primaryLight:HC.card, border:`1.5px solid ${selectedAnswers[fi]===oi?HC.primary:HC.border}`, fontSize:13, fontWeight:selectedAnswers[fi]===oi?600:400, fontFamily:SF, color:selectedAnswers[fi]===oi?HC.primaryDark:HC.textMid, cursor:fi<=Object.keys(selectedAnswers).length?"pointer":"default", transition:"all 0.2s" }}>
                        {o}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {Object.keys(selectedAnswers).length === 3 && (
                <button onClick={()=>setScreeningStep(2)} style={{ width:"100%", padding:"14px", borderRadius:10, background:HC.primary, border:"none", color:"#fff", fontSize:14, fontWeight:600, fontFamily:SF, cursor:"pointer", marginTop:8 }}>
                  See your results →
                </button>
              )}
            </div>
          )}

          {screeningStep === 2 && (
            <div style={{ textAlign:"center" }}>
              <div style={{ width:64, height:64, borderRadius:"50%", background:HC.warmLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 16px" }}>🤗</div>
              <div style={{ fontSize:18, fontWeight:700, color:HC.text, fontFamily:SF, marginBottom:8 }}>Thank you for sharing</div>
              <div style={{ fontSize:13, color:HC.textMid, fontFamily:SF, marginBottom:20, lineHeight:1.6 }}>Based on your responses, it might help to talk to someone. Our hospital has free, confidential counselors available today.</div>
              <div style={{ padding:"16px 20px", borderRadius:12, background:"#ECFDF5", border:"1px solid #A7F3D0", marginBottom:12, textAlign:"left" }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#065F46", fontFamily:SF, marginBottom:4 }}>🟢 Counselor available now</div>
                <div style={{ fontSize:12, color:"#059669", fontFamily:SF }}>Room 108, Ground Floor · No appointment needed · Completely private</div>
              </div>
              <div style={{ padding:"16px 20px", borderRadius:12, background:"#EFF6FF", border:"1px solid #BFDBFE", textAlign:"left", marginBottom:16 }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#1E40AF", fontFamily:SF, marginBottom:4 }}>📞 Helpline: 1800-599-0019</div>
                <div style={{ fontSize:12, color:"#3B82F6", fontFamily:SF }}>iCall (TISS) · Free & confidential · Available 8am-10pm</div>
              </div>
              <button onClick={()=>{setScreeningStep(0);setSelectedMood(null);setSelectedAnswers({})}} style={{ padding:"10px 24px", borderRadius:8, background:"transparent", border:`1px solid ${HC.border}`, color:HC.textLight, fontSize:12, fontFamily:SF, cursor:"pointer" }}>
                ← Start over
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  function WayfindingPillar() {
    const [wfStep, setWfStep] = useState("kiosk"); // kiosk → qr → map
    const [mapStep, setMapStep] = useState(0);

    // Floor plan data for visual map
    const floors = [
      { id:0, label:"Ground Floor", rooms:[
        { id:"entrance", x:10, y:70, w:18, h:20, label:"🚪 Entrance", color:"#3B82F6", isStart:true },
        { id:"reg", x:32, y:70, w:16, h:20, label:"Registration", color:"#94A3B8" },
        { id:"pharmacy", x:32, y:40, w:16, h:22, label:"💊 Pharmacy", color:"#10B981" },
        { id:"elevator", x:55, y:55, w:12, h:24, label:"🛗 Elev B", color:"#F59E0B" },
        { id:"cafeteria", x:72, y:65, w:20, h:25, label:"☕ Cafeteria", color:"#8B5CF6" },
        { id:"counselor", x:72, y:35, w:20, h:22, label:"💚 Counselor", color:"#EC4899" },
      ]},
      { id:3, label:"Floor 3", rooms:[
        { id:"elevator3", x:10, y:55, w:12, h:24, label:"🛗 Elev B", color:"#F59E0B" },
        { id:"radiology", x:28, y:55, w:18, h:24, label:"Radiology", color:"#94A3B8" },
        { id:"cardio", x:55, y:55, w:22, h:24, label:"❤️ Cardiology", color:"#EF4444", isDest:true },
        { id:"lab", x:55, y:25, w:22, h:22, label:"🔬 Lab", color:"#06B6D4" },
        { id:"reception3", x:82, y:55, w:14, h:24, label:"Reception", color:"#94A3B8" },
      ]},
    ];

    const navInstructions = [
      { floor:0, highlight:"entrance", arrow:{x1:19,y1:80,x2:32,y2:80}, text:"You are at the Main Entrance", sub:"Walk straight towards Registration" },
      { floor:0, highlight:"reg", arrow:{x1:48,y1:80,x2:55,y2:67}, text:"Pass Registration desk", sub:"Head towards Elevator B (yellow sign)" },
      { floor:0, highlight:"elevator", arrow:null, text:"Take Elevator B to Floor 3", sub:"Press Floor 3 · Wheelchair ramp on the left" },
      { floor:3, highlight:"elevator3", arrow:{x1:22,y1:67,x2:28,y2:67}, text:"Exit elevator on Floor 3", sub:"Turn right — you'll see Radiology ahead" },
      { floor:3, highlight:"radiology", arrow:{x1:46,y1:67,x2:55,y2:67}, text:"Walk past Radiology", sub:"Cardiology is the next department on your right" },
      { floor:3, highlight:"cardio", arrow:null, text:"🎉 You've arrived at Cardiology!", sub:"Room 312 · Check in at Reception on your right" },
    ];

    const curNav = navInstructions[mapStep];
    const curFloor = floors.find(f => f.id === curNav.floor);

    return (
      <div>
        {/* ── STEP 1: KIOSK SCREEN ── */}
        {wfStep === "kiosk" && (
          <div style={{ background:HC.bg, borderRadius:HC.radius, overflow:"hidden", border:`1px solid ${HC.border}` }}>
            <div style={{ padding:"14px 20px", background:"#1E293B", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:28, height:28, borderRadius:8, background:"rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🖥️</div>
                <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>MindPath Kiosk</span>
              </div>
              <div style={{ padding:"4px 10px", borderRadius:6, background:"rgba(255,255,255,0.1)", fontSize:10, fontWeight:600, color:"rgba(255,255,255,0.6)", fontFamily:SF }}>Hospital Entrance</div>
            </div>
            <div style={{ padding:24, textAlign:"center" }}>
              <div style={{ fontSize:16, fontWeight:700, color:HC.text, fontFamily:SF, marginBottom:4 }}>Where do you need to go?</div>
              <div style={{ fontSize:12, color:HC.textLight, fontFamily:SF, marginBottom:20 }}>Select your department or search by doctor name</div>
              
              {/* Department grid */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:8, marginBottom:20 }}>
                {[
                  { icon:"❤️", name:"Cardiology", floor:"Floor 3", selected:true },
                  { icon:"🦴", name:"Orthopedics", floor:"Floor 2" },
                  { icon:"👁️", name:"Ophthalmology", floor:"Floor 1" },
                  { icon:"🧠", name:"Neurology", floor:"Floor 4" },
                  { icon:"🫁", name:"Pulmonology", floor:"Floor 2" },
                  { icon:"🔬", name:"Pathology", floor:"Floor 1" },
                ].map((d,i)=>(
                  <div key={i} style={{ padding:"14px 10px", borderRadius:10, background:d.selected?"#EFF6FF":HC.card, border:`1.5px solid ${d.selected?"#3B82F6":HC.border}`, cursor:"pointer", textAlign:"center" }}>
                    <div style={{ fontSize:24, marginBottom:4 }}>{d.icon}</div>
                    <div style={{ fontSize:11, fontWeight:700, fontFamily:SF, color:d.selected?"#1E40AF":HC.text }}>{d.name}</div>
                    <div style={{ fontSize:9, fontFamily:SF, color:HC.textLight }}>{d.floor}</div>
                  </div>
                ))}
              </div>

              <div style={{ padding:"12px 16px", borderRadius:10, background:"#DBEAFE", border:"1px solid #93C5FD", marginBottom:16 }}>
                <div style={{ fontSize:12, fontWeight:700, fontFamily:SF, color:"#1E40AF" }}>✓ Selected: Cardiology — Room 312, Floor 3</div>
                <div style={{ fontSize:10, fontFamily:SF, color:"#3B82F6", marginTop:2 }}>Dr. Patel · OPD · Est. walk: 3 minutes</div>
              </div>

              {/* Accessibility options */}
              <div style={{ display:"flex", gap:8, justifyContent:"center", marginBottom:20 }}>
                {[
                  { icon:"♿", label:"Wheelchair", active:true },
                  { icon:"👁️", label:"Low Vision", active:false },
                  { icon:"🔊", label:"Audio Guide", active:false },
                ].map((a,i)=>(
                  <div key={i} style={{ padding:"6px 14px", borderRadius:8, background:a.active?"#FEF3C7":"#F8FAFC", border:`1px solid ${a.active?"#FDE68A":HC.border}`, fontSize:10, fontWeight:600, fontFamily:SF, color:a.active?"#92400E":HC.textLight, cursor:"pointer" }}>
                    {a.icon} {a.label}
                  </div>
                ))}
              </div>

              <button onClick={()=>setWfStep("qr")} style={{ padding:"14px 36px", borderRadius:12, background:"#3B82F6", border:"none", color:"#fff", fontSize:15, fontWeight:700, fontFamily:SF, cursor:"pointer", boxShadow:"0 4px 14px rgba(59,130,246,0.3)" }}>
                Generate Navigation QR →
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2: QR CODE GENERATED ── */}
        {wfStep === "qr" && (
          <div style={{ background:HC.bg, borderRadius:HC.radius, overflow:"hidden", border:`1px solid ${HC.border}` }}>
            <div style={{ padding:"14px 20px", background:"#1E293B", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:28, height:28, borderRadius:8, background:"rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🖥️</div>
                <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>MindPath Kiosk</span>
              </div>
              <div style={{ padding:"4px 10px", borderRadius:6, background:"rgba(16,185,129,0.2)", fontSize:10, fontWeight:600, color:"#34D399", fontFamily:SF }}>✓ Route Ready</div>
            </div>
            <div style={{ padding:32, textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:HC.text, fontFamily:SF, marginBottom:6 }}>Scan to navigate on your phone</div>
              <div style={{ fontSize:12, color:HC.textLight, fontFamily:SF, marginBottom:24 }}>Opens a visual map — no app download needed</div>
              
              {/* QR Code visual */}
              <div style={{ width:180, height:180, margin:"0 auto 20px", background:HC.card, borderRadius:16, border:`2px solid ${HC.border}`, boxShadow:"0 8px 32px rgba(0,0,0,0.08)", padding:16, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ width:"100%", height:"100%", display:"grid", gridTemplateColumns:"repeat(11,1fr)", gridTemplateRows:"repeat(11,1fr)", gap:1 }}>
                  {Array.from({length:121}).map((_,i)=>{
                    const row=Math.floor(i/11); const col=i%11;
                    const isCorner=(row<3&&col<3)||(row<3&&col>7)||(row>7&&col<3);
                    const isInner=(row===1&&col===1)||(row===1&&col===9)||(row===9&&col===1);
                    const isRandom=!isCorner&&Math.random()>0.55;
                    return <div key={i} style={{ background:isInner?"#3B82F6":isCorner||isRandom?"#1E293B":"transparent", borderRadius:isInner?1:0 }} />;
                  })}
                </div>
              </div>

              <div style={{ display:"flex", justifyContent:"center", gap:16, marginBottom:24 }}>
                {[
                  { label:"Destination", value:"Cardiology, Room 312" },
                  { label:"Floor", value:"3" },
                  { label:"Est. Walk", value:"3 min" },
                ].map((d,i)=>(
                  <div key={i} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:9, fontWeight:600, fontFamily:SF, color:HC.textLight, textTransform:"uppercase" }}>{d.label}</div>
                    <div style={{ fontSize:13, fontWeight:700, fontFamily:SF, color:HC.text }}>{d.value}</div>
                  </div>
                ))}
              </div>

              <div style={{ padding:"12px 16px", borderRadius:10, background:"#FEF3C7", border:"1px solid #FDE68A", marginBottom:16, fontSize:11, fontFamily:SF, color:"#92400E" }}>
                ♿ Wheelchair-accessible route · Elevator B with ramp access
              </div>

              <button onClick={()=>setWfStep("map")} style={{ padding:"14px 36px", borderRadius:12, background:"#3B82F6", border:"none", color:"#fff", fontSize:15, fontWeight:700, fontFamily:SF, cursor:"pointer", boxShadow:"0 4px 14px rgba(59,130,246,0.3)" }}>
                Preview Mobile Map →
              </button>
              <div style={{ marginTop:10 }}>
                <button onClick={()=>setWfStep("kiosk")} style={{ background:"none", border:"none", fontSize:12, color:HC.textLight, fontFamily:SF, cursor:"pointer" }}>← Back to kiosk</button>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 3: MOBILE MAP NAVIGATION ── */}
        {wfStep === "map" && (
          <div style={{ background:HC.bg, borderRadius:HC.radius, overflow:"hidden", border:`1px solid ${HC.border}`, maxWidth:380, margin:"0 auto" }}>
            {/* Phone-like header */}
            <div style={{ padding:"10px 16px", background:"#0369A1", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:22, height:22, borderRadius:6, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11 }}>🗺️</div>
                <span style={{ fontSize:13, fontWeight:700, color:"#fff", fontFamily:SF }}>MindPath Navigation</span>
              </div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)", fontFamily:SF }}>{curFloor.label}</div>
            </div>

            {/* Visual floor map */}
            <div style={{ margin:"12px 12px 0", padding:0, borderRadius:12, background:"#F0F7FF", border:"1px solid #BFDBFE", position:"relative", height:200, overflow:"hidden" }}>
              {/* Grid */}
              <div style={{ position:"absolute", inset:0, opacity:0.06, backgroundImage:"linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)", backgroundSize:"16px 16px" }} />
              
              {/* Rooms */}
              {curFloor.rooms.map(r => {
                const isHighlight = r.id === curNav.highlight || r.id === curNav.highlight + "3";
                const isActive = r.isStart && mapStep === 0 || r.isDest && mapStep === navInstructions.length - 1;
                return (
                  <div key={r.id} style={{
                    position:"absolute", left:`${r.x}%`, top:`${r.y}%`, width:`${r.w}%`, height:`${r.h}%`,
                    background: isHighlight ? `${r.color}30` : isActive ? `${r.color}20` : "rgba(255,255,255,0.7)",
                    border: `2px solid ${isHighlight ? r.color : "rgba(0,0,0,0.08)"}`,
                    borderRadius: 6, display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize: 8, fontWeight: 700, fontFamily: SF, color: isHighlight ? r.color : "#94A3B8",
                    textAlign:"center", lineHeight:1.2, padding:2,
                    boxShadow: isHighlight ? `0 0 12px ${r.color}30` : "none",
                    transition: "all 0.3s",
                  }}>
                    {r.label}
                  </div>
                );
              })}

              {/* Animated position dot */}
              {curNav.highlight && (
                <div style={{
                  position:"absolute",
                  left: `${(curFloor.rooms.find(r => r.id === curNav.highlight)?.x || 10) + (curFloor.rooms.find(r => r.id === curNav.highlight)?.w || 10) / 2}%`,
                  top: `${(curFloor.rooms.find(r => r.id === curNav.highlight)?.y || 50) - 8}%`,
                  width:14, height:14, borderRadius:"50%", background:"#3B82F6",
                  border:"3px solid #fff", boxShadow:"0 0 16px rgba(59,130,246,0.5)",
                  transform:"translate(-50%, -50%)", transition:"all 0.5s ease",
                }} />
              )}

              {/* Route arrow */}
              {curNav.arrow && (
                <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }}>
                  <defs><marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#3B82F6" /></marker></defs>
                  <line x1={`${curNav.arrow.x1}%`} y1={`${curNav.arrow.y1}%`} x2={`${curNav.arrow.x2}%`} y2={`${curNav.arrow.y2}%`} stroke="#3B82F6" strokeWidth="3" strokeDasharray="6 4" markerEnd="url(#arrowhead)" />
                </svg>
              )}

              {/* Floor label */}
              <div style={{ position:"absolute", top:8, left:10, padding:"3px 10px", borderRadius:6, background:"rgba(255,255,255,0.9)", border:"1px solid #BFDBFE", fontSize:10, fontWeight:700, fontFamily:SF, color:"#0369A1" }}>{curFloor.label}</div>
            </div>

            {/* Navigation instruction card */}
            <div style={{ margin:"12px 12px", padding:"14px 16px", borderRadius:12, background:mapStep===navInstructions.length-1?"#ECFDF5":"#EFF6FF", border:`1px solid ${mapStep===navInstructions.length-1?"#A7F3D0":"#BFDBFE"}` }}>
              <div style={{ fontSize:9, fontWeight:700, fontFamily:SF, color:HC.textLight, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:6 }}>Step {mapStep + 1} of {navInstructions.length}</div>
              <div style={{ fontSize:15, fontWeight:700, fontFamily:SF, color:HC.text, marginBottom:4 }}>{curNav.text}</div>
              <div style={{ fontSize:12, fontFamily:SF, color:HC.textMid }}>{curNav.sub}</div>
            </div>

            {/* Progress dots + controls */}
            <div style={{ padding:"8px 16px 16px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <button onClick={()=>{if(mapStep>0)setMapStep(mapStep-1)}} disabled={mapStep===0} style={{ padding:"8px 16px", borderRadius:8, background:mapStep===0?"#F1F5F9":"#EFF6FF", border:`1px solid ${mapStep===0?"#E2E8F0":"#93C5FD"}`, fontSize:12, fontWeight:600, fontFamily:SF, color:mapStep===0?"#CBD5E1":"#3B82F6", cursor:mapStep===0?"default":"pointer" }}>← Prev</button>
              <div style={{ display:"flex", gap:4 }}>
                {navInstructions.map((_,i)=>(
                  <div key={i} style={{ width:i===mapStep?16:6, height:6, borderRadius:3, background:i<=mapStep?"#3B82F6":"#CBD5E1", transition:"all 0.3s", cursor:"pointer" }} onClick={()=>setMapStep(i)} />
                ))}
              </div>
              <button onClick={()=>{if(mapStep<navInstructions.length-1)setMapStep(mapStep+1)}} disabled={mapStep===navInstructions.length-1} style={{ padding:"8px 16px", borderRadius:8, background:mapStep===navInstructions.length-1?"#ECFDF5":"#3B82F6", border:`1px solid ${mapStep===navInstructions.length-1?"#A7F3D0":"#3B82F6"}`, fontSize:12, fontWeight:600, fontFamily:SF, color:mapStep===navInstructions.length-1?"#059669":"#fff", cursor:mapStep===navInstructions.length-1?"default":"pointer" }}>
                {mapStep===navInstructions.length-1?"✓ Arrived":"Next →"}
              </button>
            </div>

            {/* Accessibility badge */}
            <div style={{ margin:"0 12px 12px", padding:"8px 12px", borderRadius:8, background:"#FEF3C7", border:"1px solid #FDE68A", display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:12 }}>♿</span>
              <span style={{ fontSize:10, fontWeight:600, fontFamily:SF, color:"#92400E" }}>Wheelchair route · Elevator B · Ramp access</span>
            </div>

            <div style={{ textAlign:"center", padding:"0 12px 14px" }}>
              <button onClick={()=>{setWfStep("kiosk");setMapStep(0)}} style={{ background:"none", border:"none", fontSize:11, color:HC.textLight, fontFamily:SF, cursor:"pointer", textDecoration:"underline" }}>← Back to kiosk flow</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  function QueuePillar() {
    return (
      <div style={{ background:HC.bg, borderRadius:HC.radius, overflow:"hidden", border:`1px solid ${HC.border}` }}>
        <div style={{ padding:"14px 20px", background:"#7C3AED", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:28, height:28, borderRadius:8, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🎫</div>
            <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>Queue Status</span>
          </div>
          <div style={{ padding:"4px 10px", borderRadius:6, background:"rgba(255,255,255,0.15)", fontSize:10, fontWeight:600, color:"#fff", fontFamily:SF }}>Cardiology OPD</div>
        </div>
        <div style={{ padding:20 }}>
          {/* Token display */}
          <div style={{ textAlign:"center", padding:"24px 0 20px", borderRadius:12, background:"linear-gradient(135deg, #F5F3FF, #EDE9FE)", marginBottom:16 }}>
            <div style={{ fontSize:11, fontWeight:600, fontFamily:SF, color:"#7C3AED", textTransform:"uppercase", letterSpacing:"0.08em" }}>Your Token Number</div>
            <div style={{ fontSize:52, fontWeight:800, fontFamily:SF, color:"#5B21B6", letterSpacing:"-0.02em" }}>A-047</div>
            <div style={{ width:60, height:3, borderRadius:2, background:"#C4B5FD", margin:"4px auto" }} />
          </div>

          {/* Live status */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:8, marginBottom:16 }}>
            {[
              { label:"Now Serving", value:"A-041", color:"#059669", bg:"#ECFDF5" },
              { label:"Ahead of You", value:"6", color:"#7C3AED", bg:"#F5F3FF" },
              { label:"Est. Wait", value:"~18 min", color:"#D97706", bg:"#FEF3C7" },
            ].map((s,i)=>(
              <div key={i} style={{ padding:"12px 10px", borderRadius:10, background:s.bg, textAlign:"center" }}>
                <div style={{ fontSize:9, fontWeight:600, fontFamily:SF, color:HC.textLight, textTransform:"uppercase", marginBottom:4 }}>{s.label}</div>
                <div style={{ fontSize:18, fontWeight:800, fontFamily:SF, color:s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Department queue bar */}
          <div style={{ marginBottom:16 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:11, fontWeight:600, fontFamily:SF, color:HC.textMid }}>Queue Progress</span>
              <span style={{ fontSize:11, fontWeight:600, fontFamily:SF, color:"#7C3AED" }}>41 of 47 served</span>
            </div>
            <div style={{ height:10, borderRadius:5, background:"#E2E8F0", overflow:"hidden" }}>
              <div style={{ height:"100%", width:"87%", borderRadius:5, background:"linear-gradient(90deg, #7C3AED, #A78BFA)", transition:"width 0.5s" }} />
            </div>
          </div>

          {/* Freedom to roam */}
          <div style={{ padding:"14px 16px", borderRadius:12, background:"#ECFDF5", border:"1px solid #A7F3D0", display:"flex", alignItems:"flex-start", gap:12, marginBottom:12 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:"#D1FAE5", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>☕</div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, fontFamily:SF, color:"#065F46" }}>You have time — no need to wait here!</div>
              <div style={{ fontSize:12, fontFamily:SF, color:"#059669", marginTop:2 }}>Visit the cafeteria, take a walk, or sit in the garden. We'll send a notification 5 minutes before your turn.</div>
            </div>
          </div>

          {/* Notification preview */}
          <div style={{ padding:"12px 16px", borderRadius:12, background:HC.card, border:`1px solid ${HC.border}`, boxShadow:"0 2px 8px rgba(0,0,0,0.06)", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:8, background:"#F5F3FF", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>🔔</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:11, fontWeight:700, fontFamily:SF, color:HC.text }}>Upcoming notification</div>
              <div style={{ fontSize:10, fontFamily:SF, color:HC.textLight }}>"Your turn in ~5 min — head to Room 204, Floor 3"</div>
            </div>
            <div style={{ width:8, height:8, borderRadius:"50%", background:"#7C3AED", flexShrink:0 }} />
          </div>
        </div>
      </div>
    );
  }

  // Pillar tabs use brutalist style, but inner content is realistic healthcare UI
  const tabData = [
    { id:"screening", label:"💚 Gentle Screening", color:C.pink },
    { id:"wayfinding", label:"🗺️ QR Wayfinding", color:"#0369A1" },
    { id:"queue", label:"🎫 Queue Intelligence", color:"#7C3AED" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {tabData.map(t=>(
          <button key={t.id} onClick={()=>{setPillar(t.id);setScreeningStep(0);setSelectedMood(null);setSelectedAnswers({});setNavStep(0)}} style={{ padding:"8px 18px", background:pillar===t.id?t.color:C.white, border:BORDER, boxShadow:pillar===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:pillar===t.id?C.white:C.black, transition:"all 0.15s", transform:pillar===t.id?"translate(-2px,-2px)":"none" }}>{t.label}</button>
        ))}
      </div>
      <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:12 }}>
        {pillar==="screening"?"Interactive — select a mood to begin the screening flow":pillar==="wayfinding"?"3-step flow: Kiosk → QR Code → Visual Map Navigation on phone":"Live queue tracker prototype — realistic hospital UI"}
      </div>
      {pillar==="screening" && <ScreeningPillar />}
      {pillar==="wayfinding" && <WayfindingPillar />}
      {pillar==="queue" && <QueuePillar />}
    </div>
  );
}


// ═══════════════════════════════════════
// NEUROBRIDGE POCs
// ═══════════════════════════════════════

function NeuroBridgeResearch() {
  const [tab, setTab] = useState("stats");
  const stats = [
    { icon:"🏫", label:"Inclusive Classrooms Observed", val:"4", sub:"Across 3 cities, mixed-age groups" },
    { icon:"👨‍👩‍👧", label:"Parents Interviewed", val:"18", sub:"Parents of neurodivergent children aged 4-14" },
    { icon:"👩‍🏫", label:"Teachers Interviewed", val:"12", sub:"Mainstream (8) + Special Education (4)" },
    { icon:"🧠", label:"Child Psychologists", val:"6", sub:"Clinical + developmental specialists" },
    { icon:"🧒", label:"Children in Play-Testing", val:"14", sub:"Neurodivergent kids aged 5-12" },
    { icon:"💼", label:"Social Entrepreneurs", val:"3", sub:"Disability sector founders" },
  ];
  const findings = [
    { stat:"2-4 yrs", label:"average delay between first concern and clinical diagnosis", color:"#EF4444", bar:80 },
    { stat:"₹2,500+", label:"minimum cost of a single clinical assessment (out of reach for most)", color:C.purple, bar:70 },
    { stat:"89%", label:"of mainstream teachers had zero training in neurodiversity", color:"#EF4444", bar:89 },
    { stat:"72%", label:"of parents first noticed signs but were told 'they'll grow out of it'", color:C.orange, bar:72 },
    { stat:"91%", label:"of neurodivergent kids said school 'feels like it's not made for me'", color:C.pink, bar:91 },
    { stat:"6 out of 6", label:"psychologists said early identification is the single biggest impact lever", color:"#10B981", bar:100 },
  ];
  const quotes = [
    { text:"I knew something was different when he was 3. I got a diagnosis when he was 7. Those 4 years of not knowing were the hardest.", who:"Mother, Pune · Son with dyslexia", emoji:"💔" },
    { text:"I have 42 kids in my class. I can see some of them struggling. But I don't know what to look for or what to do.", who:"Government school teacher, Bhopal", emoji:"😓" },
    { text:"The kids don't need to be fixed. The environment needs to be fixed. But nobody designs for that.", who:"Child psychologist, 12 years experience", emoji:"🧠" },
    { text:"When my classmates understood why I need extra time, they stopped calling me slow. That one conversation changed everything.", who:"Arjun, age 11 · ADHD", emoji:"🌟" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {[{id:"stats",l:"Research Stats"},{id:"findings",l:"Key Findings"},{id:"quotes",l:"Voices from the Field"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"7px 16px", background:tab===t.id?C.purple:C.white, border:BORDER, boxShadow:tab===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:tab===t.id?C.white:C.black, transition:"all 0.15s", transform:tab===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>
      {tab==="stats" && <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:12 }}>
        {stats.map((s,i)=>(<div key={i} style={{ padding:"18px 16px", background:C.white, border:BORDER, boxShadow:SHADOW, transform:`rotate(${[-1,0.5,-0.5,1,-1,0.5][i]}deg)` }}><div style={{ fontSize:26, marginBottom:6 }}>{s.icon}</div><div style={{ fontSize:28, fontWeight:900, fontFamily:BF }}>{s.val}</div><div style={{ fontSize:11, fontWeight:800, fontFamily:BF, marginTop:2 }}>{s.label}</div><div style={{ fontSize:10, fontWeight:600, fontFamily:BF, color:C.gray, marginTop:4 }}>{s.sub}</div></div>))}
      </div>}
      {tab==="findings" && <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {findings.map((f,i)=>(<div key={i} style={{ padding:"14px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, display:"flex", alignItems:"center", gap:16 }}><div style={{ fontSize:24, fontWeight:900, fontFamily:BF, color:f.color, minWidth:80, textAlign:"center" }}>{f.stat}</div><div style={{ flex:1 }}><div style={{ fontSize:12, fontWeight:700, fontFamily:BF, marginBottom:8 }}>{f.label}</div><div style={{ height:12, background:C.cream, border:`2px solid ${C.black}`, overflow:"hidden" }}><div style={{ height:"100%", width:`${f.bar}%`, background:f.color, transition:"width 0.6s" }} /></div></div></div>))}
      </div>}
      {tab==="quotes" && <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:12 }}>
        {quotes.map((q,i)=>(<div key={i} style={{ padding:"18px", background:[C.pinkLight,C.yellowLight,C.purpleLight,C.blueLight][i], border:BORDER, boxShadow:SHADOW, transform:`rotate(${[-1.5,1,-1,1.5][i]}deg)` }}><div style={{ fontSize:24, marginBottom:8 }}>{q.emoji}</div><div style={{ fontSize:12, fontWeight:700, fontFamily:BF, lineHeight:1.6, fontStyle:"italic" }}>"{q.text}"</div><div style={{ fontSize:10, fontWeight:900, fontFamily:BF, color:C.gray, marginTop:10, textTransform:"uppercase" }}>— {q.who}</div></div>))}
      </div>}
    </div>
  );
}

function NeuroBridgeMarketData() {
  const [tab, setTab] = useState("prevalence");

  const prevalenceData = [
    { condition:"Any NDD (ages 2-9)", india:"9.2% – 13.6%", global:"~8.5%", source:"PLOS Medicine / INCLEN 2018", children:"~30-44 million", note:"Rural prevalence up to 18%, urban 13%, hilly areas 10%" },
    { condition:"Learning Disabilities", india:"1.0% – 2.9%", global:"5-15%", source:"Neurology India 2023 / PMC 2025", children:"~3-9 million", note:"Likely underdiagnosed — milder cases rarely identified in India" },
    { condition:"ADHD", india:"1.3% – 3.8%", global:"5-7%", source:"INCLEN / Neurology India", children:"~4-12 million", note:"No female cases identified in some studies — recognition bias" },
    { condition:"Autism Spectrum", india:"0.02% – 1.8%", global:"1-2%", source:"PMC 2025 / Arora et al.", children:"~0.5-6 million", note:"Only severe cases identified; mild/moderate massively underdiagnosed" },
    { condition:"Speech & Language", india:"0.26% – 2.7%", global:"3-6%", source:"INCLEN multi-site survey", children:"~1-9 million", note:"Often first sign parents notice, but frequently dismissed" },
  ];

  const systemData = [
    { metric:"Children with Special Needs (CWSN) enrolled", value:"~7.8 million", source:"UDISE+ 2024-25", context:"Against expected 2.5-3% of 247M students — massive undercount" },
    { metric:"CWSN as % of enrollment", value:"< 2%", source:"UDISE+ 2024-25", context:"Should be 2.5-3%. Drops to 1.4% at higher secondary — dropouts" },
    { metric:"Special educator vacancies", value:"150,000 unfilled", source:"Supreme Court directive 2021 / 2024 data", context:"Positions sanctioned but unfilled — govt inaction" },
    { metric:"Teachers with zero SEN training", value:"> 80%", source:"India Market Entry report 2025", context:"Mainstream teachers have no idea how to identify or support ND kids" },
    { metric:"Schools with CWSN-friendly toilets", value:"35.6%", source:"UDISE+ 2024-25", context:"Basic accessibility — crucial for retention especially girls" },
    { metric:"Schools with ramps", value:"54.9%", source:"UDISE+ 2024-25", context:"Improving but far from 100% NEP 2027 target" },
    { metric:"CWSN out of school (ages 5+)", value:"75%", source:"UNESCO 2019 India report", context:"Three-quarters of children with special needs are NOT in school" },
    { metric:"Annual CWSN dropouts without intervention", value:"~68 Lakh (6.8M)", source:"Samagra Shiksha estimates", context:"Staggering — equals the population of some countries" },
    { metric:"Govt. stipend per CWSN student/year", value:"₹3,500", source:"Samagra Shiksha scheme", context:"Inadequate for transport, devices, or individualized support" },
    { metric:"Clinical assessment cost", value:"₹2,500 – ₹15,000+", source:"Field research / clinical interviews", context:"Out of reach for 80%+ of Indian families" },
  ];

  const marketSize = [
    { segment:"India Special Education Market", size2024:"$2.8 Billion", size2030:"$5 Billion", cagr:"15%", source:"IMARC Group 2024" },
    { segment:"India EdTech Market (K-12)", size2024:"$2.78 Billion", size2030:"~$8 Billion", cagr:"~20%", source:"GlobalData 2024" },
    { segment:"Global Neurodiversity Assessment Software", size2024:"$912 Million", size2030:"$1.5 Billion", cagr:"5.3%", source:"Verified Market Reports 2024" },
    { segment:"Global Assistive Technology", size2024:"$25.2 Billion", size2030:"$31.8 Billion", cagr:"~4%", source:"Market.us 2025" },
    { segment:"India EdTech (Total)", size2024:"$6.26 Billion", size2030:"~$15 Billion", cagr:"20.3%", source:"GlobalData 2024" },
  ];

  const tam = [
    { level:"TAM", label:"Total Addressable Market", value:"$2.8B", desc:"India's special education market — all children who could benefit from neurodiversity tools" },
    { level:"SAM", label:"Serviceable Addressable Market", value:"~$420M", desc:"Urban + tier-2 families with smartphone access, private/govt schools with digital readiness, corporate CSR training" },
    { level:"SOM", label:"Serviceable Obtainable Market (Year 3)", value:"~$12-18M", desc:"Realistic capture: 500 schools, 50K families, 200 corporate workshops at projected pricing" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {[{id:"prevalence",l:"Prevalence Data"},{id:"system",l:"System Gaps"},{id:"market",l:"Market Size & TAM"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"7px 16px", background:tab===t.id?C.purple:C.white, border:BORDER, boxShadow:tab===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:tab===t.id?C.white:C.black, transition:"all 0.15s", transform:tab===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>

      {tab==="prevalence" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>India-specific NDD prevalence vs. global benchmarks · Sourced from peer-reviewed studies</div>
          <div style={{ overflowX:"auto" }}>
            <div style={{ minWidth:700 }}>
              {/* Header */}
              <div style={{ display:"grid", gridTemplateColumns:"140px 100px 80px 100px 160px", gap:0, marginBottom:2 }}>
                {["Condition","India Prev.","Global","Est. Children","Source"].map((h,i)=>(
                  <div key={i} style={{ padding:"10px 12px", background:C.black, fontSize:9, fontWeight:900, fontFamily:BF, color:C.yellow, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</div>
                ))}
              </div>
              {prevalenceData.map((r,i)=>(
                <div key={i}>
                  <div style={{ display:"grid", gridTemplateColumns:"140px 100px 80px 100px 160px", gap:0 }}>
                    <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:12, fontWeight:800, fontFamily:BF }}>{r.condition}</div>
                    <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:12, fontWeight:700, fontFamily:BF, color:C.purple }}>{r.india}</div>
                    <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray }}>{r.global}</div>
                    <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:11, fontWeight:800, fontFamily:BF, color:"#EF4444" }}>{r.children}</div>
                    <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:9, fontWeight:600, fontFamily:BF, color:C.gray }}>{r.source}</div>
                  </div>
                  <div style={{ padding:"6px 12px", background:"#FEF3C7", borderBottom:`1px solid ${C.grayLight}`, fontSize:10, fontWeight:600, fontFamily:BF, color:"#92400E" }}>⚠ {r.note}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop:14, padding:"14px 18px", background:C.purple, border:BORDER, boxShadow:SHADOW }}>
            <div style={{ fontSize:12, fontWeight:900, fontFamily:BF, color:C.white }}>Investor Insight</div>
            <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:"rgba(255,255,255,0.8)", marginTop:6, lineHeight:1.6 }}>India has an estimated 30-44 million children aged 2-9 with at least one neurodevelopmental condition (INCLEN/PLOS Medicine). Rural areas show higher prevalence (up to 18%) but lower identification rates. 45% of suspected NDD cases were only confirmed through multi-phase clinical assessment — meaning without proactive screening, nearly half go undetected. This is the gap NeuroBridge fills.</div>
          </div>
        </div>
      )}

      {tab==="system" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>India's systemic gaps in neurodiversity support · Government & institutional data</div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {systemData.map((r,i)=>(
              <div key={i} style={{ padding:"12px 16px", background:C.white, border:BORDER, boxShadow:SHADOW, display:"flex", alignItems:"flex-start", gap:14, borderLeft:`6px solid ${i<4?"#EF4444":i<7?C.orange:C.purple}` }}>
                <div style={{ minWidth:90, flexShrink:0 }}>
                  <div style={{ fontSize:20, fontWeight:900, fontFamily:BF, color:i<4?"#EF4444":i<7?C.orange:C.purple }}>{r.value}</div>
                  <div style={{ fontSize:8, fontWeight:700, fontFamily:BF, color:C.gray, marginTop:2 }}>{r.source}</div>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12, fontWeight:800, fontFamily:BF }}>{r.metric}</div>
                  <div style={{ fontSize:10, fontWeight:600, fontFamily:BF, color:C.gray, marginTop:4, lineHeight:1.5 }}>{r.context}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:14, padding:"14px 18px", background:"#EF4444", border:BORDER, boxShadow:SHADOW }}>
            <div style={{ fontSize:12, fontWeight:900, fontFamily:BF, color:C.white }}>The Core Thesis</div>
            <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:"rgba(255,255,255,0.85)", marginTop:6, lineHeight:1.6 }}>150,000 special educator posts lie vacant. 75% of children with special needs are out of school. 80%+ teachers have zero SEN training. The government spends ₹3,500/year per CWSN student — ₹9.50/day. Clinical assessments cost ₹2,500+ and have months-long waitlists. The system is not broken — it was never built. NeuroBridge is building what should have existed.</div>
          </div>
        </div>
      )}

      {tab==="market" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>Market sizing & TAM/SAM/SOM for investor conversations</div>
          {/* Market size table */}
          <div style={{ overflowX:"auto", marginBottom:20 }}>
            <div style={{ minWidth:600 }}>
              <div style={{ display:"grid", gridTemplateColumns:"180px 90px 90px 60px 120px", gap:0, marginBottom:2 }}>
                {["Segment","2024 Size","2030 Proj.","CAGR","Source"].map((h,i)=>(
                  <div key={i} style={{ padding:"10px 12px", background:C.black, fontSize:9, fontWeight:900, fontFamily:BF, color:C.yellow, textTransform:"uppercase" }}>{h}</div>
                ))}
              </div>
              {marketSize.map((r,i)=>(
                <div key={i} style={{ display:"grid", gridTemplateColumns:"180px 90px 90px 60px 120px", gap:0 }}>
                  <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:11, fontWeight:700, fontFamily:BF }}>{r.segment}</div>
                  <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:12, fontWeight:800, fontFamily:BF, color:C.purple }}>{r.size2024}</div>
                  <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:12, fontWeight:800, fontFamily:BF, color:"#10B981" }}>{r.size2030}</div>
                  <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:11, fontWeight:700, fontFamily:BF }}>{r.cagr}</div>
                  <div style={{ padding:"10px 12px", background:i%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:9, fontWeight:600, fontFamily:BF, color:C.gray }}>{r.source}</div>
                </div>
              ))}
            </div>
          </div>

          {/* TAM/SAM/SOM */}
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {tam.map((t,i)=>(
              <div key={i} style={{ padding:"18px 22px", background:C.white, border:i===0?`3px solid ${C.purple}`:i===1?`3px solid #3B82F6`:BORDER, boxShadow:i===0?SHADOW_LG:SHADOW }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
                  <div style={{ padding:"4px 14px", background:i===0?C.purple:i===1?"#3B82F6":"#10B981", border:`2px solid ${C.black}`, fontSize:12, fontWeight:900, fontFamily:BF, color:"#fff" }}>{t.level}</div>
                  <div style={{ fontSize:28, fontWeight:900, fontFamily:BF, color:i===0?C.purple:i===1?"#3B82F6":"#10B981" }}>{t.value}</div>
                </div>
                <div style={{ fontSize:11, fontWeight:700, fontFamily:BF, marginBottom:4 }}>{t.label}</div>
                <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5 }}>{t.desc}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:14, padding:"14px 18px", background:C.yellow, border:BORDER, boxShadow:SHADOW }}>
            <div style={{ fontSize:12, fontWeight:900, fontFamily:BF }}>Why Now?</div>
            <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, opacity:0.8, marginTop:6, lineHeight:1.6 }}>India's special education market is growing at 15% CAGR to $5B by 2030. NASSCOM reports 39% of 18-24 year-olds self-identify as neurodivergent. NEP 2020 mandates inclusive education. RBSK (National Child Health Program) has created screening infrastructure but lacks digital tools. The policy environment, market demand, and technology readiness have all converged — this is the window.</div>
          </div>
        </div>
      )}
    </div>
  );
}

function NeuroBridgeCompetitive() {
  const [hovId, setHovId] = useState(null);
  const [view, setView] = useState("landscape");

  const competitors = [
    { name:"Cognifit", type:"Clinical Assessment", focus:"Screening", price:"$$$", reach:"Global/Urban", gap:"Expensive, clinical UX, no learning tools", score:3, color:"#EF4444" },
    { name:"Understood.org", type:"Resource Hub", focus:"Awareness", price:"Free", reach:"English-only", gap:"Informational only — no screening or classroom tools", score:2, color:"#F59E0B" },
    { name:"Nessy Learning", type:"EdTech", focus:"Dyslexia Learning", price:"$$", reach:"Global", gap:"Only dyslexia, no screening, no empathy training", score:4, color:"#3B82F6" },
    { name:"BrainRush", type:"EdTech", focus:"Adaptive Learning", price:"$$", reach:"US/UK", gap:"Generic adaptive — not neurodiversity-specific", score:2, color:"#8B5CF6" },
    { name:"Autism Speaks", type:"Non-Profit", focus:"Autism Awareness", price:"Free", reach:"US-centric", gap:"Autism-only, controversial within community, no tools", score:1, color:"#EC4899" },
    { name:"DoLittle (India)", type:"Therapy Platform", focus:"Therapy Matching", price:"$$", reach:"Metro India", gap:"Post-diagnosis only — doesn't help with early identification", score:3, color:"#06B6D4" },
  ];

  const gaps = [
    { gap:"No single platform connects screening → learning → empathy", icon:"🔗", severity:"critical" },
    { gap:"Almost all solutions are English-only and urban-centric", icon:"🌍", severity:"critical" },
    { gap:"Screening tools feel clinical — children don't engage", icon:"🎮", severity:"high" },
    { gap:"Teacher training in neurodiversity is virtually absent", icon:"👩‍🏫", severity:"high" },
    { gap:"Physical classroom aids are either premium or non-existent", icon:"📦", severity:"medium" },
    { gap:"No solution addresses peer empathy for neurotypical classmates", icon:"🤝", severity:"medium" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center" }}>
        {[{id:"landscape",l:"Competitive Landscape"},{id:"gaps",l:"Market Gaps"},{id:"positioning",l:"Our Position"}].map(t=>(
          <button key={t.id} onClick={()=>setView(t.id)} style={{ padding:"7px 16px", background:view===t.id?C.purple:C.white, border:BORDER, boxShadow:view===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:view===t.id?C.white:C.black, transition:"all 0.15s", transform:view===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>

      {view==="landscape" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>12 solutions analyzed · 6 key competitors mapped · Hover to see gaps</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {competitors.map((c,i)=>(
              <div key={i} onMouseEnter={()=>setHovId(i)} onMouseLeave={()=>setHovId(null)} style={{ padding:"14px 18px", background:hovId===i?`${c.color}10`:C.white, border:hovId===i?`3px solid ${c.color}`:BORDER, boxShadow:hovId===i?SHADOW_LG:SHADOW, display:"flex", alignItems:"center", gap:14, transition:"all 0.15s", cursor:"pointer" }}>
                <div style={{ width:40, height:40, background:c.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:900, fontFamily:BF, color:"#fff", border:`2px solid ${C.black}`, flexShrink:0 }}>{c.name.charAt(0)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                    <span style={{ fontSize:14, fontWeight:900, fontFamily:BF }}>{c.name}</span>
                    <span style={{ padding:"2px 8px", background:C.cream, border:`1.5px solid ${C.black}`, fontSize:9, fontWeight:800, fontFamily:BF }}>{c.type}</span>
                    <span style={{ padding:"2px 8px", background:c.color, border:`1.5px solid ${C.black}`, fontSize:9, fontWeight:800, fontFamily:BF, color:"#fff" }}>{c.focus}</span>
                  </div>
                  {hovId===i && <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:"#EF4444", lineHeight:1.5 }}>Gap: {c.gap}</div>}
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", flexShrink:0 }}>
                  <div style={{ fontSize:10, fontWeight:700, fontFamily:BF, color:C.gray }}>{c.price} · {c.reach}</div>
                  <div style={{ display:"flex", gap:2, marginTop:4 }}>{[1,2,3,4,5].map(s=>(<div key={s} style={{ width:8, height:8, background:s<=c.score?c.color:C.grayLight, border:`1px solid ${C.black}` }} />))}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view==="gaps" && (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {gaps.map((g,i)=>{
            const sevColors = { critical:{bg:"#FEF2F2",border:"#FECACA",text:"#DC2626"}, high:{bg:"#FEF3C7",border:"#FDE68A",text:"#D97706"}, medium:{bg:"#EFF6FF",border:"#BFDBFE",text:"#2563EB"} };
            const sv = sevColors[g.severity];
            return (
              <div key={i} style={{ padding:"16px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, display:"flex", alignItems:"center", gap:14, borderLeft:`6px solid ${sv.text}` }}>
                <div style={{ fontSize:28, flexShrink:0 }}>{g.icon}</div>
                <div style={{ flex:1, fontSize:13, fontWeight:700, fontFamily:BF, lineHeight:1.5 }}>{g.gap}</div>
                <div style={{ padding:"3px 10px", background:sv.bg, border:`1.5px solid ${sv.border}`, fontSize:9, fontWeight:900, fontFamily:BF, color:sv.text, textTransform:"uppercase", flexShrink:0 }}>{g.severity}</div>
              </div>
            );
          })}
        </div>
      )}

      {view==="positioning" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>NeuroBridge sits at the intersection of all three gaps — the only unified platform</div>
          {/* Venn-like positioning */}
          <div style={{ display:"flex", justifyContent:"center", gap:0, marginBottom:16, position:"relative", height:180 }}>
            {[
              { label:"Early\nIdentification", color:"#EF4444", x:"15%", y:20 },
              { label:"Adaptive\nLearning", color:"#3B82F6", x:"55%", y:20 },
              { label:"Empathy\nTraining", color:"#10B981", x:"35%", y:100 },
            ].map((c,i)=>(
              <div key={i} style={{ position:"absolute", left:c.x, top:c.y, width:120, height:80, borderRadius:50, background:`${c.color}15`, border:`3px solid ${c.color}`, display:"flex", alignItems:"center", justifyContent:"center", textAlign:"center", fontSize:10, fontWeight:900, fontFamily:BF, color:c.color, lineHeight:1.3, whiteSpace:"pre-line" }}>{c.label}</div>
            ))}
            <div style={{ position:"absolute", left:"36%", top:60, width:60, height:40, borderRadius:20, background:C.purple, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:900, fontFamily:BF, color:"#fff", border:`2px solid ${C.black}`, boxShadow:SHADOW, zIndex:2 }}>Neuro Bridge</div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:8 }}>
            {[
              { label:"Others: Screening", desc:"Clinical, expensive, adult-facing UI", us:"Gamified, child-friendly, ₹200/screen" },
              { label:"Others: Learning", desc:"Generic adaptive or single-condition", us:"Multi-sensory, all neuro types, teacher-integrated" },
              { label:"Others: Empathy", desc:"Pamphlets, talks, one-off events", us:"Experiential simulation, curriculum-embedded, certified" },
            ].map((c,i)=>(
              <div key={i} style={{ padding:"14px", background:C.white, border:BORDER, boxShadow:SHADOW }}>
                <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, color:C.gray, textTransform:"uppercase", marginBottom:8 }}>{c.label}</div>
                <div style={{ fontSize:10, fontWeight:600, fontFamily:BF, color:"#EF4444", marginBottom:6, padding:"4px 8px", background:"#FEF2F2", borderRadius:0 }}>❌ {c.desc}</div>
                <div style={{ fontSize:10, fontWeight:600, fontFamily:BF, color:"#10B981", padding:"4px 8px", background:"#ECFDF5", borderRadius:0 }}>✓ {c.us}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NeuroBridgePersonas() {
  const [view, setView] = useState("personas");
  const [activePerson, setActivePerson] = useState(0);

  const personas = [
    {
      name:"Priya, 34", role:"Mother of 6-year-old with suspected dyslexia", emoji:"👩", color:C.pink,
      bio:"Priya noticed her son Aarav reversing letters at age 4. Her pediatrician said 'wait and see.' Two years later, she's still waiting — anxious, guilty, and overwhelmed by conflicting information online.",
      thinks:["'Am I overreacting or is something really wrong?'","'Why can't the school tell me what's going on?'","'I can't afford a ₹5,000 assessment just to be told he's fine'"],
      feels:["Guilt — 'Did I do something wrong?'","Isolation — other parents don't understand","Fear of labeling her child"],
      says:["'He's just a slow learner, the teacher says'","'I've googled everything but I don't know what to trust'","'I wish someone would just tell me what to do next'"],
      does:["Searches symptoms on YouTube late at night","Compares Aarav to other kids constantly","Avoids parent-teacher meetings out of shame"],
      needs:["A non-scary first step to understand her child","Plain language, not medical jargon","Affordable, accessible, trustworthy guidance"],
      frustrations:["Dismissed by doctors and teachers","Online info is either too clinical or too vague","Screening waitlists are 4-6 months long"],
    },
    {
      name:"Ramesh, 42", role:"Government primary school teacher, 18 years", emoji:"👨‍🏫", color:C.blue,
      bio:"Ramesh teaches a class of 45 in a government school. He suspects 5-6 students learn differently but has zero training in neurodiversity. He wants to help but doesn't know how — and his curriculum doesn't flex.",
      thinks:["'Some kids just can't keep up, but I don't know why'","'I wasn't trained for this'","'If I slow down for 5 kids, I lose the other 40'"],
      feels:["Helpless — sees struggling kids daily","Overwhelmed — already overworked","Skeptical — 'Is this really a condition or just laziness?'"],
      says:["'I treat all kids equally'","'Their parents should get them checked'","'I need practical tools, not theory lectures'"],
      does:["Seats struggling kids at the back","Repeats instructions louder (not differently)","Marks them as 'weak students' in reports"],
      needs:["Quick, actionable strategies for mixed classrooms","Understanding of WHY some kids struggle","Tools that don't require internet or expensive devices"],
      frustrations:["No training budget from school","Special education teachers are in different schools","Assessment resources are all in English"],
    },
    {
      name:"Dr. Sunita, 38", role:"Child psychologist, private practice", emoji:"👩‍⚕️", color:C.purple,
      bio:"Dr. Sunita sees 12 children per week. Most are referred too late — by the time parents reach her, years of damage to self-esteem have already happened. She's passionate about early intervention but her clinical capacity is limited.",
      thinks:["'If I could see them at 4 instead of 8, outcomes would be so different'","'Parents come with Google diagnoses — I spend sessions just un-teaching myths'","'I need a screening funnel that sends me pre-informed families'"],
      feels:["Frustrated by late referrals","Burdened by demand vs. capacity","Hopeful when she sees early intervention work"],
      says:["'Early identification is the single biggest lever'","'Screening isn't diagnosis — parents need to understand that'","'I need tools that prepare families before they reach me'"],
      does:["Runs 50+ assessments per month","Refers to OTs, speech therapists, special educators","Advocates for school-based screening programs"],
      needs:["Pre-screening that reduces her intake workload","Families who arrive informed, not panicked","Validated tools she can endorse without liability"],
      frustrations:["Screening tools aren't localized for Indian context","Most edtech is Western and culturally irrelevant","No feedback loop from schools to clinicians"],
    },
    {
      name:"Aarav, 8", role:"Class 3 student, struggles with reading", emoji:"🧒", color:C.yellow,
      bio:"Aarav loves building things with Lego and can explain how machines work by watching them once. But reading makes him feel 'stupid.' He's started pretending to be sick on days with reading tests.",
      thinks:["'Everyone else can do it, why can't I?'","'Maybe I'm just dumb'","'If I don't try, I can't fail'"],
      feels:["Ashamed when called to read aloud","Anxious before school","Happy ONLY during art, science experiments, and recess"],
      says:["'I hate reading'","'Can I draw it instead?'","'School is boring' (meaning: school hurts)"],
      does:["Fidgets, looks out the window, avoids eye contact","Memorizes book passages by listening to other kids read","Gets into trouble for 'not paying attention'"],
      needs:["Learning that matches how his brain works","One adult who says 'you're not broken'","To feel smart at something in school every day"],
      frustrations:["Same test format for everyone","No pictures, no hands-on, just read-and-write","Being compared to his sister who reads 'perfectly'"],
    },
  ];

  const p = personas[activePerson];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center" }}>
        {[{id:"personas",l:"Personas & Empathy Maps"},{id:"matrix",l:"Needs Matrix"}].map(t=>(
          <button key={t.id} onClick={()=>setView(t.id)} style={{ padding:"7px 16px", background:view===t.id?C.purple:C.white, border:BORDER, boxShadow:view===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:view===t.id?C.white:C.black, transition:"all 0.15s", transform:view===t.id?"translate(-2px,-2px)":"none" }}>{t.l}</button>
        ))}
      </div>

      {view==="personas" && (
        <div>
          {/* Persona selector */}
          <div style={{ display:"flex", gap:8, marginBottom:16, justifyContent:"center" }}>
            {personas.map((per,i)=>(
              <div key={i} onClick={()=>setActivePerson(i)} style={{ padding:"10px 16px", background:activePerson===i?per.color:C.white, border:activePerson===i?`3px solid ${C.black}`:BORDER, boxShadow:activePerson===i?SHADOW_LG:SHADOW, cursor:"pointer", textAlign:"center", transition:"all 0.15s", transform:activePerson===i?"translate(-2px,-2px)":"none" }}>
                <div style={{ fontSize:22 }}>{per.emoji}</div>
                <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, color:activePerson===i?C.white:C.black, marginTop:2 }}>{per.name.split(",")[0]}</div>
              </div>
            ))}
          </div>

          {/* Persona card */}
          <div style={{ padding:"20px 24px", background:C.white, border:BORDER, boxShadow:SHADOW, borderLeft:`8px solid ${p.color}`, marginBottom:16 }}>
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:12 }}>
              <div style={{ fontSize:36 }}>{p.emoji}</div>
              <div>
                <div style={{ fontSize:16, fontWeight:900, fontFamily:BF }}>{p.name}</div>
                <div style={{ fontSize:11, fontWeight:700, fontFamily:BF, color:C.gray }}>{p.role}</div>
              </div>
            </div>
            <div style={{ fontSize:12, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.7, fontStyle:"italic", padding:"10px 14px", background:C.cream, borderLeft:`3px solid ${p.color}` }}>{p.bio}</div>
          </div>

          {/* Empathy map grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:10 }}>
            {[
              { label:"🧠 Thinks", items:p.thinks, bg:"#F5F3FF", border:"#DDD6FE" },
              { label:"❤️ Feels", items:p.feels, bg:"#FFF1F2", border:"#FECDD3" },
              { label:"💬 Says", items:p.says, bg:"#EFF6FF", border:"#BFDBFE" },
              { label:"⚡ Does", items:p.does, bg:"#FEF3C7", border:"#FDE68A" },
            ].map((quad,qi)=>(
              <div key={qi} style={{ padding:"14px 16px", background:quad.bg, border:`2px solid ${quad.border}`, borderRadius:0 }}>
                <div style={{ fontSize:11, fontWeight:900, fontFamily:BF, marginBottom:8 }}>{quad.label}</div>
                {quad.items.map((it,ii)=>(
                  <div key={ii} style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5, marginBottom:4, paddingLeft:8, borderLeft:`2px solid ${quad.border}` }}>"{it}"</div>
                ))}
              </div>
            ))}
          </div>

          {/* Needs & Frustrations */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:10 }}>
            <div style={{ padding:"14px 16px", background:"#ECFDF5", border:`2px solid #A7F3D0` }}>
              <div style={{ fontSize:11, fontWeight:900, fontFamily:BF, color:"#059669", marginBottom:8 }}>✅ Core Needs</div>
              {p.needs.map((n,ni)=>(<div key={ni} style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, marginBottom:4 }}>• {n}</div>))}
            </div>
            <div style={{ padding:"14px 16px", background:"#FEF2F2", border:`2px solid #FECACA` }}>
              <div style={{ fontSize:11, fontWeight:900, fontFamily:BF, color:"#DC2626", marginBottom:8 }}>❌ Frustrations</div>
              {p.frustrations.map((f,fi)=>(<div key={fi} style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, marginBottom:4 }}>• {f}</div>))}
            </div>
          </div>
        </div>
      )}

      {view==="matrix" && (
        <div>
          <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>Cross-persona needs matrix — patterns that drove our three-pillar architecture</div>
          <div style={{ overflowX:"auto" }}>
            <div style={{ display:"grid", gridTemplateColumns:"180px repeat(4, 1fr)", gap:0, minWidth:600 }}>
              {/* Header */}
              <div style={{ padding:10, background:C.black, fontSize:10, fontWeight:900, fontFamily:BF, color:C.yellow }}>NEED</div>
              {personas.map((per,i)=>(<div key={i} style={{ padding:10, background:per.color, fontSize:10, fontWeight:900, fontFamily:BF, color:"#fff", textAlign:"center" }}>{per.emoji} {per.name.split(",")[0]}</div>))}
              {/* Rows */}
              {[
                { need:"Early identification / screening", scores:["CRITICAL","HIGH","CRITICAL","HIGH"] },
                { need:"Affordable access (< ₹500)", scores:["CRITICAL","HIGH","MEDIUM","N/A"] },
                { need:"Non-clinical, warm language", scores:["CRITICAL","MEDIUM","LOW","CRITICAL"] },
                { need:"Multi-sensory learning tools", scores:["MEDIUM","HIGH","MEDIUM","CRITICAL"] },
                { need:"Teacher training & support", scores:["HIGH","CRITICAL","HIGH","HIGH"] },
                { need:"Peer empathy / inclusion", scores:["HIGH","MEDIUM","MEDIUM","CRITICAL"] },
                { need:"Localized (Hindi + regional)", scores:["HIGH","CRITICAL","LOW","HIGH"] },
                { need:"Privacy & no-stigma design", scores:["CRITICAL","MEDIUM","HIGH","CRITICAL"] },
              ].map((row,ri)=>{
                const scoreColors = { CRITICAL:{bg:"#FEF2F2",color:"#DC2626"}, HIGH:{bg:"#FEF3C7",color:"#D97706"}, MEDIUM:{bg:"#EFF6FF",color:"#2563EB"}, LOW:{bg:"#F1F5F9",color:"#94A3B8"}, "N/A":{bg:"#F8FAFC",color:"#CBD5E1"} };
                return [
                  <div key={`need-${ri}`} style={{ padding:10, background:ri%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, fontSize:11, fontWeight:700, fontFamily:BF, display:"flex", alignItems:"center" }}>{row.need}</div>,
                  ...row.scores.map((s,si)=>{
                    const sc = scoreColors[s];
                    return <div key={`${ri}-${si}`} style={{ padding:10, background:ri%2===0?C.white:C.cream, border:`1px solid ${C.grayLight}`, textAlign:"center", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <span style={{ padding:"2px 8px", background:sc.bg, border:`1.5px solid ${sc.color}40`, fontSize:9, fontWeight:900, fontFamily:BF, color:sc.color }}>{s}</span>
                    </div>;
                  })
                ];
              }).flat()}
            </div>
          </div>
          <div style={{ marginTop:12, padding:"12px 16px", background:C.yellow, border:BORDER, boxShadow:SHADOW, fontSize:11, fontWeight:700, fontFamily:BF, textAlign:"center" }}>
            Patterns: "CRITICAL" needs appearing across 3+ personas directly shaped our three product pillars
          </div>
        </div>
      )}
    </div>
  );
}

function NeuroBridgeQuestionnaires() {
  const [group, setGroup] = useState("parents");

  const qs = {
    parents: { label:"Parents", icon:"👨‍👩‍👧", color:C.pink, respondents:"18 parents of neurodivergent children (ages 4-14)", intro:"Conducted as 45-minute semi-structured interviews at homes, clinics, and school pickup areas. Questions avoid blame and use strengths-based framing.",
      sections: [
        { heading:"Early Signs & Timeline", questions:[
          { q:"When did you first notice something different about how your child learns or behaves?", type:"Open narrative", why:"Maps the delay between first suspicion and first action" },
          { q:"Who did you first talk to about your concerns? What was their response?", type:"Open + follow-up", why:"Reveals gatekeeping patterns — doctors, teachers, or family dismissing concerns" },
          { q:"How long did it take from your first concern to getting any kind of professional assessment?", type:"Timeline", why:"Quantifies the identification gap (avg was 2-4 years)" },
          { q:"What information sources do you trust most when it comes to your child's development?", type:"Ranked choice", why:"Determines credibility hierarchy — doctors vs. teachers vs. online vs. other parents" },
        ]},
        { heading:"Current Support & Tools", questions:[
          { q:"What tools, apps, or resources does your child currently use for learning support?", type:"Inventory", why:"Maps existing solution adoption and satisfaction" },
          { q:"If a game on your phone could flag potential learning differences — would you let your child play it?", type:"Yes/No + concerns", why:"Directly tests gamified screening concept acceptance" },
          { q:"What would make you trust a digital screening tool? What would make you distrust it?", type:"Open-ended", why:"Surfaces trust requirements — privacy, medical endorsement, disclaimers" },
          { q:"What's the maximum amount you'd pay for a screening or learning tool? (Monthly)", type:"Price sensitivity", why:"Determines willingness to pay across income brackets" },
        ]},
        { heading:"Emotional Landscape", questions:[
          { q:"How does your child's learning difference affect your family's daily life?", type:"Open narrative", why:"Surfaces ripple effects — sibling dynamics, marital stress, financial pressure" },
          { q:"What's the one thing you wish your child's teacher understood?", type:"Single wish", why:"Bridges parent-teacher communication gap — fed into empathy training design" },
          { q:"If you could change one thing about the system (school, healthcare, society), what would it be?", type:"Open vision", why:"Captures systemic friction points beyond just product needs" },
        ]},
      ]},
    teachers: { label:"Teachers", icon:"👩‍🏫", color:C.blue, respondents:"12 teachers — 8 mainstream, 4 special education (government + private)", intro:"Conducted during school hours in staff rooms and empty classrooms. Questions respect their workload constraints and avoid implying they should be doing more.",
      sections: [
        { heading:"Classroom Reality", questions:[
          { q:"How many students are in your class, and how many do you suspect learn differently?", type:"Quantitative", why:"Ratio of suspected neurodivergent students vs. actually identified ones" },
          { q:"What do you currently do when a student consistently struggles with reading or attention?", type:"Process mapping", why:"Maps existing coping strategies and their effectiveness" },
          { q:"Have you ever suggested to a parent that their child might need an assessment? What happened?", type:"Narrative + outcome", why:"Reveals social dynamics of raising concerns with parents" },
          { q:"How much time per week could you realistically dedicate to differentiated teaching strategies?", type:"Time estimate", why:"Sets realistic constraints for any classroom tool we design" },
        ]},
        { heading:"Training & Tools", questions:[
          { q:"Have you received any training on neurodiversity, learning disabilities, or inclusive education?", type:"Yes/No + detail", why:"89% said no — validates the training gap" },
          { q:"If a 2-hour workshop could help you identify and support struggling students, would you attend?", type:"Willingness + barriers", why:"Tests empathy training concept; surfaces barriers (time, skepticism, permission)" },
          { q:"What classroom tool would help you the most right now? (Digital or physical)", type:"Open wish", why:"Directly informs learning aid design — many asked for visual teaching aids" },
          { q:"Would you use an app that gives you a brief profile of each student's learning style?", type:"Yes/No + privacy concerns", why:"Tests teacher dashboard concept; surfaces data privacy worries" },
        ]},
      ]},
    psychologists: { label:"Child Psychologists", icon:"🧠", color:C.purple, respondents:"6 child psychologists — clinical (3) + developmental (3)", intro:"Semi-structured expert interviews, 60 minutes each. Questions seek clinical validation of our screening approach and referral workflow design.",
      sections: [
        { heading:"Clinical Landscape", questions:[
          { q:"What percentage of children you assess could have been identified earlier with proper screening?", type:"Expert estimate", why:"All 6 said 60-80% — validates the early identification opportunity" },
          { q:"What are the biggest barriers to early identification in India specifically?", type:"Systemic analysis", why:"Surfaces India-specific challenges: cost, stigma, language, specialist shortage" },
          { q:"Which validated screening instruments do you recommend for non-clinical settings?", type:"Tool recommendation", why:"Clinical endorsement for our tool selection (guided us to adapted PHQ-A, SDQ, Conners)" },
        ]},
        { heading:"Tool Validation & Ethics", questions:[
          { q:"What's the ethical boundary between 'screening' and 'diagnosing' in a gamified tool?", type:"Expert framework", why:"Critical for our legal and ethical positioning — shaped our disclaimer language" },
          { q:"What would make you comfortable endorsing or recommending a gamified screening app to parents?", type:"Requirements list", why:"Defines clinical credibility criteria: validation studies, false positive rates, referral pathways" },
          { q:"How should a tool handle a 'high risk' screening result? What's the ideal parent communication?", type:"Protocol design", why:"Directly informed our crisis/escalation flow design" },
          { q:"Would you accept pre-screened referrals from our platform? What data would you need?", type:"Workflow integration", why:"Tests clinician adoption — all 6 said yes with conditions" },
        ]},
      ]},
    children: { label:"Children", icon:"🧒", color:C.yellow, respondents:"14 neurodivergent children aged 5-12, with parental consent", intro:"Play-based interviews using drawing, storytelling, and game interactions. No direct questions about their 'condition' — instead, we explored how they experience school, games, and social situations through activities they enjoy.",
      sections: [
        { heading:"School Experience (via drawing & storytelling)", questions:[
          { q:"Can you draw me a picture of your classroom? Where do you sit? Where's your favorite place?", type:"Drawing activity", why:"Spatial awareness of comfort zones — many drew themselves at the back or near exits" },
          { q:"If you could change one thing about school, what would it be?", type:"Magic wand prompt", why:"'Make reading easier,' 'no reading out loud,' 'more building things'" },
          { q:"What subject makes you feel like a superhero? What subject feels like a monster?", type:"Metaphor play", why:"Maps emotional associations with subjects — art/science = superhero, reading = monster" },
        ]},
        { heading:"Game & Play Preferences (via play-testing)", questions:[
          { q:"[Play 3 different games] Which one did you like most? Why?", type:"Observation + debrief", why:"Tests engagement patterns across visual, auditory, and physical game types" },
          { q:"[After a game] Was that too easy, just right, or too hard? What would make it better?", type:"Difficulty calibration", why:"Informs adaptive difficulty design for screening games" },
          { q:"If this game could talk to your teacher and tell them what you're good at, would that be okay?", type:"Consent + comfort", why:"Tests data-sharing comfort — most said yes IF 'it only says good things'" },
        ]},
      ]},
  };

  const Q = qs[group];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {Object.entries(qs).map(([k,v])=>(
          <button key={k} onClick={()=>setGroup(k)} style={{ padding:"8px 18px", background:group===k?v.color:C.white, border:BORDER, boxShadow:group===k?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:group===k?(k==="children"?C.black:C.white):C.black, transition:"all 0.15s", transform:group===k?"translate(-2px,-2px)":"none" }}>{v.icon} {v.label}</button>
        ))}
      </div>
      <div style={{ padding:"14px 20px", background:Q.color, border:BORDER, boxShadow:SHADOW, marginBottom:16 }}>
        <div style={{ fontSize:13, fontWeight:900, fontFamily:BF, color:group==="children"?C.black:C.white }}>{Q.respondents}</div>
        <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:group==="children"?"rgba(0,0,0,0.6)":"rgba(255,255,255,0.75)", marginTop:6, lineHeight:1.6 }}>{Q.intro}</div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
        {Q.sections.map((sec,si)=>(
          <div key={si}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
              <div style={{ padding:"4px 12px", background:C.yellow, border:`2px solid ${C.black}`, fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase" }}>Section {si+1}</div>
              <div style={{ fontSize:14, fontWeight:900, fontFamily:BF }}>{sec.heading}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {sec.questions.map((q,qi)=>(
                <div key={qi} style={{ padding:"14px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, borderLeft:`6px solid ${Q.color}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12, marginBottom:8 }}>
                    <div style={{ display:"flex", alignItems:"flex-start", gap:10, flex:1 }}>
                      <div style={{ width:24, height:24, background:Q.color, border:`2px solid ${C.black}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, fontFamily:BF, color:group==="children"?C.black:C.white, flexShrink:0 }}>{qi+1}</div>
                      <div style={{ fontSize:13, fontWeight:700, fontFamily:BF, lineHeight:1.5 }}>{q.q}</div>
                    </div>
                    <div style={{ padding:"3px 10px", background:C.cream, border:`2px solid ${C.black}`, fontSize:9, fontWeight:900, fontFamily:BF, textTransform:"uppercase", flexShrink:0, whiteSpace:"nowrap" }}>{q.type}</div>
                  </div>
                  <div style={{ marginLeft:34, padding:"8px 12px", background:C.cream, borderLeft:`3px solid ${C.gray}`, fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.55, fontStyle:"italic" }}>Why: {q.why}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop:16, padding:"12px 18px", background:C.white, border:BORDER, boxShadow:SHADOW, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
        <span style={{ fontSize:11, fontWeight:800, fontFamily:BF, color:C.gray }}>{Q.sections.reduce((a,s)=>a+s.questions.length,0)} questions across {Q.sections.length} sections</span>
        <div style={{ display:"flex", gap:8 }}>{Object.entries(qs).map(([k,v])=>(<div key={k} style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:10, height:10, background:v.color, border:`1.5px solid ${C.black}` }} /><span style={{ fontSize:9, fontWeight:800, fontFamily:BF, color:C.gray, textTransform:"uppercase" }}>{v.sections.reduce((a,s)=>a+s.questions.length,0)}Q</span></div>))}</div>
      </div>
    </div>
  );
}

function NeuroBridgeFlows() {
  const [flow, setFlow] = useState("screening");
  const flows = {
    screening: { label:"Early Identification", color:"#EF4444",
      steps: [
        { id:"s1", label:"Child plays a game on tablet/phone", type:"trigger", desc:"Engaging, colorful game — child doesn't know they're being assessed" },
        { id:"s2", label:"Game tracks cognitive patterns", type:"system", desc:"Reading speed, pattern recognition, attention span, sensory response — measured passively" },
        { id:"s3", label:"AI analyzes behavioral signals", type:"system", desc:"Compares patterns against validated developmental benchmarks (NOT diagnosis)" },
        { id:"s4", label:"'Red flag' report generated", type:"output", desc:"Plain-language summary for parents: 'We noticed X pattern — here's what it might mean'" },
        { id:"s5", label:"Parent guided to next steps", type:"output", desc:"Localized specialist directory, cost estimates, what to expect from assessment" },
        { id:"s6", label:"⚠ Clear disclaimer", type:"crisis", desc:"'This is NOT a diagnosis. This is a screening tool to help you have an informed conversation with a specialist.'" },
      ]},
    learning: { label:"Learning Aids", color:"#3B82F6",
      steps: [
        { id:"l1", label:"Teacher uploads lesson content", type:"trigger", desc:"Standard curriculum text, worksheets, or topic selection" },
        { id:"l2", label:"Content auto-adapted", type:"system", desc:"Converted into visual (infographic), auditory (narrated), and tactile (interactive) formats" },
        { id:"l3", label:"Child's profile loaded", type:"system", desc:"Processing preference, attention span data, and comfort settings from previous sessions" },
        { id:"l4", label:"Personalized learning session", type:"output", desc:"Content served in the format that matches this child's processing style" },
        { id:"l5", label:"Progress tracked adaptively", type:"system", desc:"System adjusts difficulty, pacing, and format based on real-time engagement signals" },
        { id:"l6", label:"Teacher dashboard updated", type:"output", desc:"Class-wide and per-child insights without singling anyone out publicly" },
      ]},
    empathy: { label:"Empathy Training", color:"#10B981",
      steps: [
        { id:"e1", label:"Teacher/student enters simulation", type:"trigger", desc:"Digital module or in-person workshop begins" },
        { id:"e2", label:"Sensory overload experience", type:"output", desc:"Simulates what a classroom feels like with auditory processing difficulty — overlapping sounds, jumbled text" },
        { id:"e3", label:"Decoding challenge", type:"output", desc:"Attempt to read mirrored/scrambled text under time pressure — simulates dyslexia reading experience" },
        { id:"e4", label:"Emotional reflection", type:"prompt", desc:"'How did that feel? Imagine doing this for 6 hours a day, 5 days a week.'" },
        { id:"e5", label:"Actionable strategies provided", type:"output", desc:"Concrete things teachers/peers can do: seating changes, time extensions, communication adjustments" },
        { id:"e6", label:"Empathy pledge + certificate", type:"output", desc:"Participants commit to 3 specific actions. Schools get an 'Empathy-Trained' badge." },
      ]},
  };
  const typeColors = { trigger:C.yellow, prompt:C.blue, input:C.lime, system:C.grayLight, output:C.blueLight, crisis:"#FCA5A5" };
  const f = flows[flow];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {Object.entries(flows).map(([k,v])=>(
          <button key={k} onClick={()=>setFlow(k)} style={{ padding:"7px 16px", background:flow===k?v.color:C.white, border:BORDER, boxShadow:flow===k?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:flow===k?"#fff":C.black, transition:"all 0.15s", transform:flow===k?"translate(-2px,-2px)":"none" }}>{v.label}</button>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
        {f.steps.map((s,i)=>(
          <div key={s.id} style={{ display:"flex", alignItems:"stretch", gap:10 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:24, flexShrink:0 }}>
              <div style={{ width:16, height:16, borderRadius:s.type==="crisis"?0:"50%", background:typeColors[s.type], border:`2px solid ${C.black}`, flexShrink:0 }} />
              {i<f.steps.length-1 && <div style={{ width:3, flex:1, background:C.black, marginTop:2 }} />}
            </div>
            <div style={{ flex:1, padding:"10px 16px", background:s.type==="crisis"?"#FEF2F2":C.white, border:s.type==="crisis"?`3px solid #EF4444`:BORDER, boxShadow:SHADOW, marginBottom:2 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                <div style={{ fontSize:13, fontWeight:900, fontFamily:BF, color:s.type==="crisis"?"#DC2626":C.black }}>{s.label}</div>
                <div style={{ padding:"2px 8px", background:typeColors[s.type], border:`2px solid ${C.black}`, fontSize:8, fontWeight:900, fontFamily:BF, textTransform:"uppercase" }}>{s.type}</div>
              </div>
              <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, color:C.gray, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NeuroBridgePlatform() {
  const [mod, setMod] = useState("screening");
  const [gameStep, setGameStep] = useState(0);
  const [learnMode, setLearnMode] = useState("visual");
  const [empathyStep, setEmpathyStep] = useState(0);

  const NC = { bg:"#FFFBF5", card:"#fff", primary:"#7C3AED", warm:"#F59E0B", text:"#1E293B", textMid:"#475569", textLight:"#94A3B8", border:"#E8E0D4", success:"#10B981" };

  function ScreeningGame() {
    const games = [
      { title:"🎨 Pattern Spotter", desc:"Find the odd one out!", prompt:"Which shape doesn't belong?", items:["🔵","🔵","🔴","🔵"], answer:2, measures:"Pattern recognition speed & accuracy" },
      { title:"📖 Word Explorer", desc:"Read and tap the matching picture", prompt:"Which picture matches the word 'butterfly'?", items:["🌸","🦋","🐛","🌈"], answer:1, measures:"Reading decoding speed & visual-text mapping" },
      { title:"🔊 Sound Detective", desc:"Listen and remember!", prompt:"Tap the sounds in the order you heard them:", items:["🥁","🔔","🎵","🎺"], answer:0, measures:"Auditory processing & working memory" },
      { title:"⏱️ Focus Challenge", desc:"Tap the stars — ignore the distractions!", prompt:"Tap only the ⭐ (not the 💫):", items:["⭐","💫","⭐","💫","⭐","💫"], answer:0, measures:"Sustained attention & impulse control" },
    ];
    const g = games[gameStep];
    const [tapped, setTapped] = useState(null);

    return (
      <div style={{ background:"linear-gradient(135deg, #FFF7ED, #FDF2F8)", borderRadius:20, overflow:"hidden", border:`2px solid ${NC.border}` }}>
        <div style={{ padding:"14px 20px", background:"linear-gradient(135deg, #7C3AED, #EC4899)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>🧩 NeuroBridge Games</span>
          <span style={{ fontSize:10, color:"rgba(255,255,255,0.8)", fontFamily:SF }}>Game {gameStep+1} of {games.length}</span>
        </div>
        <div style={{ padding:24, textAlign:"center" }}>
          <div style={{ fontSize:20, fontWeight:700, color:NC.text, fontFamily:SF, marginBottom:4 }}>{g.title}</div>
          <div style={{ fontSize:13, color:NC.textMid, fontFamily:SF, marginBottom:20 }}>{g.desc}</div>
          <div style={{ fontSize:15, fontWeight:600, color:NC.text, fontFamily:SF, marginBottom:16 }}>{g.prompt}</div>
          <div style={{ display:"flex", justifyContent:"center", gap:12, marginBottom:20, flexWrap:"wrap" }}>
            {g.items.map((item,i)=>(
              <div key={i} onClick={()=>setTapped(i)} style={{ width:64, height:64, borderRadius:16, background:tapped===i?(i===g.answer?"#D1FAE5":"#FEE2E2"):NC.card, border:`2px solid ${tapped===i?(i===g.answer?"#10B981":"#EF4444"):NC.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, cursor:"pointer", transition:"all 0.2s", boxShadow:tapped===i?"0 4px 12px rgba(0,0,0,0.1)":"none" }}>
                {item}
              </div>
            ))}
          </div>
          {tapped !== null && (
            <div style={{ padding:"12px 18px", borderRadius:12, background:tapped===g.answer?"#ECFDF5":"#FEF2F2", border:`1px solid ${tapped===g.answer?"#A7F3D0":"#FECACA"}`, marginBottom:16 }}>
              <div style={{ fontSize:12, fontWeight:600, fontFamily:SF, color:tapped===g.answer?"#065F46":"#991B1B" }}>
                {tapped===g.answer?"✓ Great job!":"Try again!"}
              </div>
            </div>
          )}
          <div style={{ padding:"8px 14px", borderRadius:8, background:"#F5F3FF", border:"1px solid #DDD6FE", fontSize:10, fontFamily:SF, color:"#7C3AED", display:"inline-block", marginBottom:16 }}>
            📊 Measuring: {g.measures}
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:4, marginBottom:12 }}>
            {games.map((_,i)=>(<div key={i} style={{ width:i===gameStep?20:8, height:8, borderRadius:4, background:i<=gameStep?"#7C3AED":"#E2E8F0", transition:"all 0.3s", cursor:"pointer" }} onClick={()=>{setGameStep(i);setTapped(null)}} />))}
          </div>
          <button onClick={()=>{setGameStep((gameStep+1)%games.length);setTapped(null)}} style={{ padding:"10px 24px", borderRadius:10, background:"#7C3AED", border:"none", color:"#fff", fontSize:13, fontWeight:600, fontFamily:SF, cursor:"pointer" }}>Next Game →</button>
        </div>
      </div>
    );
  }

  function LearningHub() {
    const modes = [
      { id:"visual", icon:"👁️", label:"Visual", color:"#3B82F6", content:"The water cycle starts when the ☀️ sun heats water in oceans and lakes. The water turns into tiny droplets that float up as 💨 vapor. High up, it gets cold and droplets form ☁️ clouds. When clouds get heavy, water falls back as 🌧️ rain.", format:"Illustrated infographic with icons replacing key concepts" },
      { id:"audio", icon:"🔊", label:"Auditory", color:"#10B981", content:"▶️ 'Imagine you're standing by a lake on a sunny day. Feel the warmth? That heat is pulling tiny invisible droplets of water up, up, up into the sky...'", format:"Narrated story with sound effects — rain sounds, wind, splashing" },
      { id:"tactile", icon:"🤲", label:"Tactile/Interactive", color:"#F59E0B", content:"📦 Kit includes: cotton balls (clouds), spray bottle (rain), lamp (sun), blue tray (ocean). Students physically move water through the cycle.", format:"Physical classroom kit + guided activity worksheet" },
    ];
    const active = modes.find(m=>m.id===learnMode);

    return (
      <div style={{ background:"#F0F9FF", borderRadius:20, overflow:"hidden", border:`2px solid #BAE6FD` }}>
        <div style={{ padding:"14px 20px", background:"#0369A1", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>📚 Multisensory Learning Hub</span>
          <span style={{ fontSize:10, color:"rgba(255,255,255,0.7)", fontFamily:SF }}>Topic: Water Cycle</span>
        </div>
        <div style={{ padding:20 }}>
          <div style={{ fontSize:12, fontWeight:600, fontFamily:SF, color:NC.textMid, marginBottom:12 }}>Same lesson, three processing styles — tap to switch:</div>
          <div style={{ display:"flex", gap:8, marginBottom:20 }}>
            {modes.map(m=>(
              <div key={m.id} onClick={()=>setLearnMode(m.id)} style={{ flex:1, padding:"14px 10px", borderRadius:12, background:learnMode===m.id?`${m.color}15`:NC.card, border:`2px solid ${learnMode===m.id?m.color:"#E2E8F0"}`, textAlign:"center", cursor:"pointer", transition:"all 0.2s" }}>
                <div style={{ fontSize:24, marginBottom:4 }}>{m.icon}</div>
                <div style={{ fontSize:11, fontWeight:700, fontFamily:SF, color:learnMode===m.id?m.color:NC.textLight }}>{m.label}</div>
              </div>
            ))}
          </div>
          <div style={{ padding:"20px", borderRadius:14, background:NC.card, border:`2px solid ${active.color}30`, minHeight:120 }}>
            <div style={{ fontSize:14, lineHeight:1.8, fontFamily:SF, color:NC.text }}>{active.content}</div>
            <div style={{ marginTop:14, padding:"8px 14px", borderRadius:8, background:`${active.color}10`, border:`1px solid ${active.color}30`, fontSize:10, fontFamily:SF, color:active.color, fontWeight:600 }}>
              Format: {active.format}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function EmpathySim() {
    const steps = [
      { title:"Normal Classroom", desc:"Read this sentence clearly:", content:"The quick brown fox jumps over the lazy dog.", style:{}, hint:"Easy, right? This is your baseline." },
      { title:"Dyslexia Simulation", desc:"Now try reading this:", content:"Teh qiuck borwn fxo jmups oevr teh lzay dgo.", style:{ letterSpacing:"0.15em", fontStyle:"italic" }, hint:"Letters scramble and swap. Imagine decoding every sentence like this, all day." },
      { title:"Sensory Overload", desc:"Read the text while everything competes for your attention:", content:"The water cycle is when the sun heats", style:{ animation:"shake 0.3s infinite" }, hint:"Background noise, flickering lights, someone tapping their pen — this is a classroom for a child with sensory processing differences.", overlay:true },
      { title:"Reflection", desc:"How did that feel?", content:null, hint:"Now imagine you're 7 years old. You've done this for 4 hours. Your teacher says 'just try harder.' Your classmates finished 20 minutes ago.", isReflection:true },
    ];
    const s = steps[empathyStep];

    return (
      <div style={{ background:"#F0FDF4", borderRadius:20, overflow:"hidden", border:`2px solid #A7F3D0` }}>
        <div style={{ padding:"14px 20px", background:"#059669", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:SF }}>🫂 Empathy Simulator</span>
          <span style={{ fontSize:10, color:"rgba(255,255,255,0.7)", fontFamily:SF }}>Step {empathyStep+1} of {steps.length}</span>
        </div>
        <style>{`@keyframes shake { 0%{transform:translate(0,0)} 25%{transform:translate(1px,-1px)} 50%{transform:translate(-1px,1px)} 75%{transform:translate(1px,0)} }`}</style>
        <div style={{ padding:24, textAlign:"center", position:"relative" }}>
          <div style={{ fontSize:18, fontWeight:700, color:NC.text, fontFamily:SF, marginBottom:6 }}>{s.title}</div>
          <div style={{ fontSize:13, color:NC.textMid, fontFamily:SF, marginBottom:20 }}>{s.desc}</div>
          {s.content && (
            <div style={{ position:"relative" }}>
              {s.overlay && <div style={{ position:"absolute", inset:0, background:"repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(239,68,68,0.05) 10px, rgba(239,68,68,0.05) 20px)", borderRadius:12, pointerEvents:"none" }} />}
              <div style={{ padding:"24px 20px", borderRadius:14, background:NC.card, border:`1px solid ${NC.border}`, fontSize:20, fontFamily:"Georgia, serif", lineHeight:1.8, color:NC.text, ...s.style }}>
                {s.content}
              </div>
            </div>
          )}
          {s.isReflection && (
            <div style={{ padding:20, borderRadius:14, background:"#FEF3C7", border:"2px solid #FDE68A" }}>
              <div style={{ fontSize:36, marginBottom:12 }}>🤔</div>
              <div style={{ fontSize:14, fontWeight:600, fontFamily:SF, color:"#92400E", lineHeight:1.7 }}>{s.hint}</div>
            </div>
          )}
          {!s.isReflection && (
            <div style={{ marginTop:14, padding:"10px 16px", borderRadius:10, background:"#F5F3FF", border:"1px solid #DDD6FE", fontSize:12, fontFamily:SF, color:"#7C3AED", lineHeight:1.5 }}>{s.hint}</div>
          )}
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:20 }}>
            <button onClick={()=>{if(empathyStep>0)setEmpathyStep(empathyStep-1)}} disabled={empathyStep===0} style={{ padding:"8px 20px", borderRadius:8, background:empathyStep===0?"#F1F5F9":"#EFF6FF", border:`1px solid ${empathyStep===0?"#E2E8F0":"#93C5FD"}`, fontSize:12, fontWeight:600, fontFamily:SF, color:empathyStep===0?"#CBD5E1":"#3B82F6", cursor:empathyStep===0?"default":"pointer" }}>← Prev</button>
            <button onClick={()=>{if(empathyStep<steps.length-1)setEmpathyStep(empathyStep+1)}} disabled={empathyStep===steps.length-1} style={{ padding:"8px 20px", borderRadius:8, background:empathyStep===steps.length-1?"#ECFDF5":"#059669", border:`1px solid ${empathyStep===steps.length-1?"#A7F3D0":"#059669"}`, fontSize:12, fontWeight:600, fontFamily:SF, color:empathyStep===steps.length-1?"#059669":"#fff", cursor:empathyStep===steps.length-1?"default":"pointer" }}>
              {empathyStep===steps.length-1?"✓ Complete":"Next →"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id:"screening", label:"🧩 Screening Game", color:"#7C3AED" },
    { id:"learning", label:"📚 Learning Hub", color:"#0369A1" },
    { id:"empathy", label:"🫂 Empathy Sim", color:"#059669" },
  ];

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:12, justifyContent:"center", flexWrap:"wrap" }}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setMod(t.id)} style={{ padding:"7px 16px", background:mod===t.id?t.color:C.white, border:BORDER, boxShadow:mod===t.id?SHADOW_LG:SHADOW, fontSize:11, fontWeight:900, fontFamily:BF, textTransform:"uppercase", cursor:"pointer", color:mod===t.id?"#fff":C.black, transition:"all 0.15s", transform:mod===t.id?"translate(-2px,-2px)":"none" }}>{t.label}</button>
        ))}
      </div>
      <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:12 }}>
        {mod==="screening"?"Play the games — each measures different cognitive patterns":mod==="learning"?"Switch between Visual, Auditory, and Tactile modes for the same lesson":"Experience what reading with dyslexia or sensory overload actually feels like"}
      </div>
      {mod==="screening" && <ScreeningGame />}
      {mod==="learning" && <LearningHub />}
      {mod==="empathy" && <EmpathySim />}
    </div>
  );
}

function NeuroBridgeModel() {
  const [hovSegment, setHovSegment] = useState(null);
  const segments = [
    { id:"earn", label:"Revenue Streams (₹3 earned)", color:"#7C3AED", items:[
      { name:"Private School Subscriptions", amount:"₹15,000/yr per school", icon:"🏫" },
      { name:"Urban Parent Premium Plan", amount:"₹299/mo per family", icon:"👨‍👩‍👧" },
      { name:"Physical Classroom Kits", amount:"₹2,500/kit (₹800 cost)", icon:"📦" },
      { name:"Corporate CSR Empathy Workshops", amount:"₹50,000/session", icon:"🏢" },
    ]},
    { id:"fund", label:"Subsidized Access (₹1 funded)", color:"#10B981", items:[
      { name:"Government School Free Access", amount:"100% free — unlimited", icon:"🏫" },
      { name:"Low-Income Family Screening", amount:"Free gamified screening", icon:"👨‍👩‍👧" },
      { name:"Rural Teacher Training", amount:"Free empathy workshops", icon:"👩‍🏫" },
      { name:"Specialist Referral Directory", amount:"Free — localized listings", icon:"🏥" },
    ]},
  ];

  return (
    <div>
      <div style={{ fontSize:10, fontWeight:900, fontFamily:BF, textTransform:"uppercase", letterSpacing:"0.1em", textAlign:"center", opacity:0.5, marginBottom:14 }}>
        Hybrid Social Enterprise Model — every ₹3 earned funds ₹1 of free access
      </div>
      {/* Ratio visual */}
      <div style={{ display:"flex", marginBottom:20, border:BORDER, overflow:"hidden", height:40 }}>
        <div style={{ flex:3, background:C.purple, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:900, fontFamily:BF, color:"#fff" }}>₹3 EARNED</div>
        <div style={{ width:4, background:C.black }} />
        <div style={{ flex:1, background:"#10B981", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:900, fontFamily:BF, color:"#fff" }}>₹1 FREE</div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {segments.map(seg=>(
          <div key={seg.id} onMouseEnter={()=>setHovSegment(seg.id)} onMouseLeave={()=>setHovSegment(null)}>
            <div style={{ padding:"12px 16px", background:seg.color, border:BORDER, boxShadow:SHADOW, marginBottom:8 }}>
              <div style={{ fontSize:12, fontWeight:900, fontFamily:BF, color:"#fff" }}>{seg.label}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {seg.items.map((item,i)=>(
                <div key={i} style={{ padding:"12px 14px", background:C.white, border:BORDER, boxShadow:hovSegment===seg.id?SHADOW_LG:SHADOW, display:"flex", alignItems:"center", gap:10, transition:"all 0.15s" }}>
                  <div style={{ fontSize:20, flexShrink:0 }}>{item.icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12, fontWeight:800, fontFamily:BF }}>{item.name}</div>
                    <div style={{ fontSize:10, fontWeight:600, fontFamily:BF, color:seg.color, marginTop:2 }}>{item.amount}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop:16, padding:"16px 20px", background:C.yellow, border:BORDER, boxShadow:SHADOW, textAlign:"center" }}>
        <div style={{ fontSize:13, fontWeight:900, fontFamily:BF }}>Sustainability = Impact at Scale</div>
        <div style={{ fontSize:11, fontWeight:600, fontFamily:BF, opacity:0.7, marginTop:4 }}>Purpose-driven revenue ensures the mission doesn't depend on grants alone. Every paying customer directly funds a child who can't pay.</div>
      </div>
    </div>
  );
}

// GENERIC BRUTALIST VISUALS
// ═══════════════════════════════════════
function BrutalistVisual({ type, color }) {
  if (type === "insightflow-heuristic") return <HeuristicEvaluation />;
  if (type === "insightflow-wireframes") return <WireframeGrid />;
  if (type === "insightflow-cardsort") return <CardSortPOC />;
  if (type === "insightflow-dashboard") return <DashboardPOC />;
  if (type === "mindpath-research") return <MindPathResearch />;
  if (type === "mindpath-questionnaires") return <MindPathQuestionnaires />;
  if (type === "mindpath-personas") return <MindPathPersonas />;
  if (type === "mindpath-flows") return <MindPathFlows />;
  if (type === "mindpath-iterations") return <MindPathIterations />;
  if (type === "mindpath-solution") return <MindPathSolution />;
  if (type === "neurobridge-research") return <NeuroBridgeResearch />;
  if (type === "neurobridge-marketdata") return <NeuroBridgeMarketData />;
  if (type === "neurobridge-competitive") return <NeuroBridgeCompetitive />;
  if (type === "neurobridge-personas") return <NeuroBridgePersonas />;
  if (type === "neurobridge-questionnaires") return <NeuroBridgeQuestionnaires />;
  if (type === "neurobridge-flows") return <NeuroBridgeFlows />;
  if (type === "neurobridge-platform") return <NeuroBridgePlatform />;
  if (type === "neurobridge-model") return <NeuroBridgeModel />;

  if (type === "research") {
    return (
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        {["Executive", "Manager", "Analyst"].map((p, i) => (
          <div key={p} style={{ width: 150, padding: 16, background: i === 1 ? color : C.white, border: BORDER, boxShadow: SHADOW, transform: `rotate(${[-2,1,-1][i]}deg)` }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{["🧑‍💼","👩‍💻","🧑‍🔬"][i]}</div>
            <div style={{ fontSize: 13, fontWeight: 900, fontFamily: BF, textTransform: "uppercase" }}>{p}</div>
            <div style={{ marginTop: 8, height: 4, background: C.black, width: "70%" }} />
            <div style={{ marginTop: 4, height: 4, background: C.black, width: "50%", opacity: 0.3 }} />
          </div>
        ))}
      </div>
    );
  }
  if (type === "process") {
    return (
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", alignItems: "center" }}>
        {["Discover","Define","Design","Deliver"].map((phase, i) => (
          <div key={phase} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ padding: "14px 18px", background: i === 2 ? color : C.white, border: BORDER, boxShadow: SHADOW, fontFamily: BF, fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>
              <div style={{ fontSize: 9, opacity: 0.5, marginBottom: 4 }}>0{i + 1}</div>{phase}
            </div>
            {i < 3 && <span style={{ fontSize: 22, fontWeight: 900 }}>→</span>}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div style={{ display: "flex", gap: 16, justifyContent: "center", alignItems: "flex-end", flexWrap: "wrap" }}>
      {[{ w: 90, h: 160, l: "MOBILE" }, { w: 200, h: 130, l: "DESKTOP" }, { w: 90, h: 160, l: "TABLET" }].map((s, i) => (
        <div key={i} style={{ width: s.w, height: s.h, background: C.white, border: BORDER, boxShadow: SHADOW, padding: 10, display: "flex", flexDirection: "column", transform: `rotate(${[-1,0,1][i]}deg)` }}>
          <div style={{ height: 5, width: "40%", background: color, marginBottom: 6 }} />
          <div style={{ height: 3, width: "80%", background: C.grayLight, marginBottom: 3 }} />
          <div style={{ height: 3, width: "60%", background: C.grayLight }} />
          <div style={{ flex: 1, background: C.cream, border: `2px solid ${C.grayLight}`, marginTop: 6 }} />
          <div style={{ fontSize: 8, fontWeight: 900, fontFamily: BF, textAlign: "center", marginTop: 6, letterSpacing: "0.1em" }}>{s.l}</div>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════
// LAYOUT: SIDEBAR
// ═══════════════════════════════════════
function Sidebar({ active, onNav, open, onClose }) {
  return (
    <>
      {open && <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 90 }} />}
      <nav style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: 290, background: C.yellow, borderRight: BORDER_THICK, zIndex: 100, transform: open ? "translateX(0)" : "translateX(-100%)", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)", display: "flex", flexDirection: "column", overflow: "auto" }}>
        <div style={{ padding: "28px 24px 22px", borderBottom: BORDER }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, background: C.black, border: BORDER, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 22, color: C.yellow, fontFamily: BF, boxShadow: SHADOW }}>A</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 16, fontFamily: BF }}>Akansha Paul</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.black, opacity: 0.55, fontFamily: BF }}>Product Designer</div>
            </div>
          </div>
        </div>
        <div style={{ padding: "20px 16px", flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 900, letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 8px 14px", fontFamily: BF, opacity: 0.5 }}>MENU</div>
          {[{ id: "home", label: "Home", icon: "⌂" }, { id: "about", label: "About Me", icon: "☻" }, { id: "contact", label: "Contact", icon: "✉" }].map(item => (
            <button key={item.id} onClick={() => { onNav(item.id === "home" ? null : item.id); onClose(); }}
              style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "11px 12px", background: "transparent", border: "3px solid transparent", cursor: "pointer", fontSize: 14, fontWeight: 800, fontFamily: BF, textAlign: "left", color: C.black, transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.boxShadow = SHADOW; e.currentTarget.style.border = BORDER; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.border = "3px solid transparent"; }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span> {item.label}
            </button>
          ))}
          <div style={{ fontSize: 10, fontWeight: 900, letterSpacing: "0.15em", textTransform: "uppercase", padding: "28px 8px 14px", fontFamily: BF, opacity: 0.5 }}>CASE STUDIES</div>
          {projects.map(p => (
            <button key={p.id} onClick={() => { onNav(p.id); onClose(); }}
              style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", background: active === p.id ? C.white : "transparent", border: active === p.id ? BORDER : "3px solid transparent", boxShadow: active === p.id ? SHADOW : "none", cursor: "pointer", fontSize: 13, fontWeight: 800, fontFamily: BF, textAlign: "left", color: C.black, transition: "all 0.15s" }}
              onMouseEnter={e => { if (active !== p.id) e.currentTarget.style.background = "rgba(255,255,255,0.5)"; }}
              onMouseLeave={e => { if (active !== p.id) e.currentTarget.style.background = "transparent"; }}>
              <span style={{ fontSize: 16 }}>{p.emoji}</span> {p.title}
            </button>
          ))}
        </div>
        <div style={{ padding: "16px 24px 24px", borderTop: BORDER }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", background: C.lime, border: BORDER, boxShadow: "3px 3px 0 #1A1A1A" }}>
            <span style={{ fontSize: 10 }}>●</span>
            <span style={{ fontSize: 11, fontWeight: 900, fontFamily: BF, letterSpacing: "0.05em" }}>OPEN TO WORK</span>
          </div>
        </div>
      </nav>
    </>
  );
}

// ═══════════════════════════════════════
// LAYOUT: HERO
// ═══════════════════════════════════════
function Hero({ onExplore }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden", padding: "0 clamp(24px,5vw,80px)", background: `repeating-linear-gradient(0deg, transparent, transparent 39px, ${C.grayLight} 39px, ${C.grayLight} 40px)` }}>
      <div style={{ position: "absolute", top: 60, right: "8%", width: 120, height: 120, background: C.yellow, border: BORDER, boxShadow: SHADOW_XL, borderRadius: "50%", opacity: loaded ? 1 : 0, transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.5s" }} />
      <div style={{ position: "absolute", bottom: 120, right: "15%", width: 80, height: 80, background: C.pink, border: BORDER, boxShadow: SHADOW, opacity: loaded ? 1 : 0, transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.7s" }} />
      <div style={{ position: "absolute", top: "40%", right: "5%", width: 60, height: 60, background: C.blue, border: BORDER, boxShadow: SHADOW, transform: "rotate(45deg)", opacity: loaded ? 1 : 0, transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.6s" }} />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 800 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", background: C.lime, border: BORDER, boxShadow: SHADOW, fontSize: 12, fontWeight: 900, fontFamily: BF, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 36, opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0) rotate(-1deg)" : "translateY(20px)", transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)" }}>
          <span>●</span> Available for hire
        </div>
        <h1 style={{ fontSize: "clamp(42px,7vw,80px)", fontWeight: 900, fontFamily: BF, lineHeight: 1.0, letterSpacing: "-0.04em", color: C.black, margin: 0, opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(40px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s" }}>
          I design products that{" "}<span style={{ background: C.yellow, padding: "0 12px", border: BORDER, boxShadow: SHADOW, display: "inline-block", transform: "rotate(-1deg)" }}>sell</span>{" "}themselves
        </h1>
        <p style={{ fontSize: "clamp(15px,2vw,18px)", color: C.gray, lineHeight: 1.75, maxWidth: 580, margin: "28px 0 0", fontFamily: RF, fontWeight: 500, opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(40px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s" }}>
          After 4 years in SaaS marketing & pre-sales, I kept redesigning pitch decks because the product UX couldn't sell itself. So I decided to fix the source. Now I bring business strategy, user empathy, and research rigor to every pixel.
        </p>

        {/* My Path micro-section */}
        <div style={{ marginTop: 24, padding: "14px 20px", background: C.white, border: BORDER, boxShadow: SHADOW, maxWidth: 560, opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(40px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.25s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16 }}>💡</span>
            <span style={{ fontSize: 12, fontWeight: 600, fontFamily: RF, color: "#4B5563", lineHeight: 1.6 }}>
              I understand funnels, conversion, stakeholder objections, and competitive positioning — the business layer most designers never see. That's what makes my design work different.
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap", opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(40px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s" }}>
          <button onClick={onExplore} style={{ padding: "16px 32px", background: C.black, border: BORDER, color: C.yellow, fontSize: 14, fontWeight: 900, fontFamily: BF, cursor: "pointer", boxShadow: SHADOW_LG, textTransform: "uppercase", transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = SHADOW_XL; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translate(0,0)"; e.currentTarget.style.boxShadow = SHADOW_LG; }}>
            View Case Studies →
          </button>
          <a href="https://docs.google.com/document/d/1QnQHJg5tKxCCNBu1Lll4_z9jLnvDYI70hHlK2kNjSfo/edit?tab=t.0" target="_blank" rel="noopener noreferrer" style={{ padding: "16px 32px", background: C.white, border: BORDER, color: C.black, fontSize: 14, fontWeight: 900, fontFamily: BF, cursor: "pointer", boxShadow: SHADOW_LG, textTransform: "uppercase", transition: "all 0.15s", textDecoration: "none", display: "inline-block" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = SHADOW_XL; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translate(0,0)"; e.currentTarget.style.boxShadow = SHADOW_LG; }}>
            Download Resume
          </a>
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 48, flexWrap: "wrap", opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(40px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s" }}>
          {[{ num: "4+", label: "Years in SaaS", bg: C.yellow }, { num: "6+", label: "Projects Shipped", bg: C.blue }, { num: "2+", label: "Years in Design", bg: C.pink }].map((s, i) => (
            <div key={i} style={{ padding: "16px 24px", background: s.bg, border: BORDER, boxShadow: SHADOW, transform: `rotate(${[-1,1,-2][i]}deg)` }}>
              <div style={{ fontSize: 32, fontWeight: 900, fontFamily: BF }}>{s.num}</div>
              <div style={{ fontSize: 11, fontWeight: 800, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// LAYOUT: PROJECT CARD
// ═══════════════════════════════════════
function ProjectCard({ project, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: C.white, border: BORDER_THICK, cursor: "pointer", boxShadow: hov ? SHADOW_XL : SHADOW_LG, transform: hov ? "translate(-3px,-3px)" : "translate(0,0)", transition: "all 0.2s", overflow: "hidden" }}>
      <div style={{ height: 180, background: project.color, borderBottom: BORDER, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.08, backgroundImage: `repeating-linear-gradient(45deg, ${C.black} 0, ${C.black} 1px, transparent 1px, transparent 12px)` }} />
        <span style={{ fontSize: 72, filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.2))", transform: hov ? "scale(1.15) rotate(-5deg)" : "scale(1)", transition: "transform 0.3s" }}>{project.emoji}</span>
      </div>
      <div style={{ padding: "24px 24px 28px" }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {project.tags.slice(0, 3).map(t => (
            <span key={t} style={{ padding: "3px 8px", background: project.colorLight, border: `2px solid ${C.black}`, fontSize: 9, fontWeight: 900, fontFamily: BF, textTransform: "uppercase" }}>{t}</span>
          ))}
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 900, fontFamily: BF, margin: 0, color: C.black }}>{project.title}</h3>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.gray, marginTop: 4, fontFamily: BF }}>{project.tagline}</div>
        
        {/* Solo scope tag */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
          <span style={{ padding: "3px 10px", background: C.cream, border: `1.5px solid ${C.grayLight}`, fontSize: 10, fontWeight: 700, fontFamily: RF, color: "#6B7280" }}>Solo · End-to-end</span>
          <span style={{ padding: "3px 10px", background: C.cream, border: `1.5px solid ${C.grayLight}`, fontSize: 10, fontWeight: 700, fontFamily: RF, color: "#6B7280" }}>{project.timeline}</span>
        </div>

        <p style={{ fontSize: 13, color: "#6B7280", marginTop: 12, lineHeight: 1.6, fontFamily: RF, fontWeight: 400 }}>{project.subtitle.length > 120 ? project.subtitle.slice(0, 120) + "..." : project.subtitle}</p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 16, padding: "8px 16px", background: hov ? C.black : C.cream, border: BORDER, boxShadow: "3px 3px 0 #1A1A1A", color: hov ? C.yellow : C.black, fontSize: 11, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", transition: "all 0.2s" }}>
          Read Case Study →
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// LAYOUT: CASE STUDY VIEW
// ═══════════════════════════════════════
function CaseStudy({ project, onBack }) {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [expandedTexts, setExpandedTexts] = useState({});
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRefs = useRef([]);

  useEffect(() => { setLoaded(false); setTimeout(() => setLoaded(true), 50); }, [project.id]);

  // Responsive check
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => { setLoaded(false); setTimeout(() => setLoaded(true), 50); }, [project.id]);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const offsets = sectionRefs.current.map(ref => ref ? ref.getBoundingClientRect().top : 9999);
      const closest = offsets.findIndex((o, i) => o > -100 && o < 300);
      if (closest >= 0) setActiveSection(closest);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [project.id]);

  const scrollToSection = (i) => {
    sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleText = (id) => setExpandedTexts(p => ({ ...p, [id]: !p[id] }));

  // Generate crisp short labels for sidebar from section titles
  const shortLabel = (title) => {
    const map = {
      "Auditing the Original Dashboard": "Audit",
      "Heuristic Evaluation — 23 Issues Mapped": "Heuristic Evaluation",
      "Key Challenges": "Challenges",
      "Design Process — Layout Exploration": "Layout Exploration",
      "Card Sorting — Information Hierarchy": "Card Sorting",
      "Redesigned Widget Dashboard": "Widget Dashboard",
      "Redesign Impact": "Impact",
      "Research & Discovery": "Research",
      "Research Questionnaires": "Questionnaires",
      "User Personas & Journey Map": "Personas & Journey",
      "Design Process — Information Architecture & User Flows": "IA & User Flows",
      "Iterations & Pivots — Design Is Not Linear": "Iterations & Pivots",
      "The Solution — Three Integrated Pillars": "Solution",
      "Estimated Impact": "Est. Impact",
      "India Market Data & Investor Insights": "Market Data",
      "Competitive Landscape & Gap Analysis": "Competitive Analysis",
      "User Personas & Empathy Maps": "Personas & Empathy",
      "Design Process — Three Pillars Architecture": "Three Pillars",
      "The Platform — Interactive Prototypes": "Platform Prototype",
      "Sustainability Model": "Sustainability",
    };
    return map[title] || (title.length > 22 ? title.split("—")[0].trim().slice(0, 22) : title);
  };

  const navItems = [
    { label: "Overview" },
    ...project.sections.map(s => ({ label: shortLabel(s.title) })),
  ];

  // Truncate helper: show first 180 chars then "Read more"
  const TruncText = ({ text, id }) => {
    const isLong = text && text.length > 200;
    const isExpanded = expandedTexts[id];
    if (!text) return null;
    return (
      <div>
        <p style={{ fontSize: 15, fontFamily: RF, lineHeight: 1.85, margin: "0 0 8px", fontWeight: 400, color: "#4B5563", maxWidth: 680 }}>
          {isLong && !isExpanded ? text.slice(0, 200) + "..." : text}
        </p>
        {isLong && (
          <button onClick={(e) => { e.stopPropagation(); toggleText(id); }} style={{ background: "none", border: "none", padding: "4px 0", fontSize: 12, fontWeight: 700, fontFamily: BF, color: project.color, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 16, height: 16, borderRadius: "50%", background: `${project.color}20`, border: `1.5px solid ${project.color}`, fontSize: 10, lineHeight: 1 }}>
              {isExpanded ? "−" : "+"}
            </span>
            {isExpanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    );
  };

  return (
    <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
      
      {/* ── BREADCRUMBS ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", padding: 0, fontSize: 12, fontWeight: 600, fontFamily: RF, color: "#9CA3AF", cursor: "pointer", transition: "color 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.color = project.color}
          onMouseLeave={e => e.currentTarget.style.color = "#9CA3AF"}>
          Home
        </button>
        <span style={{ fontSize: 11, color: "#D1D5DB" }}>/</span>
        <button onClick={onBack} style={{ background: "none", border: "none", padding: 0, fontSize: 12, fontWeight: 600, fontFamily: RF, color: "#9CA3AF", cursor: "pointer", transition: "color 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.color = project.color}
          onMouseLeave={e => e.currentTarget.style.color = "#9CA3AF"}>
          Projects
        </button>
        <span style={{ fontSize: 11, color: "#D1D5DB" }}>/</span>
        <span style={{ fontSize: 12, fontWeight: 700, fontFamily: RF, color: C.black }}>{project.title}</span>
      </div>

      {/* Hero banner — compact */}
      <div style={{ background: project.color, border: BORDER_THICK, boxShadow: SHADOW_XL, padding: "clamp(32px,4vw,56px) clamp(24px,4vw,40px)", position: "relative", overflow: "hidden", marginBottom: 32 }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: `repeating-linear-gradient(45deg, ${C.black} 0, ${C.black} 1px, transparent 1px, transparent 16px)` }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
            {project.tags.map(t => <span key={t} style={{ padding: "4px 10px", background: C.white, border: BORDER, fontSize: 9, fontWeight: 900, fontFamily: BF, textTransform: "uppercase" }}>{t}</span>)}
          </div>
          <h1 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 900, fontFamily: BF, color: C.black, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.15, maxWidth: 650 }}>{project.title} — {project.tagline}</h1>
          <p style={{ fontSize: 14, color: C.black, opacity: 0.6, marginTop: 12, lineHeight: 1.6, maxWidth: 550, fontFamily: RF, fontWeight: 500 }}>{project.subtitle}</p>
        </div>
      </div>

      {/* SIDEBAR + CONTENT LAYOUT */}
      <div style={{ display: "flex", gap: 0, alignItems: "flex-start" }}>
        
        {/* ── STICKY SIDEBAR NAV (desktop) / FLOATING NAV (mobile) ── */}
        {!isMobile ? (
          <div style={{ width: 180, flexShrink: 0, position: "sticky", top: 72, alignSelf: "flex-start" }}>
            <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", padding: "8px 0 16px", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: RF, color: "#9CA3AF", transition: "color 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.color = project.color}
              onMouseLeave={e => e.currentTarget.style.color = "#9CA3AF"}>
              ← All Projects
            </button>
            <div style={{ borderTop: `2px solid ${C.grayLight}`, paddingTop: 12, marginBottom: 4 }}>
              {navItems.map((item, i) => {
                const isActive = activeSection === i;
                return (
                  <button key={i} onClick={() => scrollToSection(i)}
                    style={{
                      display: "block", width: "100%", textAlign: "left",
                      padding: "7px 12px", marginBottom: 1,
                      background: "transparent", border: "none", cursor: "pointer",
                      fontSize: 12, fontWeight: isActive ? 800 : 500,
                      fontFamily: RF, color: isActive ? C.black : "#9CA3AF",
                      borderLeft: isActive ? `3px solid ${project.color}` : "3px solid transparent",
                      transition: "all 0.15s", lineHeight: 1.4,
                    }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = "#6B7280"; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = "#9CA3AF"; }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile: floating section nav button */
          <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 90 }}>
            <button onClick={() => setShowMobileNav(!showMobileNav)} style={{ width: 48, height: 48, borderRadius: "50%", background: project.color, border: BORDER, boxShadow: SHADOW_LG, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18, color: C.white }}>
              {showMobileNav ? "×" : "☰"}
            </button>
            {showMobileNav && (
              <div style={{ position: "absolute", bottom: 56, right: 0, width: 200, background: C.white, border: BORDER, boxShadow: SHADOW_XL, padding: "8px 0", maxHeight: "60vh", overflowY: "auto" }}>
                {navItems.map((item, i) => (
                  <button key={i} onClick={() => { scrollToSection(i); setShowMobileNav(false); }}
                    style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 16px", background: activeSection === i ? `${project.color}15` : "transparent", border: "none", borderLeft: activeSection === i ? `3px solid ${project.color}` : "3px solid transparent", cursor: "pointer", fontSize: 12, fontWeight: activeSection === i ? 800 : 500, fontFamily: RF, color: activeSection === i ? C.black : "#6B7280" }}>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── MAIN CONTENT ── */}
        <div style={{ flex: 1, minWidth: 0, paddingLeft: isMobile ? 0 : 32 }}>
          
          {/* Meta + Visual Timeline */}
          <div style={{ marginBottom: 36 }}>
            {/* Role & scope row */}
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
              {[
                { label: "Role", value: project.role, icon: "👤" },
                { label: "Duration", value: project.timeline, icon: "⏱️" },
                { label: "Scope", value: project.team, icon: "🎯" },
              ].map(m => (
                <div key={m.label} style={{ padding: "12px 16px", background: C.white, border: BORDER, boxShadow: SHADOW, flex: "1 1 140px", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 18 }}>{m.icon}</span>
                  <div>
                    <div style={{ fontSize: 9, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.35 }}>{m.label}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, fontFamily: RF, marginTop: 3, color: C.black }}>{m.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Week-by-Week Timeline */}
            {project.weeks && (
              <div style={{ background: C.white, border: BORDER, boxShadow: SHADOW, padding: "18px 20px", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.4 }}>Project Timeline</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 9, fontWeight: 700, fontFamily: RF, color: "#9CA3AF" }}>
                    <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: "#9CA3AF" }} />
                    {project.weeks.length} phases mapped
                  </div>
                </div>
                
                {/* Phase legend */}
                <div style={{ display: "flex", gap: 12, marginBottom: 14, flexWrap: "wrap" }}>
                  {[
                    { phase: "discover", label: "Discover", color: "#8B5CF6" },
                    { phase: "define", label: "Define", color: "#F59E0B" },
                    { phase: "design", label: "Design", color: "#3B82F6" },
                    { phase: "test", label: "Test", color: "#EC4899" },
                    { phase: "deliver", label: "Deliver", color: "#10B981" },
                  ].map(p => (
                    <div key={p.phase} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{ width: 10, height: 10, background: p.color, border: `1.5px solid ${C.black}` }} />
                      <span style={{ fontSize: 10, fontWeight: 700, fontFamily: RF, color: "#6B7280" }}>{p.label}</span>
                    </div>
                  ))}
                </div>

                {/* Gantt rows */}
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {project.weeks.map((wk, i) => {
                    const phaseColors = { discover: "#8B5CF6", define: "#F59E0B", design: "#3B82F6", test: "#EC4899", deliver: "#10B981" };
                    const pc = phaseColors[wk.phase] || "#94A3B8";
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 0, height: 32 }}>
                        {/* Week label */}
                        <div style={{ width: 48, flexShrink: 0, fontSize: 10, fontWeight: 800, fontFamily: BF, color: "#9CA3AF", textAlign: "right", paddingRight: 10 }}>
                          {wk.label}
                        </div>
                        {/* Bar */}
                        <div style={{ flex: 1, height: "100%", display: "flex", alignItems: "center" }}>
                          <div style={{ height: 22, width: "100%", background: `${pc}18`, borderLeft: `4px solid ${pc}`, display: "flex", alignItems: "center", paddingLeft: 10, overflow: "hidden" }}>
                            <span style={{ fontSize: 11, fontWeight: 500, fontFamily: RF, color: "#4B5563", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {wk.activity}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Overview */}
          <div ref={el => sectionRefs.current[0] = el} style={{ marginBottom: 48, padding: "24px 28px", background: project.colorLight, border: BORDER, boxShadow: SHADOW, position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.5 }}>OVERVIEW</div>
              {project.overview.length > 200 && (
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 9, fontWeight: 700, fontFamily: RF, color: "#9CA3AF" }}>
                  <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: "#9CA3AF" }} />
                  Expandable
                </div>
              )}
            </div>
            <TruncText text={project.overview} id="overview" />
          </div>

          {/* Sections */}
          {project.sections.map((section, si) => (
            <div key={si} ref={el => sectionRefs.current[si + 1] = el} style={{ marginBottom: 56, scrollMarginTop: 80 }}>
              {/* Section header */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, paddingBottom: 12, borderBottom: `2px solid ${C.grayLight}` }}>
                <div style={{ width: 28, height: 28, background: project.color, border: `2px solid ${C.black}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, fontFamily: BF, color: C.white, flexShrink: 0 }}>
                  {String(si + 1).padStart(2, "0")}
                </div>
                <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 900, fontFamily: BF, color: C.black, margin: 0, letterSpacing: "-0.02em", lineHeight: 1.25 }}>
                  {section.title}
                </h2>
              </div>

              {/* Section content — readable font, truncatable */}
              {section.content && (
                <div style={{ marginBottom: 24 }}>
                  <TruncText text={section.content} id={`section-${si}`} />
                </div>
              )}

              {/* Visual POC — with interactive signifier */}
              {section.visual && (
                <div style={{ position: "relative", padding: "32px 20px", background: C.cream, border: BORDER, boxShadow: SHADOW, marginBottom: 12 }}>
                  {/* Interactive signifier badge */}
                  <div style={{ position: "absolute", top: -1, right: 16, display: "flex", alignItems: "center", gap: 5, padding: "4px 12px", background: project.color, border: BORDER, borderTop: "none", fontSize: 9, fontWeight: 900, fontFamily: BF, color: C.white, textTransform: "uppercase", letterSpacing: "0.06em", zIndex: 2 }}>
                    <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: C.white, animation: "pulse 2s infinite" }} />
                    Interactive — Click & explore
                  </div>
                  <BrutalistVisual type={section.visual} color={project.color} />
                </div>
              )}

              {/* Challenges — cards */}
              {section.challenges && (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 10, fontSize: 9, fontWeight: 700, fontFamily: RF, color: "#9CA3AF" }}>
                    <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: "#D1D5DB" }} />
                    {section.challenges.length} challenges identified
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                  {section.challenges.map((c, ci) => (
                    <div key={ci} style={{ padding: "20px", background: C.white, border: BORDER, boxShadow: SHADOW, borderTop: `5px solid ${project.color}` }}>
                      <div style={{ display: "inline-block", padding: "2px 8px", background: project.color, border: `2px solid ${C.black}`, fontSize: 8, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", marginBottom: 10, color: C.white }}>{String(ci + 1).padStart(2, "0")}</div>
                      <h4 style={{ fontSize: 14, fontWeight: 900, fontFamily: BF, margin: "0 0 8px" }}>{c.label}</h4>
                      <p style={{ fontSize: 13, fontFamily: RF, color: "#6B7280", margin: 0, lineHeight: 1.65, fontWeight: 400 }}>{c.desc}</p>
                    </div>
                  ))}
                  </div>
                </div>
              )}

              {/* Impact metrics with methodology */}
              {section.metrics && (
                <div>
                  {/* Signifier hint */}
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                    <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: project.color, animation: "pulse 2s infinite" }} />
                    <span style={{ fontSize: 10, fontWeight: 700, fontFamily: RF, color: "#9CA3AF" }}>Tap any metric to see the measurement methodology</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 16 }}>
                    {section.metrics.map((m, mi) => {
                      const isOpen = expandedTexts[`metric-${si}-${mi}`];
                      return (
                        <div key={mi} onClick={() => toggleText(`metric-${si}-${mi}`)} style={{ padding: "24px 16px", textAlign: "center", background: [C.yellow, C.blue, C.pink, C.purple][mi % 4], border: isOpen ? BORDER_THICK : BORDER_THICK, boxShadow: isOpen ? SHADOW_XL : SHADOW_LG, transform: isOpen ? "translate(-2px,-2px) rotate(0deg)" : `rotate(${[-1,1,-1,1][mi]}deg)`, cursor: "pointer", transition: "all 0.2s", position: "relative" }}>
                          {/* Info signifier dot */}
                          <div style={{ position: "absolute", top: 8, right: 8, width: 20, height: 20, borderRadius: "50%", background: "rgba(0,0,0,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, fontFamily: SF, color: "rgba(0,0,0,0.4)" }}>
                            {isOpen ? "×" : "i"}
                          </div>
                          <div style={{ fontSize: 34, fontWeight: 900, fontFamily: BF, letterSpacing: "-0.03em" }}>{m.value}</div>
                          <div style={{ fontSize: 10, fontWeight: 700, fontFamily: RF, marginTop: 6, opacity: 0.65, lineHeight: 1.4 }}>{m.label}</div>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginTop: 10, fontSize: 9, fontWeight: 800, fontFamily: BF, opacity: 0.35, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                            <span style={{ display: "inline-block", width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: isOpen ? "5px solid rgba(0,0,0,0.4)" : "none", borderBottom: isOpen ? "none" : "5px solid rgba(0,0,0,0.4)" }} />
                            {isOpen ? "Hide methodology" : "How we measured this"}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {/* Methodology explanations */}
                  {section.metrics.map((m, mi) => (
                    expandedTexts[`metric-${si}-${mi}`] && m.method && (
                      <div key={`method-${mi}`} style={{ padding: "16px 20px", background: C.white, border: BORDER, boxShadow: SHADOW, marginBottom: 10, borderLeft: `6px solid ${[C.yellow, C.blue, C.pink, C.purple][mi % 4]}` }}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                          <div style={{ width: 32, height: 32, background: [C.yellow, C.blue, C.pink, C.purple][mi % 4], border: `2px solid ${C.black}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, fontFamily: BF, flexShrink: 0 }}>
                            {m.value.charAt(0) === "~" ? m.value.slice(0,4) : m.value.slice(0,3)}
                          </div>
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 800, fontFamily: BF, marginBottom: 6 }}>{m.label} — Methodology</div>
                            <div style={{ fontSize: 13, fontWeight: 400, fontFamily: RF, color: "#4B5563", lineHeight: 1.75 }}>{m.method}</div>
                          </div>
                        </div>
                      </div>
                    )
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// LAYOUT: CONTACT
// ═══════════════════════════════════════
function Contact() {
  return (
    <div style={{ textAlign: "center", maxWidth: 540, margin: "0 auto" }}>
      <div style={{ width: 80, height: 80, background: C.yellow, border: BORDER_THICK, boxShadow: SHADOW_XL, margin: "0 auto 28px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 900, fontFamily: BF, transform: "rotate(-3deg)" }}>A</div>
      <h2 style={{ fontSize: 36, fontWeight: 900, fontFamily: BF, margin: "0 0 16px" }}>
        Let's work{" "}<span style={{ background: C.pink, color: C.white, padding: "0 10px", border: BORDER, boxShadow: SHADOW }}>together</span>
      </h2>
      <p style={{ fontSize: 14, fontFamily: BF, color: C.gray, lineHeight: 1.7, margin: "0 0 36px", fontWeight: 500 }}>Looking for new opportunities in product design. If you're building something meaningful, let's talk.</p>
      <a href="mailto:akansha.paul.design@email.com" style={{ display: "inline-flex", padding: "16px 32px", background: C.black, border: BORDER, boxShadow: SHADOW_LG, color: C.yellow, fontSize: 14, fontWeight: 900, fontFamily: BF, textDecoration: "none", textTransform: "uppercase" }}>
        akansha.paul.design@email.com
      </a>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 28 }}>
        {[
          { label: "LinkedIn", url: "https://www.linkedin.com/in/akansha-paul-uiux/" },
          { label: "Dribbble", url: "https://dribbble.com/A_p_Volare" },
          { label: "Behance", url: "https://www.behance.net/akankshapaul1" },
        ].map(s => (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" style={{ padding: "8px 16px", background: C.white, border: BORDER, boxShadow: "3px 3px 0 #1A1A1A", fontSize: 12, fontWeight: 900, fontFamily: BF, cursor: "pointer", textDecoration: "none", color: C.black, transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = SHADOW_LG; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translate(0,0)"; e.currentTarget.style.boxShadow = "3px 3px 0 #1A1A1A"; }}>
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function Portfolio() {
  const [activeView, setActiveView] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  const navigateTo = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeProject = projects.find(p => p.id === activeView);

  return (
    <div style={{ fontFamily: BF, background: C.cream, color: C.black, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: ${C.yellow}; color: ${C.black}; }
        body { background: ${C.cream}; }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.3); } }
        @media (max-width: 768px) {
          .about-stats-grid { grid-template-columns: 1fr !important; }
          .about-process-step { flex-direction: column !important; }
          .about-process-step > div:first-child { width: 100% !important; height: 40px !important; flex-direction: row !important; border-right: none !important; border-bottom: ${BORDER} !important; }
          .about-skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <Sidebar active={activeView} onNav={navigateTo} open={showSidebar} onClose={() => setShowSidebar(false)} />

      {/* Top bar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 56, background: C.cream, zIndex: 80, borderBottom: BORDER, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
        <button onClick={() => setShowSidebar(!showSidebar)} style={{ background: C.yellow, border: BORDER, boxShadow: "3px 3px 0 #1A1A1A", padding: "8px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: BF, fontSize: 12, fontWeight: 900, textTransform: "uppercase" }}>
          ☰ MENU
        </button>
        <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: "0.08em", textTransform: "uppercase", padding: "6px 14px", background: C.white, border: BORDER, boxShadow: "2px 2px 0 #1A1A1A" }}>
          {activeProject ? activeProject.title : activeView === "contact" ? "Contact" : activeView === "about" ? "About" : "Portfolio"}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", background: C.lime, border: BORDER, fontSize: 10, fontWeight: 900, fontFamily: BF }}>
          ● AVAILABLE
        </div>
      </div>

      {/* Content */}
      <div style={{ paddingTop: 56 }}>
        {!activeView && (
          <>
            <Hero onExplore={() => navigateTo(projects[0].id)} />
            <div style={{ padding: "80px clamp(24px,5vw,80px) 100px" }}>
              <div style={{ marginBottom: 48 }}>
                <div style={{ display: "inline-block", padding: "8px 18px", background: C.yellow, border: BORDER, boxShadow: SHADOW, fontSize: 11, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, transform: "rotate(-1deg)" }}>Selected Work</div>
                <h2 style={{ fontSize: 36, fontWeight: 900, fontFamily: BF, letterSpacing: "-0.03em" }}>Case Studies</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 28 }}>
                {projects.map(p => <ProjectCard key={p.id} project={p} onClick={() => navigateTo(p.id)} />)}
              </div>
            </div>
            <div style={{ padding: "80px clamp(24px,5vw,80px) 100px", borderTop: BORDER }}><Contact /></div>
          </>
        )}

        {activeProject && (
          <div style={{ padding: "40px clamp(16px,3vw,40px) 100px", maxWidth: 1100, margin: "0 auto" }}>
            <CaseStudy project={activeProject} onBack={() => navigateTo(null)} />
          </div>
        )}

        {activeView === "contact" && <div style={{ padding: "120px clamp(24px,5vw,80px) 100px" }}><Contact /></div>}

        {activeView === "about" && (
          <div style={{ padding: "40px clamp(24px,5vw,80px) 100px", maxWidth: 820, margin: "0 auto" }}>
            {/* ── HERO INTRO ── */}
            <h1 style={{ fontSize: 40, fontWeight: 900, fontFamily: BF, letterSpacing: "-0.03em", marginBottom: 12 }}>
              Hi, I'm <span style={{ background: C.yellow, padding: "0 10px", border: BORDER, boxShadow: SHADOW }}>Akansha Paul</span>
            </h1>
            <div style={{ padding: "24px 28px", background: C.white, border: BORDER, boxShadow: SHADOW_LG, marginBottom: 28 }}>
              <p style={{ fontSize: 15, fontFamily: RF, lineHeight: 1.9, fontWeight: 400, color: "#4B5563", margin: 0 }}>
                I spent 4 years in <span style={{ fontWeight: 700, color: C.black }}>SaaS marketing and pre-sales consultation</span> — learning how users think, what makes them convert, where products fail to communicate value, and why stakeholders say "the demo went great but they didn't sign." That experience taught me something most designers don't learn until much later: <span style={{ fontWeight: 700, color: C.black }}>great design is a business argument, not just an aesthetic one.</span>
              </p>
              <p style={{ fontSize: 15, fontFamily: RF, lineHeight: 1.9, fontWeight: 400, color: "#4B5563", margin: "16px 0 0" }}>
                Now I design at the intersection of <span style={{ fontWeight: 700, color: C.purple }}>AI, empathy, and systems thinking</span>. I actively integrate AI into every stage of my process — from synthesizing research across 20+ interviews to building interactive prototypes stakeholders can click through before a single line of production code is written. My work spans healthcare, social impact, enterprise SaaS, and neurodiversity — spaces where design decisions carry real consequences for real people.
              </p>
            </div>

            {/* ── STATS ROW — consistent with homepage ── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 40 }}>
              {[
                { num: "4+", label: "Years in SaaS", desc: "Marketing, pre-sales, stakeholder management, conversion strategy — the business layer that informs every design decision", color: C.yellow },
                { num: "6+", label: "Projects Shipped", desc: "End-to-end case studies across healthcare, SaaS analytics, neurodiversity, and social enterprise", color: C.blue },
                { num: "2+", label: "Years in Design", desc: "Research-driven, AI-augmented product design with real usability testing and measurable outcomes", color: C.pink },
              ].map((s, i) => (
                <div key={i} style={{ padding: "24px 20px", background: s.color, border: BORDER, boxShadow: SHADOW_LG, transform: `rotate(${[-1, 0.5, -0.5][i]}deg)` }}>
                  <div style={{ fontSize: 36, fontWeight: 900, fontFamily: BF }}>{s.num}</div>
                  <div style={{ fontSize: 13, fontWeight: 900, fontFamily: BF, marginTop: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, fontFamily: RF, color: "rgba(0,0,0,0.55)", marginTop: 8, lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              ))}
            </div>

            {/* ── AI + DESIGN PROCESS PHILOSOPHY ── */}
            <div style={{ padding: "24px 28px", background: C.purple, border: BORDER, boxShadow: SHADOW_LG, marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 900, fontFamily: BF, color: C.white }}>As products evolve faster than ever, design must evolve with them.</div>
              <div style={{ fontSize: 13, fontWeight: 400, fontFamily: RF, color: "rgba(255,255,255,0.85)", marginTop: 8, lineHeight: 1.75 }}>
                I actively integrate AI into my design process — from rapid prototyping with AI-generated UI explorations, to using LLMs for synthesizing large-scale research data, to building working interactive prototypes that stakeholders can click through before development begins. This isn't about replacing design thinking with AI — it's about <span style={{ fontWeight: 900, color: C.yellow }}>amplifying craft with intelligence</span>. My work focuses on designing AI-powered experiences that feel transparent, human, and genuinely useful — not just intelligent on paper.
              </div>
            </div>

            {/* ── MY DESIGN PROCESS ── */}
            <div style={{ marginBottom: 40 }}>
              <div style={{ display: "inline-block", padding: "8px 18px", background: C.yellow, border: BORDER, boxShadow: SHADOW, fontSize: 11, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20, transform: "rotate(-1deg)" }}>My Design Process</div>
              <div style={{ fontSize: 13, fontWeight: 500, fontFamily: RF, color: C.gray, marginBottom: 20, lineHeight: 1.7 }}>
                My process is flexible and outcome-driven. I start by understanding the problem, explore ideas quickly, experiment with solutions, and iterate based on real feedback — using both traditional design methods and AI to move faster and smarter.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { step: "01", title: "Discovery & Strategy", desc: "Understanding the business, users, and goals comes first. I gather insights through field research, stakeholder interviews, and data analysis — then align on a clear strategy to ensure we're solving the right problem from the start.", color: C.blue, ai: "AI assists in synthesizing interview transcripts, surfacing patterns across large datasets, and scraping market data for competitive analysis." },
                  { step: "02", title: "Ideation & Wireframing", desc: "I explore ideas through sketches, wireframes, and early prototypes to map structure and user flows — focusing on clarity, usability, and intent before visual polish.", color: C.yellow, ai: "AI helps generate rapid layout variations, explore information architecture options, and create multiple wireframe concepts in parallel." },
                  { step: "03", title: "AI Prototyping & Exploration", desc: "I use AI-powered prototyping to create realistic, interactive prototypes early in the process — making ideas feel closer to real products. This enables better collaboration with stakeholders, clearer alignment, and faster feedback before moving into detailed design.", color: C.purple, ai: "This is where AI shines brightest — building working click-through prototypes, interactive dashboards, and even functional POCs that stakeholders can experience hands-on." },
                  { step: "04", title: "Testing & Iteration", desc: "I validate ideas through usability testing and feedback, refining flows and interactions to ensure the experience is intuitive, effective, and user-centered. Design is not linear — I embrace dead ends and pivots as part of the process.", color: C.pink, ai: "AI helps analyze usability test recordings, generate heatmap-style engagement predictions, and identify accessibility issues automatically." },
                  { step: "05", title: "Design & Development Handoff", desc: "With insights in place, I bring the product to life through high-fidelity design and close collaboration with developers — ensuring every interaction is thoughtful, functional, and ready to scale.", color: C.lime, ai: "AI assists in generating design specs, creating component documentation, and ensuring consistency across design systems." },
                  { step: "06", title: "Impact & User Feedback", desc: "Post-launch, I track impact and gather user feedback to validate design decisions — using real-world insights to measure success and inform future improvements.", color: C.orange, ai: "AI helps parse large volumes of user feedback, identify sentiment patterns, and prioritize improvements based on impact modeling." },
                ].map((s, i) => (
                  <div key={i} style={{ background: C.white, border: BORDER, boxShadow: SHADOW, overflow: "hidden" }}>
                    <div style={{ display: "flex" }}>
                      {/* Step number */}
                      <div style={{ width: 60, background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, fontFamily: BF, color: C.white, borderRight: BORDER, flexShrink: 0 }}>{s.step}</div>
                      {/* Content */}
                      <div style={{ flex: 1, padding: "16px 20px" }}>
                        <div style={{ fontSize: 15, fontWeight: 900, fontFamily: BF, marginBottom: 6 }}>{s.title}</div>
                        <div style={{ fontSize: 12, fontWeight: 400, fontFamily: RF, color: C.gray, lineHeight: 1.7 }}>{s.desc}</div>
                        {/* AI integration callout */}
                        <div style={{ marginTop: 10, padding: "8px 14px", background: `${C.purple}12`, borderLeft: `4px solid ${C.purple}`, fontSize: 11, fontWeight: 500, fontFamily: RF, color: C.purple, lineHeight: 1.6 }}>
                          <span style={{ fontWeight: 800, fontFamily: BF, fontSize: 9, textTransform: "uppercase", letterSpacing: "0.04em" }}>🤖 AI: </span>{s.ai}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── WHAT MAKES ME DIFFERENT ── */}
            <div style={{ padding: "24px 28px", background: C.white, border: BORDER, boxShadow: SHADOW_LG, marginBottom: 40 }}>
              <div style={{ fontSize: 14, fontWeight: 900, fontFamily: BF, marginBottom: 16 }}>What I bring to the table that's a little different:</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { icon: "🔬", trait: "Research Obsession", desc: "I don't start with screens — I start with people. Field interviews, ethnographic observation, validated questionnaires, and real data. Every design decision has a 'because' behind it." },
                  { icon: "🧩", trait: "Systems Over Screens", desc: "I think in ecosystems, not pages. How does the kiosk connect to the phone? How does the screening flow feed into the counselor's workflow? Design is architecture." },
                  { icon: "🤖", trait: "AI as a Design Superpower", desc: "I use AI not as a crutch but as an amplifier — generating 40+ layout variations, synthesizing research from 20+ interviews, building interactive prototypes that stakeholders can click through before a single dev sprint begins." },
                  { icon: "❤️", trait: "Empathy-Driven, Not Feature-Driven", desc: "I've designed mental health screening flows where the wrong word choice could cause panic, and hospital wayfinding where 'turn left at corridor B' creates cognitive overload. Every pixel carries weight." },
                  { icon: "📊", trait: "Investor-Grade Research", desc: "My case studies don't just show pretty screens — they show TAM/SAM/SOM analysis, sourced prevalence data, competitive landscapes, and sustainability models. Design that can survive a board meeting." },
                ].map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{t.icon}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 900, fontFamily: BF }}>{t.trait}</div>
                      <div style={{ fontSize: 12, fontWeight: 400, fontFamily: RF, color: C.gray, lineHeight: 1.65, marginTop: 3 }}>{t.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── SKILLS & TOOLS ── */}
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 14, fontWeight: 900, fontFamily: BF, marginBottom: 16 }}>Skills & Tools</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                {[
                  { label: "UI/UX Design", desc: "Intuitive interfaces that balance usability with aesthetics across web, mobile, and kiosk", color: C.blue },
                  { label: "User Research & Testing", desc: "Field ethnography, questionnaires, usability testing, card sorting, journey mapping", color: C.pink },
                  { label: "AI Prototyping", desc: "Using AI to create realistic interactive prototypes, generate layout explorations, and synthesize research at scale", color: C.purple },
                  { label: "Wireframing & Prototyping", desc: "Low-fi to high-fi in Figma. Interactive clickable prototypes. Design system architecture", color: C.yellow },
                  { label: "Data Visualization", desc: "Turning complex datasets into clear visual stories — dashboards, charts, research reports", color: C.lime },
                  { label: "Ethical & Accessible Design", desc: "WCAG compliance, crisis flow design, stigma-free UX, multi-language support", color: C.orange },
                ].map((s, i) => (
                  <div key={i} style={{ padding: "16px 18px", background: C.white, border: BORDER, boxShadow: SHADOW, borderTop: `6px solid ${s.color}` }}>
                    <div style={{ fontSize: 13, fontWeight: 900, fontFamily: BF, marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 11, fontWeight: 400, fontFamily: RF, color: C.gray, lineHeight: 1.55 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
                {["Figma", "Framer", "Claude AI", "Miro", "Notion", "Prototyping", "Design Systems", "User Research", "Data Viz", "Accessibility", "Service Design", "Interaction Design"].map((s, i) => (
                  <span key={s} style={{ padding: "6px 14px", background: [C.yellow, C.blue, C.purple, C.pink, C.lime, C.orange, C.blueLight, C.pinkLight, C.purpleLight, C.yellowLight, C.yellow, C.blue][i], border: `2px solid ${C.black}`, fontSize: 10, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", transform: `rotate(${[-1,0.5,-1,1,-0.5,1,-1,0.5,-1,1,-0.5,1][i]}deg)` }}>{s}</span>
                ))}
              </div>
            </div>

            {/* ── RECOGNITION ── */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "inline-block", padding: "8px 18px", background: C.pink, border: BORDER, boxShadow: SHADOW, fontSize: 11, fontWeight: 900, fontFamily: BF, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20, transform: "rotate(-1deg)", color: C.white }}>Recognition</div>
              <div style={{ padding: "24px 28px", background: C.white, border: BORDER, boxShadow: SHADOW }}>
                <div style={{ fontSize: 14, fontWeight: 900, fontFamily: BF, marginBottom: 12 }}>Testimonials — coming soon</div>
                <div style={{ fontSize: 13, fontWeight: 400, fontFamily: RF, color: "#6B7280", lineHeight: 1.7 }}>
                  I'm currently collecting statements from collaborators, mentors, and stakeholders I've worked with. This section will feature real feedback from people who've seen my work firsthand.
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
                  {["Research rigor", "Stakeholder communication", "AI-augmented process", "Empathy-driven design"].map((tag, i) => (
                    <span key={i} style={{ padding: "4px 12px", background: C.cream, border: `2px solid ${C.grayLight}`, fontSize: 10, fontWeight: 700, fontFamily: RF, color: "#9CA3AF" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", padding: "28px 24px", borderTop: BORDER, fontSize: 11, fontWeight: 900, fontFamily: BF, letterSpacing: "0.06em", textTransform: "uppercase", color: C.gray }}>
          © 2026 Akansha Paul — All rights reserved
        </div>
      </div>
    </div>
  );
}
