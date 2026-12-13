/* ==========================================================================
   LEARN DIGITAL FREE — CENTRALIZED CURRICULUM DATABASE (data.js)
   ==========================================================================
   Edit YouTube video IDs, titles, descriptions, or lessons right here.
   Every HTML page reads directly from this `COURSES` array.
   ========================================================================== */

const COURSES = [
  // ========================================================================
  // TRACK A: Digital Knowledge Basics (Digital 101)
  // ========================================================================
  {
    id: "digital-101",
    trackCode: "Track A",
    category: "Digital Foundations",
    title: "Digital Knowledge Basics (Digital 101)",
    level: "Beginner",
    icon: "🌐",
    featured: true,
    summary: "Master the 8 core pillars of modern digital citizenship: identity, healthy device balance, online safety, cybersecurity, empathy, communication, digital literacy, and legal rights.",
    lessons: [
      {
        id: 1,
        title: "1. Digital Identity: Managing Your Online Reputation",
        youtubeId: "M7lc1UVf-VE",
        duration: "08:30",
        summary: "Understand how your digital footprint is formed across social networks, search engines, and public profiles, and learn practical steps to curate a positive long-term persona.",
        takeaways: [
          "Audit what appears when someone searches your full name",
          "Separate personal social profiles from public professional accounts",
          "Understand how permanent screenshots and archived pages affect reputation"
        ]
      },
      {
        id: 2,
        title: "2. Digital Use: Healthy Screen & Media Balance",
        youtubeId: "M7lc1UVf-VE",
        duration: "07:45",
        summary: "Take back control of your attention from infinite-scroll feeds and notification loops so technology supports your real-world goals instead of draining focus.",
        takeaways: [
          "Configure notification batches and Focus / Do Not Disturb schedules",
          "Identify persuasive design patterns built to maximize screen time",
          "Create device-free routines for sleep, meals, and deep work"
        ]
      },
      {
        id: 3,
        title: "3. Digital Safety: Navigating & Avoiding Online Risks",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:15",
        summary: "Recognize and protect yourself and younger family members from cyberbullying, online grooming, algorithmic radicalization, and harmful content.",
        takeaways: [
          "Use platform privacy controls, mute filters, and reporting tools effectively",
          "Spot early warning signs of manipulative online groups and grooming",
          "Configure content filters and safe-search boundaries across devices"
        ]
      },
      {
        id: 4,
        title: "4. Digital Security: Defending Against Scams & Malware",
        youtubeId: "M7lc1UVf-VE",
        duration: "10:20",
        summary: "Detect phishing messages, fake login pages, and malicious downloads before they compromise your devices, money, or personal files.",
        takeaways: [
          "Verify sender domains and suspicious links before clicking",
          "Keep operating systems and browsers patched automatically",
          "Protect sensitive data with encrypted backups and strong authentication"
        ]
      },
      {
        id: 5,
        title: "5. Digital Emotional Intelligence: Empathy Online",
        youtubeId: "M7lc1UVf-VE",
        duration: "07:10",
        summary: "Bridge the empathy gap caused by screen distance by practicing constructive disagreement, active listening, and supportive online behavior.",
        takeaways: [
          "Understand why lack of vocal tone and body language escalates text conflicts",
          "Pause before replying to provocative posts or heated group chats",
          "Build supportive, respectful communities in workplaces and classrooms"
        ]
      },
      {
        id: 6,
        title: "6. Digital Communication: Clear & Effective Collaboration",
        youtubeId: "M7lc1UVf-VE",
        duration: "08:50",
        summary: "Choose the right digital channel—email, chat, video call, or shared doc—and write clear messages that respect other people's time.",
        takeaways: [
          "Match message urgency to asynchronous vs. synchronous channels",
          "Write concise emails with clear subject lines and action items",
          "Run focused video meetings with shared agendas and notes"
        ]
      },
      {
        id: 7,
        title: "7. Digital Literacy: Evaluating Information & Computational Thinking",
        youtubeId: "M7lc1UVf-VE",
        duration: "11:05",
        summary: "Fact-check viral claims using lateral reading, evaluate source credibility, and apply step-by-step computational thinking to solve everyday problems.",
        takeaways: [
          "Use lateral reading to verify unfamiliar news sites and claims",
          "Break complex tasks into logical steps, patterns, and rules",
          "Create and share digital content responsibly with proper attribution"
        ]
      },
      {
        id: 8,
        title: "8. Digital Rights: Privacy, Copyright & Online Speech",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:40",
        summary: "Know your personal data rights, respect intellectual property and Creative Commons licenses, and understand the boundaries between free expression and hate speech.",
        takeaways: [
          "Review app permissions and opt out of unnecessary data tracking",
          "Distinguish copyrighted material from royalty-free and Creative Commons works",
          "Understand legal protections against harassment, defamation, and hate speech"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK B: Google Workspace Mastery
  // ========================================================================
  {
    id: "google-workspace",
    trackCode: "Track B",
    category: "Productivity",
    title: "Google Workspace Mastery",
    level: "Beginner",
    icon: "📁",
    featured: true,
    summary: "Work faster in Docs, Sheets, Slides, and Drive using free cloud tools for real-time team collaboration, clean formatting, and organized file systems.",
    lessons: [
      {
        id: 1,
        title: "1. Google Docs: Clean Formatting, Templates & Live Collaboration",
        youtubeId: "M7lc1UVf-VE",
        duration: "10:15",
        summary: "Create polished reports and proposals using heading styles, document outlines, suggesting mode, and reusable templates.",
        takeaways: [
          "Use Heading 1–3 styles to generate automatic navigation outlines",
          "Collaborate cleanly with Suggesting mode and resolved comment threads",
          "Export documents cleanly to PDF, DOCX, or shareable web links"
        ]
      },
      {
        id: 2,
        title: "2. Google Sheets: Essential Formulas, Sorting & Charts",
        youtubeId: "M7lc1UVf-VE",
        duration: "13:20",
        summary: "Turn raw numbers into clear answers using SUMIFS, COUNTIF, XLOOKUP, filter views, and clean visual charts.",
        takeaways: [
          "Use Filter Views so sorting data never disrupts teammates",
          "Write dynamic summary formulas with SUMIFS and COUNTIFS",
          "Build readable bar and line charts for budgets and trackers"
        ]
      },
      {
        id: 3,
        title: "3. Google Slides: Visual Storytelling & Clean Deck Design",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:50",
        summary: "Design persuasive, clutter-free presentations using slide masters, alignment guides, and visual hierarchy.",
        takeaways: [
          "Apply one core idea per slide instead of dense walls of text",
          "Edit Theme Builder layouts to update fonts and colors globally",
          "Use speaker notes and presenter view for confident delivery"
        ]
      },
      {
        id: 4,
        title: "4. Google Drive: Folder Structure, Permissions & Cloud Backups",
        youtubeId: "M7lc1UVf-VE",
        duration: "08:40",
        summary: "Organize files with a logical numbering system and prevent accidental leaks by mastering Viewer, Commenter, and Editor permissions.",
        takeaways: [
          "Structure top-level folders with numbered prefixes (01_Admin, 02_Projects)",
          "Audit link-sharing settings to avoid 'Anyone with the link' exposure",
          "Sync essential desktop folders safely with Google Drive for Desktop"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK C: Practical AI Skills
  // ========================================================================
  {
    id: "practical-ai",
    trackCode: "Track C",
    category: "AI & Automation",
    title: "Practical AI Skills for Everyday Work",
    level: "Beginner",
    icon: "✨",
    featured: true,
    summary: "Learn how large language models work, write structured prompts, accelerate research and writing, and use AI image tools ethically and safely.",
    lessons: [
      {
        id: 1,
        title: "1. AI Basics & Structured Prompt Engineering",
        youtubeId: "M7lc1UVf-VE",
        duration: "11:10",
        summary: "Understand what generative AI actually does under the hood and use the Role-Context-Task-Format framework to get reliable outputs.",
        takeaways: [
          "Give clear context, constraints, and examples instead of vague one-liners",
          "Iterate with follow-up refinements to shape tone and depth",
          "Recognize hallucinations and never paste confidential passwords or PII"
        ]
      },
      {
        id: 2,
        title: "2. Using AI for Writing, Research & Summarization",
        youtubeId: "M7lc1UVf-VE",
        duration: "12:05",
        summary: "Turn messy meeting notes into structured action plans, summarize long articles, and draft clear outlines while keeping your authentic voice.",
        takeaways: [
          "Extract key decisions and action items from raw transcripts",
          "Use AI as a brainstorming partner and structure editor",
          "Cross-check every factual claim and citation against primary sources"
        ]
      },
      {
        id: 3,
        title: "3. AI Image & Media Tools Responsibly",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:30",
        summary: "Generate custom illustrations, thumbnails, and presentation visuals while respecting copyright, disclosure norms, and ethical boundaries.",
        takeaways: [
          "Describe composition, lighting, and style clearly in visual prompts",
          "Avoid generating misleading deepfakes or infringing trademarked characters",
          "Label synthetic media transparently in educational and commercial projects"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK D: Web & No-Code Foundations
  // ========================================================================
  {
    id: "web-foundations",
    trackCode: "Track D",
    category: "Web & No-Code",
    title: "Web & No-Code Foundations",
    level: "Beginner",
    icon: "🚀",
    featured: true,
    summary: "Understand how domains, DNS, and hosting connect, build modern web pages with HTML/CSS and AI assistance, and publish free sites on GitHub Pages.",
    lessons: [
      {
        id: 1,
        title: "1. How the Web Works: Domains, DNS & Hosting",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:25",
        summary: "Demystify what happens behind the scenes when you type a URL into a browser and hit Enter.",
        takeaways: [
          "Understand the difference between a domain registrar and a web host",
          "Learn what A records, CNAME records, and SSL/HTTPS certificates do",
          "Diagnose common DNS propagation issues when launching a site"
        ]
      },
      {
        id: 2,
        title: "2. Building a Clean Website with HTML/CSS & AI",
        youtubeId: "M7lc1UVf-VE",
        duration: "14:15",
        summary: "Learn essential HTML structure and CSS styling so you can prompt AI coding assistants effectively and customize any webpage yourself.",
        takeaways: [
          "Read semantic HTML tags: header, nav, main, section, and footer",
          "Inspect and tweak spacing, colors, and fonts in browser DevTools",
          "Verify mobile responsiveness across phone and desktop screen sizes"
        ]
      },
      {
        id: 3,
        title: "3. Publishing Free Websites with GitHub Pages",
        youtubeId: "M7lc1UVf-VE",
        duration: "10:45",
        summary: "Host fast, ad-free static websites at zero monthly cost using GitHub repositories and custom domains.",
        takeaways: [
          "Create a public GitHub repository and upload your site files",
          "Activate GitHub Pages with automatic free HTTPS encryption",
          "Connect a custom domain name using CNAME and A records"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK E: Digital Marketing & Social Media
  // ========================================================================
  {
    id: "digital-marketing",
    trackCode: "Track E",
    category: "Marketing & Growth",
    title: "Digital Marketing & Social Media Essentials",
    level: "Beginner",
    icon: "📣",
    featured: false,
    summary: "Learn how organic search, helpful content, social media storytelling, and paid digital advertising work together to grow any project.",
    lessons: [
      {
        id: 1,
        title: "1. SEO & Helpful Content Basics",
        youtubeId: "M7lc1UVf-VE",
        duration: "11:40",
        summary: "Help people find your website on Google by answering real search questions with clear headings, fast pages, and descriptive titles.",
        takeaways: [
          "Research real user questions with search autocomplete and People Also Ask",
          "Write clear page titles, meta descriptions, and descriptive alt text",
          "Monitor search impressions and clicks in Google Search Console"
        ]
      },
      {
        id: 2,
        title: "2. Sustainable Social Media Growth",
        youtubeId: "M7lc1UVf-VE",
        duration: "10:05",
        summary: "Build an engaged audience without burning out by focusing on repeatable content pillars, clear hooks, and genuine community replies.",
        takeaways: [
          "Define 3 core content pillars aligned with your audience's needs",
          "Repurpose one long video or article into multiple short posts",
          "Track saves, shares, and replies rather than vanity follower counts"
        ]
      },
      {
        id: 3,
        title: "3. Understanding Online Ads (Search & Social)",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:55",
        summary: "Understand how digital ad auctions, audience targeting, landing pages, and conversion tracking work before spending a single dollar.",
        takeaways: [
          "Compare intent-based Search Ads with discovery-based Social Ads",
          "Understand basic metrics: CTR, CPC, CPA, and conversion rate",
          "Match ad promises directly to focused, fast-loading landing pages"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK F: Everyday Productivity & Cyber Hygiene
  // ========================================================================
  {
    id: "cyber-hygiene",
    trackCode: "Track F",
    category: "Digital Foundations",
    title: "Everyday Productivity & Cyber Hygiene",
    level: "Beginner",
    icon: "🛡️",
    featured: false,
    summary: "Lock down your digital life and declutter your workspace using free password managers, app-based 2FA, and clean file habits.",
    lessons: [
      {
        id: 1,
        title: "1. Setting Up a Password Manager",
        youtubeId: "M7lc1UVf-VE",
        duration: "08:55",
        summary: "Eliminate reused passwords forever by generating and storing unique, strong credentials across all your devices.",
        takeaways: [
          "Create one memorable master passphrase and store an emergency backup",
          "Import weak browser passwords and replace duplicates systematically",
          "Enable browser autofill to spot fake lookalike phishing domains"
        ]
      },
      {
        id: 2,
        title: "2. Two-Factor Authentication (2FA) Done Right",
        youtubeId: "M7lc1UVf-VE",
        duration: "07:50",
        summary: "Add a second lock to your email, banking, and social accounts using authenticator apps and passkeys.",
        takeaways: [
          "Upgrade from SMS text codes to an authenticator app or passkey",
          "Save single-use recovery codes offline in a secure location",
          "Prioritize 2FA on your primary email account first"
        ]
      },
      {
        id: 3,
        title: "3. Digital Decluttering & File Organization",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:10",
        summary: "Tame overflowing Downloads folders, desktop clutter, and inbox overload with a weekly 15-minute reset routine.",
        takeaways: [
          "Use YYYY-MM-DD file naming so documents sort chronologically",
          "Follow the 3-2-1 backup rule for irreplaceable photos and documents",
          "Unsubscribe aggressively from unwanted newsletters and notifications"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK G: Data & Analytics Basics
  // ========================================================================
  {
    id: "data-analytics",
    trackCode: "Track G",
    category: "Data & Analytics",
    title: "Data & Analytics Basics",
    level: "Intermediate",
    icon: "📊",
    featured: false,
    summary: "Learn how to collect structured feedback with online forms, interpret website and campaign metrics, and visualize insights clearly.",
    lessons: [
      {
        id: 1,
        title: "1. Collecting Clean Data with Online Forms",
        youtubeId: "M7lc1UVf-VE",
        duration: "08:25",
        summary: "Design surveys and intake forms in Google Forms that yield clean, structured spreadsheet data ready for analysis.",
        takeaways: [
          "Use multiple-choice and dropdown fields instead of messy free text",
          "Apply response validation for emails, numbers, and dates",
          "Connect form submissions directly to a live Google Sheet"
        ]
      },
      {
        id: 2,
        title: "2. Reading Website & Product Metrics",
        youtubeId: "M7lc1UVf-VE",
        duration: "10:50",
        summary: "Move beyond raw pageviews to understand user sessions, traffic sources, bounce behavior, and goal completions.",
        takeaways: [
          "Distinguish leading indicators from vanity metrics",
          "Use UTM parameters to measure which links drive real engagement",
          "Spot drop-off points in user signup or checkout journeys"
        ]
      },
      {
        id: 3,
        title: "3. Basic Data Visualization & Storytelling",
        youtubeId: "M7lc1UVf-VE",
        duration: "11:15",
        summary: "Choose the right chart type for every dataset and highlight key takeaways so stakeholders understand trends in seconds.",
        takeaways: [
          "Use line charts for trends over time and bar charts for comparisons",
          "Remove visual clutter like 3D effects and unnecessary gridlines",
          "Write action-oriented chart titles that state the main finding"
        ]
      }
    ]
  },

  // ========================================================================
  // TRACK H: Online Career & Freelancing
  // ========================================================================
  {
    id: "online-career",
    trackCode: "Track H",
    category: "Career & Freelancing",
    title: "Online Career & Freelancing Launchpad",
    level: "Beginner",
    icon: "💼",
    featured: false,
    summary: "Showcase your work with a free online portfolio, optimize your LinkedIn profile for recruiters, and master remote collaboration workflows.",
    lessons: [
      {
        id: 1,
        title: "1. Building a Proof-of-Work Digital Portfolio",
        youtubeId: "M7lc1UVf-VE",
        duration: "11:30",
        summary: "Demonstrate your skills with real sample projects and case studies—even before landing your first client or job.",
        takeaways: [
          "Structure project case studies around Problem, Process, and Result",
          "Host your portfolio for free on GitHub Pages or Notion",
          "Include clear contact links and downloadable resume options"
        ]
      },
      {
        id: 2,
        title: "2. LinkedIn Profile Optimization",
        youtubeId: "M7lc1UVf-VE",
        duration: "09:45",
        summary: "Turn your LinkedIn profile into a searchable, high-trust landing page with a clear headline, outcome-focused summary, and featured work.",
        takeaways: [
          "Write a headline stating who you help and what skills you bring",
          "Use quantifiable outcomes in your experience bullet points",
          "Pin your best portfolio projects and certifications in the Featured section"
        ]
      },
      {
        id: 3,
        title: "3. Remote Collaboration & Async Workflows",
        youtubeId: "M7lc1UVf-VE",
        duration: "08:35",
        summary: "Thrive in distributed teams across time zones by mastering written updates, shared task boards, and reliable communication habits.",
        takeaways: [
          "Write clear daily or weekly async status updates",
          "Document decisions in shared wikis instead of buried chat threads",
          "Manage deadlines and client expectations proactively"
        ]
      }
    ]
  }
];