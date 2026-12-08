export interface TableRow { [key: string]: string }

export interface CompetitorRow {
  feature: string;
  values: { [competitor: string]: string };
}

export interface PersonaData {
  name: string;
  role: string;
  mindset: string;
  behaviours: string;
  goals: string;
  painPoints: string;
}

export interface MVPFeature {
  priority: string;  // "Must have" | "Should have" | "Could have" | "Won't have"
  feature: string;
  why?: string;
}

export interface SuccessMetric {
  category: string;
  metric: string;
  detail?: string;
}

// Rich PM case study fields — optional so original projects still work
export interface PMCaseStudy {
  role: string;
  industry: string[];
  tags: string[];
  intro?: string;
  productVision?: string;
  productMission?: string;
  usp?: string;
  problemStatement?: string;
  hmw?: string;                       // "How might we" question
  goalsTable?: { who: string; goal: string; solution: string }[];
  marketLandscape?: string;
  marketStats?: string[];
  competitors?: string[];             // competitor names (columns)
  competitorRows?: CompetitorRow[];   // feature rows
  biggestChallenge?: string;
  marketOpening?: string;
  userResearchWho?: string;
  userResearchInsights?: string;
  personas?: PersonaData[];
  mvpFeatures?: MVPFeature[];
  userFlow?: string;
  successMetrics?: SuccessMetric[];
  keyDecisions?: string[];
  keyLearnings?: string[];
  nextSteps?: string[];
  figmaUrl?: string;
  prdUrl?: string;
  presentationUrl?: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  url: string;
  tagline: string;
  description: string;
  client: string;
  clientBackground: string;
  challenge: string;
  solution: string;
  results: string[];
  skills: string[];
  stack: string[];
  images: string[];   // filenames under /public/portfolio/<slug>/
  accentColor: string;
  index: string;
  imagePosition?: string; // CSS object-position for the card thumbnail, e.g. "center 60%"
  pm?: PMCaseStudy;   // only present on PM/UX projects
}

