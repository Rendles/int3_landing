export const siteContent = {
  brand: {
    name: "Int3grate",
    tagline: "A control plane for digital employees and AI processes inside the business.",
  },
  nav: [
    { label: "Capabilities", href: "#pillars", id: "pillars" },
    { label: "How it works", href: "#how-it-works", id: "how-it-works" },
    { label: "Security", href: "#security", id: "security" },
    { label: "Dashboard", href: "#dashboard", id: "dashboard" },
    { label: "FAQ", href: "#faq", id: "faq" },
  ],
  hero: {
    eyebrow: "Managed AI work for business",
    title: "Deploy AI employees without black-box risk",
    description:
      "Int3grate helps companies launch digital employees inside defined departments, with memory boundaries, approval checkpoints, access control, limits, and a business dashboard.",
    bullets: [
      "Department isolation",
      "Approval for critical actions",
      "Memory and access control",
      "Transparent spend and audit trail",
    ],
    primaryCta: "Request demo",
    secondaryCta: "See how it works",
    trustLine: "For teams that need more than AI. They need managed AI work.",
    stats: [
      { label: "Active agents", value: "12" },
      { label: "Pending approvals", value: "5" },
      { label: "Cost this month", value: "€4,820" },
    ],
  },
  logos: ["Northline", "VectraOps", "Meridian", "Scalepath", "Aster", "Lineform"],
  positioning: {
    eyebrow: "What this is",
    title: "Not another AI chat. And not a magical agent with no limits.",
    description:
      "Int3grate is a system where a company creates digital employees for its departments and controls what they can see, what they can do, what needs approval, and what it costs.",
    cards: [
      {
        title: "A standard AI tool",
        points: ["Answers questions", "Helps with work", "But gives the business very little control"],
      },
      {
        title: "An autonomous agent without guardrails",
        points: [
          "Can do too much",
          "Hard to explain to security",
          "Difficult to limit and verify",
        ],
      },
      {
        title: "Int3grate",
        points: [
          "Works through tasks and runs",
          "Lives inside a department domain",
          "Stops at approval and keeps a clear history",
        ],
      },
    ],
  },
  problem: {
    eyebrow: "The problem",
    title: "Companies want AI automation. They do not want to lose control.",
    cards: [
      "AI sees data it should not see",
      "AI can take an unwanted action",
      "It is unclear why it made a decision",
      "Spend grows, but no one can explain it well",
    ],
    answerTitle: "Int3grate gives companies a controlled environment for AI work",
    answerPoints: [
      "Departments stay isolated",
      "Actions are limited by policy and permissions",
      "Risky steps go to approval",
      "Cost and history stay visible to the business",
    ],
  },
  pillars: {
    eyebrow: "Core principles",
    title: "Control that does not get in the way of shipping AI work",
    description:
      "The platform is built around clear rules: where AI works, what it remembers, what tools it can use, and when it must stop.",
    items: [
      {
        key: "isolation",
        title: "Department isolation",
        description:
          "Each department has its own data, tools, limits, and approval path.",
      },
      {
        key: "memory",
        title: "Managed memory",
        description:
          "AI works only with the context it is allowed to use: company memory, department memory, agent memory, and working chat context.",
      },
      {
        key: "approval",
        title: "Approval for critical actions",
        description:
          "If an action is risky, the system pauses the process and sends it for approval.",
      },
      {
        key: "access",
        title: "Tool access control",
        description:
          "AI can read, analyze, and act only within the permissions it has been given.",
      },
      {
        key: "spend",
        title: "Transparent spend",
        description:
          "You can see cost by users, agents, departments, and tasks in one dashboard.",
      },
      {
        key: "audit",
        title: "Action history",
        description:
          "Every run, every step, every approval, and every tool call stays visible.",
      },
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: "This is not AI magic. It is a managed run with clear rules.",
    items: [
      {
        title: "Create a digital employee",
        points: ["Define the role", "Choose the department", "Connect memory", "Assign access"],
      },
      {
        title: "Assign a task",
        points: ["One-off task", "Chat with no write actions", "Scheduled run"],
      },
      {
        title: "The system executes the run",
        points: [
          "Uses the right memory",
          "Calls models",
          "Uses approved tools",
          "Checks policy and limits",
        ],
      },
      {
        title: "Risky actions go to approval",
        points: ["Publishing", "Sending", "Data changes", "Sensitive actions"],
      },
      {
        title: "The business sees the result in the dashboard",
        points: ["Cost", "History", "Status", "Security", "Department activity"],
      },
    ],
  },
  dashboard: {
    eyebrow: "Product showcase",
    title: "A dashboard that proves control",
    description:
      "Int3grate shows not just the result, but how AI worked, what it saw, where it stopped, what it cost, and who approved the action.",
    tabs: [
      {
        id: "control",
        label: "Control",
        metrics: [
          { label: "Active agents", value: "12", delta: "+3 this week" },
          { label: "Open runs", value: "28", delta: "6 waiting for approval" },
          { label: "Policy check", value: "99.2%", delta: "error rate under 1%" },
        ],
      },
      {
        id: "spend",
        label: "Spend",
        metrics: [
          { label: "Cost this month", value: "€4,820", delta: "within team budget" },
          { label: "Marketing", value: "€1,480", delta: "31% of total spend" },
          { label: "Finance", value: "€1,120", delta: "limit not exceeded" },
        ],
      },
      {
        id: "approvals",
        label: "Approvals",
        metrics: [
          { label: "Pending approvals", value: "5", delta: "2 critical actions" },
          { label: "Approval rate", value: "87%", delta: "average over 30 days" },
          { label: "Average time", value: "14 min", delta: "from run to decision" },
        ],
      },
      {
        id: "security",
        label: "Security",
        metrics: [
          { label: "Isolated domains", value: "4", delta: "Marketing, Finance, Support, Legal" },
          { label: "Read-only agents", value: "7", delta: "no write actions" },
          { label: "Policy triggers", value: "18", delta: "over the last 7 days" },
        ],
      },
    ],
    departments: [
      { name: "Marketing", value: 68, spend: "€1,480", status: "stable" },
      { name: "Finance", value: 52, spend: "€1,120", status: "guarded" },
      { name: "Support", value: 44, spend: "€930", status: "stable" },
      { name: "Legal", value: 31, spend: "€610", status: "review" },
    ],
    tasks: [
      { name: "Prepare Q2 campaign package", dept: "Marketing", status: "Run completed", cost: "€84" },
      { name: "Reconcile invoice batch", dept: "Finance", status: "Waiting for approval", cost: "€63" },
      { name: "Update help center", dept: "Support", status: "Policy check passed", cost: "€29" },
      { name: "Review NDA draft", dept: "Legal", status: "Read-only mode", cost: "€18" },
    ],
    approvals: [
      {
        actor: "Marketing Content Agent",
        action: "Publish promo post",
        evidence: "3 sources referenced, budget ok",
        level: "Manager review required",
      },
      {
        actor: "Finance Ops Agent",
        action: "Export report to ERP",
        evidence: "write action blocked",
        level: "CFO approval",
      },
      {
        actor: "Support QA Agent",
        action: "Change response macro",
        evidence: "policy trigger: template change",
        level: "Team lead approval",
      },
    ],
    trace: [
      "Memory scope: Company / Marketing / Agent",
      "Allowed tools: Brand Library, CMS, Social Publisher",
      "Policy check: publish_action requires approval",
      "Approval granted: Marketing Lead",
      "Run completed: 4 steps, 1 tool write",
    ],
    topTools: [
      { name: "Brand Library", usage: "91%" },
      { name: "CMS", usage: "72%" },
      { name: "Knowledge Base", usage: "64%" },
      { name: "Social Publisher", usage: "39%" },
    ],
  },
  explainer: {
    eyebrow: "Memory, approval, control",
    title: "Complex concepts explained through a simple interface",
    panels: [
      {
        title: "Memory",
        points: [
          "Shared company memory",
          "Department memory",
          "Agent memory",
          "Working chat context",
        ],
      },
      {
        title: "Approval",
        points: [
          "AI prepares a draft",
          "Risky action is paused",
          "A manager reviews the evidence",
          "The workflow continues only after a decision",
        ],
      },
      {
        title: "Control",
        points: [
          "Limits and budget guardrails",
          "Permissions and allowed tools",
          "Approval routes",
          "Action log and transparent cost",
        ],
      },
    ],
  },
  useCase: {
    eyebrow: "Example use case",
    title: "An AI employee for marketing",
    description:
      "A simple scenario: a content agent helps the team, but publishing remains a managed action with an approval checkpoint.",
    steps: [
      "A marketer creates a content agent",
      "Connects shared brand memory and marketing memory",
      "Grants read access to older posts",
      "Gives limited access to the social publishing tool",
      "Assigns a task: prepare and publish a promo post",
      "AI prepares the draft",
      "Publishing goes to approval",
      "A manager confirms the action",
      "The system publishes the post",
      "The dashboard shows cost and history",
    ],
  },
  trust: {
    eyebrow: "Why teams trust it",
    title: "Why you can show this to the business and security",
    points: [
      "Not a black-box runtime, but a managed system.",
      "Departments do not get mixed together.",
      "Risky actions do not happen silently.",
      "There is a clear audit trail.",
      "Cost is visible at every level.",
      "Memory and tool boundaries are explicit.",
      "AI does not run wild. It works through tasks and runs.",
      "You can roll out by department instead of taking one large company-wide risk.",
    ],
  },
  audience: {
    eyebrow: "Who it is for",
    title: "Who Int3grate is for",
    cards: [
      {
        title: "Operations",
        description: "Want to automate processes without chaos or invisible risk.",
      },
      {
        title: "Product / Innovation",
        description: "Want to roll out AI in phases, safely, and with a clear rollout model.",
      },
      {
        title: "Department leads",
        description: "Want digital employees inside their own domain, not a platform with no boundaries.",
      },
      {
        title: "Security / Compliance",
        description: "Want to see memory boundaries, approvals, permissions, and action history.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        question: "Is this just an AI chat?",
        answer:
          "No. Chat can be one mode, but Int3grate is a platform for managed AI work with domains, memory, permissions, approvals, and a dashboard.",
      },
      {
        question: "How is this different from regular AI agents?",
        answer:
          "Regular agents often optimize for autonomy. Int3grate optimizes for managed execution: where AI works, what it can see, what it can do, and where it must stop.",
      },
      {
        question: "What does department isolation mean?",
        answer:
          "Each department has its own data sources, tools, limits, and approval logic. Marketing should not accidentally see Finance, and Legal should not operate as Support.",
      },
      {
        question: "What actions can be sent for approval?",
        answer:
          "Publishing, sending, changing data, external write actions, and any step the company considers sensitive. The rules are defined by platform policies.",
      },
      {
        question: "How is spend controlled?",
        answer:
          "The platform shows spend by departments, agents, tasks, and users. You can set limits and see which processes create the most load.",
      },
      {
        question: "Can AI act without a person?",
        answer:
          "Yes, but only inside approved scenarios. If a step requires approval by policy, the run stops and continues only after a human decision.",
      },
      {
        question: "Which departments is this for?",
        answer:
          "Marketing, support, finance operations, legal, product ops, and other teams that want useful AI without losing control.",
      },
      {
        question: "Is this meant to replace employees?",
        answer:
          "No. The product helps teams introduce digital employees for specific tasks and processes. It is about managed automation, not replacing people wholesale.",
      },
    ],
  },
  finalCta: {
    title: "Roll out AI work by department with control from day one",
    description:
      "Int3grate helps teams introduce AI automation gradually, transparently, and without black-box risk.",
    primary: "Request demo",
    secondary: "Talk about a pilot",
    note: "Built for companies that want more than a quick AI experiment. They want AI inside real business processes.",
  },
  footer: {
    contact: "hello@int3grate.ai",
    links: ["Capabilities", "Security", "Dashboard", "FAQ"],
    copyright: "© 2026 Int3grate. Managed AI work for business.",
  },
} as const;