export const projects: Project[] = [
  {
    slug: "get-retirement-ready",
    name: "Get Retirement Ready",
    category: "Revenue Infrastructure",
    url: "https://www.getretirementready.com/",
    tagline: "An end-to-end revenue funnel — from content to conversion with zero manual intervention.",
    description: "Designed and built an automated revenue system that qualifies prospects, scores intent, and routes them to the right offer — all without a single manual follow-up.",
    client: "Get Retirement Ready",
    clientBackground: "A financial education brand helping pre-retirees navigate the transition out of work. The team had strong content but no scalable system to convert that audience into paying clients.",
    challenge: "Leads were coming in through content but dropping off before converting. The team was manually following up with every prospect, creating bottlenecks and inconsistent results.",
    solution: "Built a full-funnel system using ScoreApp for intent scoring, Thinkific for course delivery, ThriveCart for payment processing, and Zapier to connect every piece. Leads now move through the funnel automatically based on their score — no manual touchpoint required.",
    results: [
      "Lead-to-enrolment conversion improved significantly after removing manual follow-up bottlenecks",
      "Client admin workload reduced by ~40% through automation",
      "Consistent purchase experience across all lead segments",
    ],
    skills: ["Funnel Architecture", "Automation Design", "CRM Integration", "Payment Systems", "Product Launch"],
    stack: ["Thinkific", "Zapier", "ThriveCart", "ScoreApp", "Mailchimp"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    accentColor: "#ffbba6",
    index: "01",
  },
  {
    slug: "shinar-wellness",
    name: "Shinar Wellness Beauty",
    category: "E-Commerce Architecture",
    url: "https://www.shinarwellnessbeauty.com/",
    tagline: "High-end hair and body wellness e-commerce built for the US market.",
    description: "Designed and developed a complete Shopify store for a premium wellness brand — from product taxonomy to post-purchase flow.",
    client: "Shinar Wellness Beauty",
    clientBackground: "A USA-founded hair and body wellness brand expanding into the US retail market. High-quality products but no digital presence capable of reflecting the premium positioning.",
    challenge: "The brand needed a store that could compete with established US wellness brands — one that felt premium, loaded fast, and converted visitors who had no prior brand awareness.",
    solution: "Built a custom Shopify store with a structured product taxonomy, streamlined checkout logic, upsell flow, and post-purchase sequence. Every UX decision was made to reduce friction for a cold US audience.",
    results: [
      "Full e-commerce infrastructure live and transacting in the US market",
      "Product pages structured to support SEO and paid traffic from launch",
      "Post-purchase flow built to drive repeat purchase from first-time buyers",
    ],
    skills: ["E-Commerce Architecture", "Shopify Development", "UX Design", "Conversion Optimisation", "Product Taxonomy"],
    stack: ["Shopify", "Custom CSS", "Liquid"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    accentColor: "#ff8c6b",
    index: "02",
  },
  {
    slug: "lobster-beach-club",
    name: "Lobster Beach Club",
    category: "Hospitality Web Presence",
    url: "https://lobsterbeachclub.com/",
    tagline: "A brand-led digital presence for a boutique beach resort in Nigeria.",
    description: "Built a WordPress site that matched the physical luxury of the resort — every design decision built to convert browsers into reservations.",
    client: "Lobster Beach Club",
    clientBackground: "A boutique beach resort on the Nigerian coast offering a premium hospitality experience. The existing web presence didn't match the quality of the physical product.",
    challenge: "Visitors couldn't get an accurate sense of the experience from the website — leading to low enquiry rates and friction in the booking journey.",
    solution: "Rebuilt the site with brand-first design principles: immersive photography layout, clear service hierarchy, and a streamlined enquiry flow. Every page was written and designed to evoke the atmosphere of the resort.",
    results: [
      "Website rebuilt to match brand positioning and physical experience",
      "Clear enquiry pathway reduced friction in the booking process",
      "Content structure built to support future direct booking integration",
    ],
    skills: ["WordPress Development", "Brand-Led Design", "UX Writing", "Responsive Design", "Performance Optimisation"],
    stack: ["WordPress", "Custom CSS", "PHP"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    accentColor: "#ffbba6",
    index: "03",
  },
  {
    slug: "trusted-advisor-os",
    name: "Trusted Advisor OS",
    category: "Knowledge Business Infrastructure",
    url: "https://www.trustedadvisor.systems/courses/The-Trusted-Advisor-OS",
    tagline: "A complete digital sales infrastructure for a high-ticket knowledge business.",
    description: "Designed the entire operational layer — course architecture, payment logic, community structure, and the automation stack that keeps it running.",
    client: "Trusted Advisor Systems",
    clientBackground: "A consulting and coaching business selling a high-ticket programme to professional advisors. Strong methodology but no scalable digital infrastructure to deliver and sell it.",
    challenge: "Sales were happening manually, delivery was inconsistent, and the team had no way to scale the programme without adding headcount.",
    solution: "Architected the full digital layer on Thinkific: programme structure, pricing tiers, community access logic, and automated onboarding. The system now runs without manual coordination for each new client.",
    results: [
      "Scalable programme delivery infrastructure operational from launch",
      "Onboarding fully automated — no manual handoff required",
      "Platform built to support multiple cohorts simultaneously",
    ],
    skills: ["Product Architecture", "Platform Configuration", "Automation Design", "Sales Funnel", "Onboarding Systems"],
    stack: ["Thinkific", "Zapier", "Stripe"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    accentColor: "#ff8c6b",
    index: "04",
  },
  {
    slug: "armada-university",
    name: "Armada University",
    category: "Platform Migration",
    url: "https://armada-university.thinkific.com/",
    tagline: "Full course library migration to Thinkific — zero data loss, improved learner experience.",
    description: "Migrated an entire course catalogue to Thinkific, restructuring the curriculum and reconfiguring the student journey from the ground up.",
    client: "Armada University",
    clientBackground: "An online education platform with an established course library that had outgrown its original platform. The team needed a migration that preserved learner data while improving the student experience.",
    challenge: "Platform migrations at scale carry serious risk — data loss, broken enrolments, and disrupted learner journeys. The team had no internal technical resource to manage the transition.",
    solution: "Planned and executed a structured migration: audited all existing content, rebuilt the course taxonomy, migrated learner data, and reconfigured the student dashboard. Zero downtime, zero data loss.",
    results: [
      "Complete course library migrated with all learner data intact",
      "Improved student experience and navigation on new platform",
      "Migration completed within agreed timeline with zero enrolment disruption",
    ],
    skills: ["Platform Migration", "Data Architecture", "LMS Configuration", "Project Management", "QA Testing"],
    stack: ["Thinkific", "CSV Data Migration", "Zapier"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    accentColor: "#ffbba6",
    index: "05",
  },
  {
    slug: "allison-kimmey",
    name: "Allison Kimmey — Empowered Girls",
    category: "Author Brand & Book Launch",
    url: "https://allison-kimmey-2.showit.site/",
    tagline: "A Showit site for a bestselling author's book launch — warm, inclusive, and conversion-focused.",
    description: "Designed a Showit site for bestselling author Allison Kimmey's Empowered Girls book launch. A site I loved building — the design brief was to make every visitor feel seen.",
    client: "Allison Kimmey",
    clientBackground: "A New York Times bestselling author and body-positive advocate launching a book for young girls. The campaign needed a digital home that reflected the book's inclusive, empowering message.",
    challenge: "The site needed to work for two distinct audiences simultaneously — parents making a purchasing decision, and young girls connecting with the message. Most book sites fail one of them.",
    solution: "Designed a Showit site with a dual-audience content hierarchy. Visual storytelling led the experience, with the purchase CTA positioned after emotional connection was made, not before.",
    results: [
      "Dual-audience design successfully serving parents and young readers",
      "Brand-aligned visual language built around the book's message",
      "Designed for launch campaign traffic with clear conversion flow",
    ],
    skills: ["Showit Development", "UX Design", "Copywriting", "Visual Design", "Conversion Architecture"],
    stack: ["Showit", "Custom CSS"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    accentColor: "#ffbba6",
    index: "06",
  },
  {
    slug: "herdacity-network",
    name: "HERdacity Network",
    category: "Program Management",
    url: "https://www.herdacity.com",
    tagline: "Curriculum design and program management for a professional community's flagship events and its 80-person Externship cohort.",
    description: "Operational rollout, curriculum design, and program management for HERdacity Network's large-scale community events and technical workshops, including its flagship Externship program.",
    client: "HERdacity Network",
    clientBackground: "HERdacity is a community platform for women building businesses and careers on their own terms. Their Externship programme places women in hands-on industry projects; their events bring together hundreds of members for skill-building and networking.",
    challenge: "Scaling a fast-growing community requires reliable operational systems and well-structured educational programming that delivers real value without overwhelming attendees.",
    solution: "Designed and executed educational experiences and events that give the community access to actionable upskilling, including leading the first cohort of the HERdacity Externship program.",
    results: [
      "80-person Externship cohort successfully delivered end-to-end",
      "Curriculum framework adaptable across multiple industry tracks",
      "Flagship events planned and executed for the wider HERdacity community",
      "End-to-end planning and rollout of the Becoming Her 25 flagship event",
      "Curriculum design and execution of the Price Your Genius technical workshop",
      "Automated event registration and reminder flows",
    ],
    skills: ["Curriculum Design", "Program Management", "Event Operations", "Facilitation", "Community Building"],
    stack: ["Notion", "Zoom", "Airtable"],
    images: ["1.png"],
    accentColor: "#ffbba6",
    index: "07",
    imagePosition: "center 65%",
    pm: {
      role: "Program Manager & Instructor",
      industry: ["Community Platform", "EdTech"],
      tags: ["Curriculum Design", "Event Operations", "Program Management", "Volunteering"],
      intro: "Program Manager & Instructor, January 2026 – Present, EdTech and community platform.",
      problemStatement: "Scaling a fast-growing community requires reliable operational systems and well-structured educational programming that delivers real value without overwhelming attendees.",
      hmw: "How might we design educational experiences that give ambitious women in tech access to actionable, jargon-free upskilling — without overwhelming them with generic technical content?",
      userResearchWho: "Ambitious women building businesses and careers on their own terms, who need practical, applicable technical skills rather than theory.",
      userResearchInsights: "Members consistently asked for highly actionable, jargon-free training with clear guidance on pricing and operations, rather than generic technical content.",
      mvpFeatures: [
        { priority: "Must have", feature: "End-to-end planning and rollout of the Becoming Her 25 flagship event" },
        { priority: "Must have", feature: "Curriculum design and execution of the Price Your Genius technical workshop" },
        { priority: "Must have", feature: "Automated event registration and reminder flows" },
        { priority: "Must have", feature: "Launch and management of the HERdacity Externship program, Cohort 1: 80 participants" },
      ],
      userFlow: "Event discovery → registration → live workshop attendance → automated post-event resource delivery.",
      successMetrics: [
        { category: "Attendance", metric: "Event attendance rates" },
        { category: "Satisfaction", metric: "Participant satisfaction (NPS)" },
        { category: "Delivery", metric: "Successful end-to-end execution of the Externship cohort" },
      ],
      keyLearnings: [
        "Managing cross-functional execution and community feedback loops taught me to treat educational programming with the same lifecycle discipline as a software product — iterating on format based on real-time participant feedback rather than assumptions made in advance.",
      ],
    },
  },
  {
    slug: "creatorbase",
    name: "CreatorBase",
    category: "Product Management",
    url: "",
    tagline: "An all-in-one course platform for Nigerian creators — built from discovery to a full PRD.",
    description: "Led product development of CreatorBase from zero: user research with Nigerian creators, defining the core problem, writing the full PRD, and designing the platform architecture.",
    client: "Personal project",
    clientBackground: "I've spent years setting up course platforms on Thinkific, Kajabi, Podia and Teachable. I also live in Nigeria, where creators stitch together a payment tool, a messaging app and a file folder to run one course. CreatorBase started from a simple question: what would a real LMS look like if it were built around how Nigerian creators get paid and how their students actually learn?",
    challenge: "Global platforms are priced in USD and lack local payment integration. Local tools are affordable but offer basic delivery and little gamification. The result is creators burning time on manual payment checks and student onboarding, and students facing a messy, fragmented experience.",
    solution: "Conducted discovery research, synthesised findings into a full PRD, and designed a platform combining Paystack-native payments, WhatsApp CRM automation, gamified course delivery, and auto-generated sales pages — all in one dashboard.",
    results: [
      "Full PRD written covering two epics: creator dashboard with payment split routing, and gamified learner course player",
      "Platform validated through simulated discovery research with 20+ Nigerian creator profiles",
      "Competitive positioning mapped against Thinkific, Selar, and Kobocourse",
      "MoSCoW prioritisation completed with explicit trade-off documentation",
    ],
    skills: ["Product Discovery", "User Research", "PRD Writing", "Feature Prioritisation", "Competitive Analysis", "Market Research"],
    stack: ["Figma", "Notion", "Paystack API", "WhatsApp Business API"],
    images: ["1.png"],
    accentColor: "#ff8c6b",
    index: "08",
    pm: {
      role: "Product Manager",
      industry: ["EdTech"],
      tags: ["Product", "Product Management"],
      productVision: "To be the unified command center for African knowledge creators, with strong course delivery, engaging student experiences and local payment solutions in one affordable platform.",
      productMission: "Give creators back the time and revenue they lose to currency conversion and manual admin, so they can spend their energy teaching.",
      usp: "CreatorBase pairs a gamified learning experience (module gating and daily streaks) with local payments and WhatsApp automation. Global platforms offer strong learning tools but bill in USD. Local tools handle payments but offer little in the way of structured learning.",
      problemStatement: "Nigerian course creators want to build, sell and deliver structured courses without friction. Global platforms are priced in USD, which costs creators money on exchange rates, and they lack local payment integration. Local tools are affordable but offer basic delivery and little gamification.",
      hmw: "How might we give Nigerian creators one affordable place to sell and deliver structured, engaging courses, paid for in Naira and built around WhatsApp?",
      goalsTable: [
        { who: "Course creators", goal: "Stop losing revenue to FX and manual admin", solution: "Naira checkout through Paystack Split Payments, with one-off and installment options" },
        { who: "Course creators", goal: "Launch quickly without design skills", solution: "Auto-generated sales page templates on a platform subdomain" },
        { who: "Students", goal: "Stay motivated and follow a clear path", solution: "Module gating, daily streaks and a mobile-first course player" },
        { who: "Students", goal: "Get access immediately after paying", solution: "Automated WhatsApp welcome message with a login link" },
      ],
      marketStats: [
        "The African creator economy is valued at about $3.4 billion, with Nigeria accounting for roughly 40%",
        "The Africa e-learning market is projected to reach $8.39 billion by 2034",
        "About 89% of African creator content is consumed on mobile devices",
        "About 73% of creators now use digital payment platforms instead of manual bank transfers",
      ],
      competitors: ["Thinkific", "Selar", "Kobocourse", "CreatorBase"],
      competitorRows: [
        { feature: "Naira payments", values: { Thinkific: "No (Stripe/PayPal)", Selar: "Yes", Kobocourse: "Yes", CreatorBase: "Yes (Paystack Split Pay + installments)" } },
        { feature: "LMS and gamification", values: { Thinkific: "Yes, enterprise-grade", Selar: "Basic file delivery", Kobocourse: "Basic course structure", CreatorBase: "Yes (module gating, streaks)" } },
        { feature: "WhatsApp-first CRM", values: { Thinkific: "No, email-first", Selar: "No", Kobocourse: "No", CreatorBase: "Yes (utility triggers and access)" } },
        { feature: "Content variety", values: { Thinkific: "High", Selar: "Low", Kobocourse: "Medium", CreatorBase: "High (embeds, PDF, text, quizzes, assignments)" } },
        { feature: "Pricing", values: { Thinkific: "USD, high friction", Selar: "NGN, % fee", Kobocourse: "NGN, flat fees", CreatorBase: "NGN, transaction fee or tiered" } },
      ],
      biggestChallenge: "Thinkific, because it already has a massive installed user base, enterprise-grade LMS, and habituated daily users.",
      marketOpening: "The middle market: creators who have outgrown basic hosting like Selar but cannot justify USD-priced subscriptions like Thinkific's. CreatorBase offers structured delivery and gamification with local payment compliance and a WhatsApp CRM.",
      userResearchWho: "Simulated interviews and survey data from Nigerian course creator profiles. These are hypotheses to validate with real creators, not proven findings.",
      userResearchInsights: "85% of simulated creators used 3+ tools to run one launch. 70% named student access and payment reconciliation as their biggest pain. 60% abandoned a premium platform over USD pricing. 90% prefer one-off or installment payments over subscriptions.",
      personas: [
        {
          name: "Tobi, 29",
          role: "Digital marketer and course creator (primary)",
          mindset: "Wants to scale her course business but feels stuck doing manual admin work and losing money to high exchange rates.",
          behaviours: "Creates digital content, manually checks Paystack transfers, and adds students to Telegram groups one by one.",
          goals: "Automate student onboarding, accept Naira directly, and create a seamless learning experience.",
          painPoints: "Losing revenue to USD exchange rates on global platforms, and wasting hours on manual admin tasks instead of creating new content.",
        },
        {
          name: "Amaka, 24",
          role: "Recent graduate (secondary)",
          mindset: "Eager to learn and get hired, but has a tight budget and gets easily overwhelmed by messy study materials.",
          behaviours: "Learns mostly on her phone, watches her data usage closely, and studies using shared links.",
          goals: "Follow a clear, mobile-friendly learning path and earn certificates to show future employers.",
          painPoints: "Getting lost in disorganized Telegram and Google Drive folders; paying high data costs for heavy, unoptimized videos.",
        },
      ],
      mvpFeatures: [
        { priority: "Must have", feature: "Naira checkout via Paystack Split Payments, one-off and installments" },
        { priority: "Must have", feature: "Creator dashboard showing revenue and active students" },
        { priority: "Must have", feature: "Gamified course player with module gating and login streaks" },
        { priority: "Must have", feature: "Curriculum builder with video and multimedia embeds, PDFs, rich text, simple quizzes and assignments" },
        { priority: "Must have", feature: "Automated WhatsApp utility messages (welcome and access links)" },
        { priority: "Must have", feature: "Sales page templates on a platform subdomain" },
        { priority: "Should have", feature: "Shareable certificates at 100% completion; WhatsApp marketing broadcasts through credit bundles" },
        { priority: "Could have", feature: "Custom domain mapping; affiliate management" },
        { priority: "Won't have (MVP)", feature: "Native secure video hosting; recurring subscriptions" },
      ],
      keyDecisions: [
        "Embeds over native video hosting: Video hosting is expensive for an MVP, so creators embed video at first and hosting is deferred to a future Pro tier.",
        "No recurring subscriptions: Card failure rates in the local market are high, so the MVP focuses on one-off and installment payments.",
        "Utility messages before marketing broadcasts: Meta's pricing requires pre-paid credit bundles for broadcasts, so the MVP covers welcome and access messages only.",
        "Platform subdomains before custom domains: Custom domains need dynamic SSL provisioning, which adds complexity that version one does not need.",
      ],
      successMetrics: [
        { category: "Acquisition", metric: "Creator sign-ups", detail: "100 active creators in month one after launch" },
        { category: "Activation", metric: "Time to first course published", detail: "Tracked from launch" },
        { category: "Revenue", metric: "Gross merchandise value (GMV)", detail: "NGN 5,000,000 within 60 days" },
        { category: "Engagement", metric: "Average daily learner streak and module completion rate", detail: "Raise completion rates by 30%" },
        { category: "Efficiency", metric: "Creator time spent on manual student onboarding", detail: "0 hours, through WhatsApp triggers" },
      ],
      keyLearnings: [
        "Deciding what to leave out taught me as much as deciding what to build. Cutting native video hosting and recurring subscriptions kept the MVP affordable and realistic.",
        "The local market should shape the business model, not only the checkout page: high card failure rates changed which payment options belong in version one.",
      ],
      nextSteps: [
        "Validate the simulated research with real interviews of Nigerian course creators and their students.",
        "Build and test the Lovable prototype with a few creators.",
        "Set a baseline for course completion rates so the 30% improvement target can be measured.",
      ],
    },
  },
  {
    slug: "healthhub",
    name: "HealthHub",
    category: "Product Management",
    url: "https://docs.google.com/document/d/1shTbGsqfN1HE_p_O2aUNPSrVeeWNTfzKL9_A6g5GzK0/edit?usp=sharing",
    tagline: "A wellness platform that makes healthy habits social and workday-native for remote employees.",
    description: "Defined and scoped HealthHub as a remote worker wellness platform: B2B SaaS that integrates into Slack and Teams, pairs employees into Break Pods, and gives HR teams anonymized wellbeing data.",
    client: "Capstone project",
    clientBackground: "Without an office, a commute, or coworkers walking past, remote employees sit for long stretches, work later, and feel more isolated. For employees this shows up as back pain, screen fatigue, and burnout. For employers it shows up as lower productivity and higher turnover.",
    challenge: "Most wellness tools go unused because they're individual experiences employees have to remember to open. The real problem isn't access to wellness content — it's that remote work removed the social and environmental cues that made healthy habits happen naturally.",
    solution: "Designed HealthHub to bring short health breaks directly into Slack and Teams, make them a shared habit through small peer groups called Break Pods, and give HR teams anonymized team-level wellbeing data to show ROI without compromising employee privacy.",
    results: [
      "Full PRD written covering two customer types: employees (engagement and retention) and HR teams (ROI and renewal)",
      "Break Pods differentiator designed: peer-paired breaks inside existing work tools",
      "Anonymized HR dashboard scoped to balance employer ROI needs with employee privacy",
      "Onboarding flow designed across three focus tracks: Move, Reset, and Connect",
    ],
    skills: ["Product Strategy", "User Research", "B2B SaaS", "Roadmapping", "Metrics Design", "Feature Scoping"],
    stack: ["Figma", "Notion", "Miro", "Slack API", "Microsoft Teams API"],
    images: ["1.png", "2.png"],
    accentColor: "#ffbba6",
    index: "09",
    pm: {
      role: "Product Manager",
      industry: ["HealthTech"],
      tags: ["Product", "Product Management"],
      productVision: "A remote workplace where taking care of yourself is a normal part of the workday, and something you do with other people.",
      productMission: "Make small, realistic health habits easy for remote employees, and give employers a trustworthy way to support them.",
      usp: "Wellness that happens inside the workday, together with your team. Wellhub and Headspace for Work are individual experiences that people have to remember to open. HealthHub prompts a short break inside Slack or Teams and does it with a pod of colleagues, so skipping it feels different from ignoring a solo reminder.",
      problemStatement: "Remote and hybrid employees find it hard to stay healthy during the workday because home is now the office and nobody is around to take a break with. Employers want to help, but most wellness tools go unused.",
      hmw: "How might we make healthy habits feel easy and social for people who work alone?",
      goalsTable: [
        { who: "Employees", goal: "Feel better during the workday without adding effort", solution: "Short breaks prompted inside Slack or Teams, taken together with a pod" },
        { who: "Employees", goal: "Feel less alone", solution: "Break Pods and an anonymous community" },
        { who: "HR teams", goal: "See whether the wellness spend is working", solution: "Anonymized team-level wellbeing trends and participation data" },
        { who: "HealthHub", goal: "Get used daily and renewed", solution: "Shared habits that people are less likely to drop" },
      ],
      marketStats: [
        "Corporate wellness market projected to rise from $61.2 billion (2021) to $94.6 billion by 2026 (MarketsandMarkets)",
        "Low employee engagement and participation is named as the major challenge for corporate wellness programs",
        "HealthHub has two customers: the employee who uses it daily, and the HR team who renews it",
      ],
      competitors: ["HealthHub", "Wellhub", "Headspace for Work"],
      competitorRows: [
        { feature: "Product offerings", values: { HealthHub: "Virtual communities, desk-friendly micro-breaks, live workshops", Wellhub: "One subscription for gyms, trainers, and wellness apps", "Headspace for Work": "Meditations, focus music, sleep content, AI companion" } },
        { feature: "Target market", values: { HealthHub: "Remote and hybrid employees and their HR teams", Wellhub: "Global HR teams, any work setup", "Headspace for Work": "Companies tackling burnout and stress" } },
        { feature: "Strength", values: { HealthHub: "Peer connection and accountability", Wellhub: "Everything bundled, lower cost per employee", "Headspace for Work": "Trusted mental health brand" } },
        { feature: "User experience", values: { HealthHub: "Nudges inside work tools, quick at-desk activities", Wellhub: "Mobile app to browse partners and check in to gyms", "Headspace for Work": "Polished app for solo daily habits" } },
      ],
      biggestChallenge: "Wellhub, because it already has relationships with HR teams and offers one simple bundle.",
      marketOpening: "Both competitors are individual experiences. Neither makes health a shared habit inside the workday.",
      userResearchWho: "Remote and hybrid employees, HR and people operations managers, and wellness professionals (therapists, coaches, ergonomists).",
      personas: [
        {
          name: "David, 32",
          role: "Remote Financial Analyst, Lagos, Nigeria",
          mindset: "Career-driven and getting more health-conscious. Wants efficient, simple solutions.",
          behaviours: "Sits 9–10 hours a day and often eats at his desk. Ignores his smartwatch reminders. Scrolls social media on breaks instead of moving.",
          goals: "Set firmer work-life boundaries, exercise 30 minutes a day, and improve his posture.",
          painPoints: "Lower back pain, screen fatigue, burnout from always-on culture, and missing his coworkers.",
        },
      ],
      mvpFeatures: [
        { priority: "Must have", feature: "Break nudges inside Slack or Teams", why: "Meets users in the tool they already have open" },
        { priority: "Must have", feature: "Break Pods (small peer groups, anonymous option)", why: "The core differentiator, and the main driver of daily use" },
        { priority: "Must have", feature: "10-second mood and energy check-in", why: "A simple habit loop, and the data behind team trends" },
        { priority: "Should have", feature: "Articles and micro-guides", why: "Cheap to build and useful on day one" },
        { priority: "Should have", feature: "Live workshops", why: "Already part of competitor analysis" },
        { priority: "Should have", feature: "Anonymized HR team snapshot", why: "Shows return on spend to buyers — group trends only, never individual data" },
        { priority: "Later", feature: "Licensed therapist access", why: "High value, but needs partners and compliance work" },
        { priority: "Later", feature: "Life-stage pods (e.g. new parents returning to work)", why: "Extends the pod model once it is proven" },
      ],
      userFlow: "Employer invites employee → Welcome screen → Work email + account creation → Privacy screen → Choose focus (Move, Reset, or Connect) → Connect Slack or Teams → 10-second check-in → Pod home screen → Break nudge → Break screen → Post-break feedback → Weekly recap",
      successMetrics: [
        { category: "Acquisition", metric: "Employer activation rate", detail: "% of client companies where 30%+ of invited employees join within 14 days" },
        { category: "Activation", metric: "Onboarding completion rate", detail: "% who finish signup, connect Slack/Teams, and join a pod" },
        { category: "Engagement", metric: "Weekly pod participation rate", detail: "% of active users who join at least one pod break per week" },
        { category: "Engagement", metric: "WAU/MAU ratio", detail: "Weekly active users vs monthly active users" },
        { category: "Retention", metric: "30-day and 90-day retention", detail: "% of users still active a month and three months after joining" },
        { category: "Retention", metric: "Employer renewal rate", detail: "% of client companies that renew their contract" },
      ],
      keyLearnings: [
        "Distribution beats destination: integrating directly into existing workflows (Slack/Teams) drives higher adoption than building a separate destination app.",
        "Balancing the B2B dual-customer dynamic requires strict data boundaries: the anonymized HR snapshot was critical to solving the tension between employer ROI needs and employee privacy.",
        "Social accountability drives retention over solo notifications: pairing a prompt with peer connection is the true differentiator for transforming a temporary action into a sustained daily habit.",
      ],
      prdUrl: "https://docs.google.com/document/d/1shTbGsqfN1HE_p_O2aUNPSrVeeWNTfzKL9_A6g5GzK0/edit?usp=sharing",
    },
  },
  {
    slug: "yuki-food-app",
    name: "Yuki Food App",
    category: "UX Design",
    url: "https://www.figma.com/design/JnjPWa5uJuLUoqLk48Ots1/Yuki-Sushi-App?node-id=0-1&t=1Fcum0GfOj59mA1m-1",
    tagline: "An accessible food-ordering app for a sushi restaurant, designed and usability-tested with assistive-technology users.",
    description: "Lead UX Designer on Yuki — a mobile food-ordering app engineered from the ground up to be fully accessible, working just as seamlessly for screen reader users as for anyone else.",
    client: "Design project",
    clientBackground: "Food ordering apps consistently fail users with disabilities. Users with visual impairments frequently abandon carts because they literally cannot find the checkout button using a screen reader. Meanwhile, estimated delivery times are notoriously inaccurate, causing frustration for all users.",
    challenge: "Most food-ordering apps ignore the accessibility gap entirely. The challenge was designing for assistive technology without trading off visual quality or business goals — and testing with real users who rely on screen readers, not just simulating their experience.",
    solution: "Conducted user research with college students, busy professionals, and visually impaired users. Ran usability testing with assistive technology users. Redesigned the core ordering flow around screen-reader compatibility, one-tap re-ordering, and real-time delivery tracking.",
    results: [
      "Redesigned app reduced time-to-checkout for visually impaired users by more than 30% in usability testing",
      "Competitive analysis identified accessibility as a clear gap across Uber Eats and DoorDash",
      "Features designed for accessibility (persistent account icon, high contrast, streamlined navigation) improved checkout speed for all users",
    ],
    skills: ["UX Research", "Accessibility Design", "Usability Testing", "Competitive Analysis", "Mobile Design", "Figma"],
    stack: ["Figma", "Maze", "WCAG Guidelines"],
    images: ["1.png"],
    accentColor: "#ff8c6b",
    index: "10",
    pm: {
      role: "Lead UX Designer (solo)",
      industry: ["Food & Beverage"],
      tags: ["Accessibility", "Mobile Design", "UX Research", "Usability Testing"],
      productVision: "A universally accessible digital ordering experience where finding, purchasing, and tracking food is completely frictionless for every user.",
      productMission: "Remove friction from digital food ordering for the full spectrum of users, and provide reliable, real-time transparency into delivery logistics.",
      usp: "While major competitors focus on aggressive discounting or massive restaurant selection, they consistently fail basic accessibility standards. Yuki's checkout and navigation are optimized for screen-reader compatibility, capturing an underserved market while improving the experience for everyone.",
      problemStatement: "Working adults and busy students want to order food quickly, but existing apps have cluttered interfaces, lack real-time delivery tracking, and are completely inaccessible to users relying on assistive technology.",
      hmw: "How might we create a frictionless ordering and tracking experience that accommodates both the speed required by busy professionals and the technical requirements of visually impaired users?",
      goalsTable: [
        { who: "Users with visual impairments", goal: "Navigate and checkout independently", solution: "Screen-reader-optimized checkout flow, high contrast, and clear audio feedback" },
        { who: "Busy professionals / students", goal: "Re-order food quickly", solution: "One-tap add-to-cart and persistent account management to save details" },
        { who: "All users", goal: "Know exactly when food arrives", solution: "Real-time order status and live dispatch tracking" },
        { who: "Restaurant operations", goal: "Reduce cart abandonment", solution: "Clutter-free, accessible checkout process that prevents user drop-off" },
      ],
      marketStats: [
        "Four core pain points across the food delivery category: accessibility failures, cluttered browsing, lack of real-time updates, and unreliable delivery windows",
        "Most apps fail basic screen-reader tests — an accessibility gap no major competitor is addressing",
        "Uber Eats and DoorDash both monetize through in-app advertising that inherently breaks screen-reader compatibility",
      ],
      competitors: ["Yuki", "Uber Eats", "DoorDash"],
      competitorRows: [
        { feature: "Product offerings", values: { Yuki: "Streamlined food ordering with high-fidelity tracking and accessibility-first design", "Uber Eats": "Global aggregator for food, groceries, and retail delivery", DoorDash: "Massive aggregator with a strong subscription model (DashPass)" } },
        { feature: "Target market", values: { Yuki: "Busy professionals and users relying on assistive technology", "Uber Eats": "Broad consumer base looking for infinite choices", DoorDash: "Broad consumer base heavily motivated by discounts and subscriptions" } },
        { feature: "Strengths", values: { Yuki: "Screen-reader optimized checkout, clutter-free UI, and highly accurate real-time tracking", "Uber Eats": "Massive restaurant network and established logistical routing", DoorDash: "Strong loyalty loop and wide geographic coverage" } },
        { feature: "Weaknesses", values: { Yuki: "Smaller initial restaurant footprint and user base", "Uber Eats": "Aggressive cross-selling and dynamic ad carousels cause extreme friction for screen readers", DoorDash: "Delivery estimates frequently shift; complex, multi-page checkout processes" } },
        { feature: "User experience", values: { Yuki: "High contrast, clear audio labels, and persistent one-tap account access", "Uber Eats": "Cluttered interface requiring heavy scrolling; overwhelming cognitive load", DoorDash: "Feature-heavy UI that prioritizes upselling over simple task completion" } },
      ],
      biggestChallenge: "Uber Eats, because it already has a massive installed user base, established logistical infrastructure, and habituated daily users.",
      marketOpening: "Both major competitors monetize through in-app advertising and heavy cross-selling, which inherently clutters the UI and completely breaks screen-reader compatibility. Neither offers a truly accessible, straight-to-checkout experience.",
      userResearchWho: "College students, busy working professionals, and users with visual impairments who rely on screen-reading technology.",
      userResearchInsights: "Users want fast re-ordering of familiar items. Visually impaired users reported a high rate of cart abandonment simply because the UI hid the checkout functions from their screen readers. Ambiguous delivery windows were a universal complaint across all user types.",
      personas: [
        {
          name: "James, 34",
          role: "Medical Doctor",
          mindset: "Values his limited free time, highly tech-savvy, visually impaired.",
          behaviours: "Wants healthy meals quickly, but often has to ask for help ordering because standard apps don't work with his screen reader.",
          goals: "Order food independently, quickly, and track exactly when it will arrive at his door.",
          painPoints: "Inaccessible apps, hidden checkout buttons, and fighting interfaces that lack descriptive audio labels.",
        },
      ],
      mvpFeatures: [
        { priority: "Must have", feature: "Accessible checkout (screen-reader support)", why: "The core product differentiator. Elevated to top priority after Round 1 usability testing." },
        { priority: "Must have", feature: "Real-time order & delivery tracking", why: "Solves the highest-friction complaint of both able-bodied and disabled users." },
        { priority: "Must have", feature: "Persistent account management", why: "Speeds up checkout by saving address, payment, and user details across sessions." },
        { priority: "Should have", feature: "One-tap add-to-cart", why: "Reduces friction for returning users ordering familiar items from search results." },
        { priority: "Should have", feature: "Clutter-free category navigation", why: "Gets users to what they want with the fewest steps possible." },
      ],
      userFlow: "Home Dashboard → Menu Browsing/Search → One-Tap Add to Cart → Checkout (Screen-reader optimized confirmation) → Live Order Tracking. Account management accessible from every screen via a persistent top-navigation icon.",
      successMetrics: [
        { category: "Efficiency", metric: "Time-to-checkout", detail: "Usability testing showed the redesigned app reduced time for visually impaired users by more than 30%" },
        { category: "Conversion", metric: "Task Success Rate / Cart Abandonment", detail: "Measures how many users successfully navigate from adding an item to completing checkout without dropping off" },
        { category: "Satisfaction", metric: "Feedback and navigation error rate", detail: "Qualitative feedback and error rate during navigation" },
      ],
      keyLearnings: [
        "Designing for accessibility does not require trading off visual design quality or business goals. Testing early with assistive technology surfaced friction points that would not have been visible otherwise.",
        "The features designed for accessibility — persistent account icon, higher contrast, streamlined navigation — actually improved checkout speed and usability for all users. Inclusive design is good product management.",
      ],
      nextSteps: [
        "Run an extended beta with a larger group of visually impaired participants to refine screen reader compatibility and catch edge cases.",
        "Scope the technical requirements for voice-activated search to reduce dependence on screen interaction.",
        "Partner with the restaurant's operations team to pilot the live dispatch tracking API in a real-world environment.",
      ],
      figmaUrl: "https://www.figma.com/design/JnjPWa5uJuLUoqLk48Ots1/Yuki-Sushi-App?node-id=0-1&t=1Fcum0GfOj59mA1m-1",
      presentationUrl: "https://docs.google.com/presentation/d/1N7BiSiJBueA64tfRkq7mQQbCWesvIK7uy38BQY8xF0s/edit?usp=sharing",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}
