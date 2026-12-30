import type { Content } from "@/types/content";

const en: Content = {
  meta: {
    title: "Dan Tran | Banking Technology, Financial AI & Solution Architecture",
    description:
      "Banking system engineer building toward Financial AI and solution architecture — 9+ years in enterprise software and cloud, developing in the open through the Financial AI Academy, Masterclass videos, and real banking/FinTech case studies.",
  },
  nav: {
    home: "Home",
    academy: "Academy",
    masterclasses: "Masterclasses",
    lab: "Lab",
    insights: "Insights",
    about: "About",
    competencies: "Competencies",
    ventures: "Ventures",
    highlights: "Highlights",
    experience: "Experience",
    skills: "Skills",
    caseStudies: "Work",
    aiProjects: "Projects",
    education: "Education",
    languages: "Languages",
    latestVideo: "Latest Video",
    blog: "Blog",
    contact: "Contact",
    qualityHub: "Design Quality Hub",
    architectureLibrary: "Architecture Library",
  },
  hero: {
    name: "Dan Tran",
    professionalHeadline: "Banking System Engineer | Financial AI & FinTech Architecture",
    eyebrow: "FINANCE × TECHNOLOGY × AI",
    headline: "Building Financial Intelligence",
    description:
      "Bridging financial knowledge, system architecture, and responsible AI to solve real-world financial challenges.",
    techLine: "Java · Python · AWS · Cloud · AI · System Design · Technical Leadership",
    currentRoleLabel: "Current role",
    currentRoleValue: "Bridge System Engineer / Technical Coordinator",
    specializationLabel: "Long-term specialization",
    specializationValue: "Financial AI Solutions Architect",
    specializationNote: "A specialization in development — not yet an achieved professional title.",
    primaryCta: "Explore the Academy",
    secondaryCta: "View My Expertise",
    tertiaryCta: "See Case Studies",
  },
  about: {
    label: "01",
    heading: "About Me",
    paragraphs: [
      "I'm Dan Tran, a Vietnam-born software engineer based in Japan with more than nine years of professional experience in the IT industry.",
      "I started my career as a hands-on software engineer developing enterprise web applications using PHP, Java, JavaScript, SQL, and Linux.",
      "Over the years, my responsibilities have expanded from software development into requirements analysis, system design, cloud technologies, system modernization, technical coordination, offshore development, and engineering leadership.",
      "I have worked in Japanese professional environments throughout my career and have experience bridging Japanese stakeholders with Vietnam-based engineering teams.",
      "My professional experience spans financial services, banking-related systems, logistics, e-commerce, warehouse management, payroll, data processing, and enterprise applications.",
      "Today, I combine software engineering experience with cloud technologies and cross-cultural technical leadership.",
    ],
    growthLabel: "My next area of growth is the intersection of:",
    growthLine: "Software Engineering × Cloud × AI × Technical Leadership",
    homeTeaserHeading: "A software engineer building toward Financial AI",
    homeTeaserText:
      "9+ years across Japan's IT industry — from enterprise Java systems to cloud infrastructure to bridge engineering at a financial technology company. My full profile, education, and languages live on the About page.",
    readFullProfileLabel: "Read my full profile",
  },
  highlights: {
    label: "02",
    heading: "Professional Highlights",
    items: [
      { value: "10+ Years", label: "Living, studying, and working in Japan" },
      { value: "9+ Years", label: "Professional IT experience" },
      { value: "4 Languages", label: "Vietnamese · Japanese · English · Chinese" },
      { value: "10+ Projects", label: "Enterprise and software development projects" },
    ],
  },
  missionVision: {
    label: "Mission",
    heading: "Mission & Vision",
    missionLabel: "Mission",
    mission:
      "Transform complex financial challenges into intelligent, secure, and scalable AI solutions that create sustainable business value.",
    visionLabel: "Vision",
    vision:
      "Contribute to a future where financial intelligence is accessible, reliable, and beneficial to individuals and businesses.",
    valuesLabel: "Core Values",
    values: [
      "Trust & Integrity",
      "Business Value First",
      "Engineering Excellence",
      "Responsible AI",
      "Continuous Mastery",
    ],
  },
  competencies: {
    label: "Core Competencies",
    heading: "Five Core Competencies",
    subtitle:
      "What's professional experience, what's a personal project or active study, and what's a future development goal — distinguished honestly, not blended together.",
    statusLabels: {
      experience: "Professional Experience",
      project: "Personal Project",
      learning: "Active Learning",
      goal: "Future Goal",
    },
    homeCtaLabel: "View all competencies",
    items: [
      {
        code: "CORE 01",
        title: "Financial Domain Expertise",
        statusGroups: [
          { status: "experience", items: ["Banking", "FinTech", "Financial Data Analysis"] },
          { status: "goal", items: ["Financial Planning", "Financial Engineering"] },
        ],
      },
      {
        code: "CORE 02",
        title: "System & Solution Architecture",
        statusGroups: [
          {
            status: "experience",
            items: [
              "Requirements Engineering",
              "Screen Design",
              "API Architecture",
              "Database Architecture",
              "Cloud Architecture",
              "Enterprise Integration",
              "Design Quality Management",
              "Identity and Access Management",
              "Audit Logging",
            ],
          },
          { status: "goal", items: ["Event Design"] },
        ],
      },
      {
        code: "CORE 03",
        title: "Artificial Intelligence",
        statusGroups: [
          { status: "project", items: ["Generative AI"] },
          { status: "learning", items: ["Machine Learning", "Large Language Models"] },
          {
            status: "goal",
            items: ["RAG", "AI Agents", "Agentic Workflows", "AI Solution Architecture"],
          },
        ],
      },
      {
        code: "CORE 04",
        title: "Financial AI Governance",
        note: "General IAM and audit-logging experience exists from non-AI engineering work (see System & Solution Architecture) — applying these specifically to AI governance is a goal, not yet demonstrated experience.",
        statusGroups: [
          {
            status: "goal",
            items: [
              "AI Security",
              "AI Guardrails",
              "Human-in-the-loop",
              "Model Risk Management",
              "Enterprise AI Governance",
            ],
          },
        ],
      },
      {
        code: "CORE 05",
        title: "Business Consulting",
        statusGroups: [
          {
            status: "experience",
            items: [
              "Business Problem Analysis",
              "Business Process Modeling",
              "Requirements Analysis",
              "Solution Consulting",
              "Stakeholder Management",
            ],
          },
          { status: "goal", items: ["Cost-Benefit Analysis", "AI Transformation"] },
        ],
      },
    ],
  },
  ecosystem: {
    label: "The Ecosystem",
    heading: "The Financial Intelligence Ecosystem",
    intro:
      "A ten-year foundation (2027–2036), built one verified piece at a time. Some pillars are live today; others are an honest roadmap.",
    availableLabel: "Available",
    roadmapLabel: "Roadmap",
    roadmapSectionLabel: "Also on the long-term roadmap",
    pillars: [
      {
        title: "Professional Profile",
        description: "Verified experience, case studies, and core competencies.",
        status: "available",
        href: "/about",
      },
      {
        title: "Financial AI Academy",
        description:
          "A public curriculum spanning banking, system design, and Financial AI — in progress.",
        status: "available",
        href: "/academy",
      },
      {
        title: "Financial AI Knowledge Hub",
        description: "A searchable reference for Financial AI concepts and terminology.",
        status: "roadmap",
      },
      {
        title: "Financial AI Architecture Library",
        description: "Reusable reference architectures for Financial AI systems — 5 of 8 published.",
        status: "available",
        href: "/architecture-library",
      },
      {
        title: "AI Design Quality Engineering",
        description:
          "A 2027 strategic focus: requirements quality, design consistency, traceability, and defect/root-cause analysis — with a working rule-based platform prototype.",
        status: "available",
        href: "/design-quality-engineering",
      },
      {
        title: "Financial AI Solutions Lab",
        description: "Interactive financial planning simulator and independent Financial AI prototypes.",
        status: "available",
        href: "/lab",
      },
      {
        title: "Financial AI Research",
        description: "Longer-form research and analysis on Financial AI topics.",
        status: "roadmap",
      },
      {
        title: "Financial AI Products",
        description: "Planned products — see the roadmap below for current status.",
        status: "roadmap",
      },
      {
        title: "Financial AI Consulting",
        description: "Advisory services for organizations adopting Financial AI.",
        status: "roadmap",
      },
      {
        title: "Personal Business Operating System",
        description: "The operational backbone connecting all of the above.",
        status: "roadmap",
      },
    ],
  },
  experience: {
    label: "03",
    heading: "Professional Experience",
    jobs: [
      {
        company: "MIRAI PLUS Inc.",
        role: "Bridge System Engineer / Technical Coordinator",
        period: "June 2026 – Present",
        location: "Japan",
        summary:
          "Working as a Bridge System Engineer on a large-scale enterprise financial services project, connecting Japanese stakeholders with a Vietnam-based application engineering team. My role combines technical coordination, requirements analysis, documentation, cloud/infrastructure discussions, and cross-cultural communication.",
        responsibilities: [
          "Bridge communication between Japanese stakeholders and Vietnam-based engineering teams.",
          "Analyze business and technical requirements and communicate them to development teams.",
          "Coordinate application and infrastructure-related requirements.",
          "Participate in AWS architecture and deployment discussions.",
          "Coordinate technical specifications, APIs, batch processing, logging, and monitoring requirements.",
          "Review and maintain system design and technical documentation.",
          "Facilitate technical meetings in Japanese.",
          "Communicate decisions, requirements, and action items to offshore engineers.",
          "Manage technical Q&A, issues, dependencies, risks, and project progress.",
          "Coordinate between application, infrastructure, and other project teams.",
          "Support CI/CD and deployment-related discussions.",
          "Prepare status reports and communicate project progress to relevant stakeholders.",
        ],
        tech: "AWS · EC2 · Lambda · Step Functions · Systems Manager · CloudWatch · Docker · PostgreSQL · Redis · Linux · CI/CD",
        industry: "Financial Services · Enterprise Systems · Cloud Infrastructure",
        note: "Client names, internal system names, and confidential project information are intentionally omitted.",
      },
      {
        company: "Tinh Van Japan",
        role: "System Engineer",
        period: "November 2025 – March 2026",
        location: "Japan",
        summary: "Worked on the maintenance and enhancement of a Warehouse Management System.",
        responsibilities: [
          "Requirements analysis",
          "Basic design",
          "Detailed design",
          "Software development",
          "Testing",
          "Project progress and quality management",
          "Production support",
          "Root-cause analysis",
          "Legacy system integration",
          "Inventory functionality",
          "Shipping and receiving functionality",
          "Billing functionality",
          "System improvement",
        ],
        tech: "Java · Spring Boot · REST API · PostgreSQL · Vue.js · Git · Linux",
      },
      {
        company: "Kaopiz",
        role: "Bridge System Engineer",
        period: "June 2025 – September 2025",
        location: "Japan",
        summary: "Worked on a fraud-monitoring and data-analysis project.",
        responsibilities: [
          "Led daily monitoring operations.",
          "Extracted, validated, and analyzed transaction data.",
          "Developed and optimized BigQuery SQL queries.",
          "Supported detection-rule improvements.",
          "Prepared daily reports for stakeholders.",
          "Developed automation using Google Cloud technologies.",
          "Coordinated activities across project teams.",
          "Created operational documentation and handover materials.",
        ],
        tech: "Google Cloud Platform · BigQuery · Cloud Storage · Cloud Functions · Python · SQL · Linux",
        achievement:
          "Automated repetitive operational processes, reduced manual workload and human-error risks, and improved documentation and knowledge transfer.",
      },
      {
        company: "FPT Japan Holdings",
        role: "Bridge System Engineer / Onsite SE Leader / System Engineer",
        period: "November 2023 – March 2025",
        location: "Japan",
        summary:
          "Worked across enterprise software development, system modernization, and infrastructure operations projects.",
        subsections: [
          {
            title: "Enterprise Application Development",
            summary: "Developed and enhanced enterprise applications using Java.",
            responsibilities: [
              "Requirements analysis",
              "Application development",
              "Business logic implementation",
              "File validation",
              "Batch processing",
              "UI functionality",
              "Defect investigation",
              "Testing",
            ],
            tech: "Java · Oracle · SQL Server · Tomcat · Nginx · Windows Server",
          },
          {
            title: "Legacy System Modernization (VB.NET → C# .NET 8)",
            role: "Bridge SE / Onsite SE Leader",
            summary:
              "Supported the modernization of a logistics ordering system while coordinating Japanese stakeholders and offshore engineers.",
            responsibilities: [
              "Requirements clarification",
              "Technical coordination",
              "Offshore team communication",
              "Specification management",
              "Progress management",
              "Source-code review",
              "Deliverable review",
              "Quality management",
              "Issue escalation",
              "Meeting facilitation",
              "Action-item management",
              "Team-member coordination",
            ],
            tech: "C# · .NET 8 · VB.NET · PostgreSQL · Windows Server",
          },
          {
            title: "Infrastructure Operations Transition",
            summary:
              "Supported the transition of enterprise infrastructure operations to an offshore engineering team.",
            responsibilities: [
              "Offshore transition coordination",
              "Schedule management",
              "Job operations",
              "QA management",
              "Issue tracking",
              "Documentation",
              "Progress reporting",
              "Team coordination",
            ],
            tech: "Linux · JP1 · Zabbix",
          },
        ],
      },
      {
        company: "M-Mart",
        role: "Software Engineer",
        period: "February 2022 – October 2023",
        location: "Japan",
        summary: "Developed and maintained a Japanese B2B e-commerce platform.",
        responsibilities: [
          "Web application development",
          "Backend development",
          "Database management",
          "CSV processing",
          "System integration",
          "Product management",
          "Order processing",
          "Billing functionality",
          "Batch processing",
          "Business automation",
          "Server operations",
          "Production maintenance",
        ],
        tech: "PHP · CakePHP · JavaScript · MySQL · Apache · Linux · Shell Script · cron",
        achievement:
          "Developed and maintained 100+ business-related database and administration functions, while contributing to business-process automation and operational efficiency.",
      },
      {
        company: "Team Factory",
        role: "Software Engineer",
        period: "October 2019 – January 2022",
        location: "Japan",
        summary: "Worked on financial-sector web applications and cloud-based e-commerce systems.",
        subsections: [
          {
            title: "Cloud E-commerce Platform",
            summary: "Developed an AWS-based e-commerce platform.",
            responsibilities: [
              "Backend API development",
              "Database design",
              "AWS environment setup",
              "Docker-based development",
              "Deployment",
              "Application monitoring",
              "Administration functionality",
              "Product-management functionality",
              "Search functionality",
            ],
            tech: "Python · Django · Docker · AWS EC2 · RDS · DynamoDB · S3 · CloudWatch · MySQL · Nginx · Gunicorn",
          },
          {
            title: "Financial-Sector Web Platforms",
            summary:
              "Developed web applications and content-management functionality for major Japanese financial-sector projects.",
            responsibilities: [],
            tech: "PHP · CakePHP · JavaScript · jQuery · MySQL · Linux · Apache",
          },
        ],
      },
      {
        company: "BIP Systems",
        role: "Software Engineer",
        period: "November 2017 – September 2019",
        location: "Japan",
        summary: "Started my professional software-engineering career developing enterprise web applications.",
        subsections: [
          {
            title: "Payroll Management System",
            summary: "Developed a web-based payroll management platform.",
            responsibilities: [
              "Backend development",
              "REST API development",
              "Database design",
              "Authentication and authorization",
              "Batch processing",
              "CI/CD",
              "Testing",
              "Production operations",
              "Collaboration with Vietnamese engineers",
            ],
            tech: "Java · Spring Boot · Vue.js · Spring Security · JWT · MySQL · Docker · Linux · REST API",
          },
          {
            title: "Personal Portal System",
            summary:
              "Developed enterprise web application functionality including data processing, batch jobs, reminder emails, and user-facing functionality.",
            responsibilities: [],
            tech: "PHP · CakePHP · JavaScript · MySQL · Linux · Shell Script",
          },
        ],
      },
    ],
  },
  skills: {
    label: "04",
    heading: "Core Expertise",
    groups: [
      {
        title: "Software Engineering",
        items: ["Java", "Spring Boot", "Python", "Django", "Flask", "PHP", "CakePHP", "C#", ".NET", "JavaScript", "REST APIs"],
      },
      {
        title: "Cloud & Infrastructure",
        items: [
          "AWS", "Amazon EC2", "AWS Lambda", "Amazon RDS", "Amazon S3", "DynamoDB",
          "CloudWatch", "AWS Step Functions", "AWS Systems Manager", "Docker", "Linux", "Nginx", "CI/CD",
        ],
      },
      {
        title: "Data & Databases",
        items: ["PostgreSQL", "MySQL", "Oracle", "SQL Server", "DynamoDB", "BigQuery", "SQL"],
      },
      {
        title: "AI & Machine Learning",
        items: ["Python", "TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV", "Generative AI"],
      },
      {
        title: "Engineering & Leadership",
        items: [
          "Requirements Analysis", "System Design", "Technical Documentation", "Technical Coordination",
          "Stakeholder Management", "Offshore Development", "Cross-cultural Engineering", "Project Coordination",
          "Quality Management", "Deliverable Review", "Issue Management", "Risk Management", "Team Leadership",
        ],
      },
    ],
  },
  caseStudies: {
    label: "05",
    heading: "Featured Case Studies",
    homeIntro:
      "Four engagements from an enterprise financial services platform to AWS-based e-commerce — client and system names withheld per the confidentiality notes on each entry.",
    viewAllLabel: "View all case studies",
    items: [
      {
        number: "01",
        title: "Enterprise Financial Services Platform",
        role: "Bridge System Engineer / Technical Coordinator",
        description:
          "A large-scale enterprise financial services project involving application development, cloud infrastructure, batch processing, logging, monitoring, and coordination across multiple engineering teams.",
        contributions: [
          "Cross-team technical coordination", "Requirements analysis", "AWS infrastructure coordination",
          "Application/infrastructure integration", "Batch architecture discussions", "Technical documentation",
          "CI/CD discussions", "Logging and monitoring coordination", "Issue management", "Dependency management",
          "Stakeholder communication",
        ],
        tech: "AWS · EC2 · Lambda · Step Functions · Systems Manager · CloudWatch · Docker · PostgreSQL · Redis",
        note: "Client-identifying and internal system information is intentionally omitted for confidentiality.",
      },
      {
        number: "02",
        title: "Enterprise Legacy System Modernization (VB.NET → C# .NET 8)",
        role: "Bridge SE / Onsite SE Leader",
        description:
          "Supported the modernization of an enterprise logistics system while bridging Japanese stakeholders and offshore engineers.",
        keyAreas: [
          "System Migration", "Requirements Analysis", "Technical Coordination",
          "Quality Management", "Offshore Development", "Team Leadership",
        ],
        tech: "",
      },
      {
        number: "03",
        title: "AWS Cloud E-commerce Platform",
        role: "Software Engineer",
        description: "Developed an e-commerce application running on AWS using Django and Docker.",
        keyAreas: [
          "Backend APIs", "AWS infrastructure", "Database architecture", "Docker development",
          "Deployment", "Monitoring", "E-commerce functionality",
        ],
        tech: "Python · Django · Docker · EC2 · RDS · DynamoDB · S3 · CloudWatch · MySQL · Nginx · Gunicorn",
      },
      {
        number: "04",
        title: "Japanese B2B E-commerce Platform",
        role: "Software Engineer",
        description: "Developed and maintained business-critical functionality for a Japanese B2B e-commerce platform.",
        tech: "PHP · CakePHP · JavaScript · MySQL · Linux · Shell · cron",
        note: "Highlight: Worked across application, database, batch-processing, server, and business-operation layers.",
      },
    ],
  },
  aiProjects: {
    label: "06",
    heading: "Personal Projects",
    viewProjectLabel: "View project",
    items: [
      {
        title: "Mission365 — Japanese for IT Professionals",
        description:
          "A learning platform that helps IT professionals master workplace Japanese through 365 daily missions across 12 chapters — covering meetings, code reviews, bug reports, and technical documentation inside Japanese IT teams.",
        tech: "365 Daily Missions · IT Vocabulary · Progress Tracking",
        url: "https://mission365-virid.vercel.app/",
        image: "/projects/mission365.jpg",
      },
      {
        title: "Sushi Craftsmanship 365",
        description:
          "A structured 365-day curriculum teaching Japanese sushi craftsmanship from beginner to professional — covering fish selection, knife techniques, rice (shari) preparation, Edomae preservation methods, and omakase hospitality.",
        tech: "365 Daily Missions · Skill Tracking · Career Roadmap",
        url: "https://sushi-craftsmanship-365.vercel.app/",
        image: "/projects/sushi-craftsmanship-365.jpg",
      },
      {
        title: "Sushi Chef Career Portfolio",
        description:
          "A personal portfolio documenting a career transition from IT to Edomae sushi craftsmanship, including a four-phase roadmap (2026–2035+), a skill inventory, a seasonal seafood reference, and a Japanese knife-skills overview.",
        tech: "Career Roadmap · Edomae Techniques · Portfolio",
        url: "https://dantran-sushichef.vercel.app/",
        image: "/projects/sushichef-portfolio.jpg",
      },
      {
        title: "IELTS Writing 8.0",
        description:
          "An AI-powered IELTS Writing coach with daily missions, four specialized AI evaluators (Task Response, Coherence & Cohesion, Lexical Resource, Grammar), a personal error bank, and full timed exam simulations.",
        tech: "AI Evaluation · Error Bank · Exam Simulation",
        url: "https://ielts-writing-8.vercel.app/",
        image: "/projects/ielts-writing.jpg",
      },
      {
        title: "IELTS Speaking 8.0",
        description:
          "An AI-powered coaching platform for IELTS Speaking practice, offering daily speaking sessions with real-time AI feedback aimed at reaching Band 8 proficiency.",
        tech: "AI Feedback · Daily Practice · Speaking Coach",
        url: "https://ielts-speaking-8.vercel.app/",
        image: "/projects/ielts-speaking.jpg",
      },
    ],
  },
  ventures: {
    label: "Ventures",
    heading: "Previous Ventures & AI Experiments",
    intro:
      "Five independently-built products from outside my day job — language learning, a career-change portfolio, and two AI-powered IELTS coaching tools. They aren't Financial AI products, but two of them are concrete proof of the one-person, AI-native product pattern I plan to reuse in the Financial AI Products pillar.",
  },
  education: {
    label: "07",
    heading: "Education",
    items: [
      {
        school: "Hanoi University",
        degree: "Bachelor's Degree in Information Technology",
        location: "Vietnam",
        description:
          "Studied Information Technology with a focus on software development, computer science fundamentals, and English.",
        icon: "university",
      },
      {
        school: "Meros Language School",
        degree: "Japanese Language Program",
        location: "Tokyo, Japan",
        period: "2016 – 2017",
        icon: "language",
        description:
          "Completed approximately one year of intensive Japanese-language study in Japan before beginning my professional software-engineering career. The program helped build the Japanese communication and cultural foundation required to work professionally in the Japanese IT industry.",
        focus: [
          "Japanese communication", "Professional Japanese", "IT-related Japanese",
          "Cross-cultural communication", "Preparation for professional work in Japan",
        ],
      },
    ],
  },
  languages: {
    label: "08",
    heading: "Languages",
    items: [
      { name: "Vietnamese", flag: "🇻🇳", level: "Native" },
      {
        name: "Japanese",
        flag: "🇯🇵",
        level: "Advanced / Professional Working Proficiency",
        detail:
          "NAT-TEST Level 1 — N1-equivalent level. Extensive experience using Japanese in professional IT environments, including technical meetings, requirements discussions, documentation, stakeholder communication, and project coordination.",
      },
      { name: "English", flag: "🇬🇧", level: "Professional Working Proficiency" },
      { name: "Chinese", flag: "🇨🇳", level: "Basic Proficiency" },
    ],
  },
  certifications: {
    label: "",
    heading: "Certifications",
    items: [
      { title: "Japanese NAT-TEST Level 1", detail: "Advanced Japanese proficiency / N1-equivalent level" },
      { title: "IELTS", detail: "Overall Band 6.0" },
      { title: "Japanese Driver's License", detail: "Standard automobile driver's license" },
    ],
  },
  strengths: {
    label: "09",
    heading: "Professional Strengths",
    items: [
      { number: "01", title: "Software Engineering", description: "More than nine years of experience across backend, web, enterprise, and cloud-based application development." },
      { number: "02", title: "Technical Communication", description: "Able to understand business requirements and communicate them effectively to engineering teams." },
      { number: "03", title: "Cross-Cultural Engineering", description: "Extensive experience working between Japanese stakeholders and Vietnamese engineering teams." },
      { number: "04", title: "Cloud Technologies", description: "Hands-on and project-level experience with AWS, Docker, Linux, cloud deployment, monitoring, and infrastructure coordination." },
      { number: "05", title: "Technical Leadership", description: "Experience coordinating engineers, reviewing deliverables, managing technical issues, tracking progress, and facilitating communication." },
      { number: "06", title: "End-to-End Development", description: "Experience across: Requirements → Design → Development → Testing → Deployment → Operations." },
      { number: "07", title: "Continuous Learning", description: "Continuously developing skills in: Cloud Computing · Artificial Intelligence · Generative AI · Automation · Software Architecture." },
    ],
  },
  industries: {
    label: "",
    heading: "Industry Experience",
    items: [
      "Financial Services", "Enterprise Systems", "Banking-related Systems", "E-commerce",
      "Logistics", "Warehouse Management", "Payroll / HR Systems", "Data Processing", "Cloud Applications",
    ],
  },
  careerDirection: {
    label: "10",
    heading: "Career Direction",
    intro:
      "My goal is to continue growing from a software engineer and Bridge System Engineer into a senior technology professional capable of combining deep engineering knowledge with technical leadership. My primary areas of long-term development are:",
    areas: [
      { title: "Software Engineering", description: "Building reliable and maintainable enterprise applications." },
      { title: "Cloud Engineering", description: "Designing and delivering scalable cloud-based systems." },
      { title: "Artificial Intelligence", description: "Integrating AI and Generative AI into practical software solutions." },
      { title: "Technical Leadership", description: "Connecting technology, business requirements, stakeholders, and engineering teams." },
    ],
    tagline: "Software Engineering × Cloud × AI × Technical Leadership",
    positioningHeading: "Target Professional Positioning",
    positioningText: [
      "For international opportunities, my primary professional identity is Senior Software Engineer / Cloud Engineer, with additional strengths in Technical Leadership, Bridge Engineering, Japanese Business Communication, and AI.",
      "Rather than positioning Bridge System Engineering as my only specialization, it represents an additional capability built on top of my software-engineering background.",
    ],
  },
  professionalRoadmap: {
    label: "Looking Ahead",
    heading: "Professional Development Roadmap",
    intro:
      "A ten-year view of how I intend to grow from my current engineering background toward Financial AI Solutions Architecture — in deliberate, overlapping phases, not a single leap.",
    disclaimer:
      "Every phase below is a development goal I'm working toward, not a professional title I currently hold or have already achieved.",
    phases: [
      {
        years: "2026–2027",
        title: "Banking System Design & Financial Domain Expertise",
        description:
          "Deepening hands-on banking and financial-systems design work, building on my existing Bridge System Engineer experience in financial services.",
      },
      {
        years: "2028–2029",
        title: "Financial AI Solutions Engineering",
        description:
          "Moving from applied AI experimentation (my existing Generative AI projects) toward engineering AI-powered features into financial systems.",
      },
      {
        years: "2030–2032",
        title: "Financial AI Solutions Architecture",
        description:
          "Architecting Financial AI systems end-to-end — the specialization named in the Hero above, developed rather than claimed in advance.",
      },
      {
        years: "2033–2036",
        title: "Financial AI Architecture & Independent Professional Ecosystem",
        description:
          "Operating as an independent Financial AI architecture practice — the long-term ecosystem this site is the first phase of.",
      },
    ],
  },
  roadmap: {
    label: "Roadmap",
    heading: "Financial AI Research & Project Roadmap",
    intro:
      "Planned work, not shipped products. Every item below is Planned unless marked otherwise — no financial data, metrics, or customers exist yet.",
    statusLabels: {
      planned: "Planned",
      research: "Research",
      prototype: "Prototype",
      "in-development": "In Development",
      published: "Published",
    },
    items: [
      {
        title: "Financial Calculation Engine",
        description:
          "A reusable core for common financial calculations — the computational foundation other roadmap items would build on.",
        status: "planned",
      },
      {
        title: "AI Financial Life Planner",
        description: "An assistant for exploring personal financial planning scenarios.",
        status: "planned",
      },
      {
        title: "Banking Knowledge RAG",
        description: "A retrieval-augmented system over banking and FinTech reference material.",
        status: "planned",
      },
      {
        title: "Financial AI Agent",
        description: "An agentic workflow prototype for a narrow Financial AI task.",
        status: "planned",
      },
      {
        title: "AI Design Quality Platform",
        description:
          "A rule-based prototype with 4 working modules — Requirements Quality, Design Consistency, Traceability, and Defect/Root Cause Analysis. No LLM integrated yet; see the Lab and the Architecture Library.",
        status: "prototype",
      },
      {
        title: "Financial AI Governance Platform",
        description:
          "Tooling for AI guardrails, audit logging, and model risk management in a Financial AI context.",
        status: "planned",
      },
    ],
  },
  academy: {
    label: "Academy",
    heading: "Dan Tran — Financial AI Academy",
    slogan: "Learn Finance. Master AI. Architect the Future.",
    intro:
      "A public curriculum spanning banking fundamentals, system design, and Financial AI — built in the open, one verified lesson at a time.",
    introDetail:
      "12 learning tracks, grouped below into Finance Foundations, System Architecture, Artificial Intelligence, and Governance & Consulting. Most are still curriculum previews rather than finished courses — that's shown honestly on each track, never dressed up as more complete than it is.",
    searchPlaceholder: "Search courses...",
    allCategoriesLabel: "All tracks",
    categoryLabels: {
      "Finance Foundations": "Finance Foundations",
      "System Architecture": "System Architecture",
      "Artificial Intelligence": "Artificial Intelligence",
      "Governance & Consulting": "Governance & Consulting",
      "Quality Engineering": "Quality Engineering",
      "Sports & Life Skills": "Sports & Life Skills",
    },
    prioritizedLabel: "Starting first",
    featuredLabel: "Featured",
    featuredHeading: "Featured Learning Tracks",
    featuredIntro: "The three tracks being built out first — start here.",
    availableLabel: "Available",
    comingSoonLabel: "Coming soon",
    lessonsPublishedLabel: "{n} lessons published",
    noLessonsYet: "Coming soon",
    comingSoonBody:
      "No lessons are published for this track yet. Here's what it's planned to cover:",
    curriculumPreviewLabel: "Planned curriculum",
    comingNextLabel: "Coming next in this track",
    learningObjectivesLabel: "What you'll learn",
    viewCourseLabel: "View track",
    backToAcademyLabel: "← Back to Academy",
    prevLessonLabel: "Previous lesson",
    nextLessonLabel: "Next lesson",
    prerequisitesLabel: "Helpful background",
    relatedCompetenciesLabel: "Related competencies",
    relatedLessonsLabel: "Related lessons",
    courseNotFoundTitle: "Track not found",
    courseNotFoundBody: "This learning track doesn't exist yet.",
    lessonNotFoundTitle: "Lesson not available",
    lessonNotFoundBody: "This lesson hasn't been published yet, or doesn't exist.",
    fallbackLanguageNotice:
      "This content is only available in English so far. Vietnamese, Japanese, and Chinese translations will be added over time.",
    watchOnYouTubeLabel: "Watch on YouTube",
    videoPrivacyNote:
      "This video loads only when you choose to play it, using YouTube's privacy-enhanced embed.",
  },
  masterclasses: {
    label: "Masterclasses",
    heading: "Financial AI Masterclass Library",
    subtitle: "Master Finance, AI, and Solution Architecture — one concept at a time.",
    intro:
      "Short, focused educational videos designed to help professionals understand complex financial and technology concepts, then explore them in depth through the Financial AI Academy.",
    searchPlaceholder: "Search masterclasses by title or topic",
    allSeriesLabel: "All series",
    allTracksLabel: "All tracks",
    watchOnYouTubeLabel: "Watch on YouTube",
    readLessonLabel: "Read the Academy lesson",
    emptyStateTitle: "Masterclasses are being organized",
    emptyStateBody:
      "Video lessons are being organized into structured Masterclass series. Explore the learning roadmap, continue with the Academy, or visit the YouTube channel.",
    exploreAcademyLabel: "Explore the Academy",
    visitChannelLabel: "Visit the YouTube channel",
    noResultsLabel: "No masterclasses match your search.",
    ctaLabel: "Watch Masterclasses",
    featuredLabel: "Featured Masterclass",
    seriesSectionLabel: "Masterclass Series",
    latestSectionLabel: "Latest Masterclasses",
    browseSectionLabel: "Browse All Masterclasses",
    roadmapSectionLabel: "Learning Roadmap",
    roadmapAvailableLabel: "Available now",
    roadmapLessonAvailableLabel: "Lesson available",
    roadmapPlannedLabel: "Planned",
    watchVideoLabel: "Watch the video",
    continueLearningLabel: "Continue Learning",
    continueLearningBody: "Go deeper with the structured Financial AI Academy — the full lessons behind these short-form masterclasses.",
    youtubeSectionLabel: "YouTube Channel",
    youtubeSectionBody: "Subscribe for new masterclasses as they're recorded and verified.",
    publishedCountLabel: "{n} published",
    viewRoadmapLabel: "View learning roadmap",
  },
  latestVideo: {
    label: "11",
    heading: "Latest Video & Insights",
    subtitle: "The most recent upload from my YouTube channel, and the latest article.",
    watchLabel: "Watch on YouTube",
    viewChannelLabel: "View all videos",
    videoUnavailableTitle: "Latest video unavailable right now",
    videoUnavailableText:
      "The YouTube feed couldn't be reached at the moment — visit the channel directly to see the latest uploads.",
    insightsCardLabel: "From the blog",
    readArticleLabel: "Read the article",
  },
  blog: {
    label: "01",
    heading: "Financial AI & FinTech Insights",
    subtitle:
      "Exploring the intersection of finance, technology, and artificial intelligence — with a focus on Japan's financial technology ecosystem.",
    readMoreLabel: "Read more",
    backLabel: "← Back to Blog",
    allCategoriesLabel: "All",
    searchPlaceholder: "Search articles…",
    noResultsLabel: "No articles match your search.",
    readingMinutesLabel: "{n} min read",
    featuredLabel: "Featured",
    relatedArticlesLabel: "Related articles",
    relatedAcademyLabel: "Related Academy content",
    updatedLabel: "Updated {date}",
    viewInEnglishLabel: "English",
    viewInVietnameseLabel: "Tiếng Việt",
    notYetTranslatedLabel: "Not yet translated",
    notYetTranslatedBody: "A Vietnamese translation of this article isn't available yet. You can read the English version instead.",
    categories: {
      "japan-fintech-ecosystem": "Japan FinTech Ecosystem",
      "company-deep-dive": "Company Deep Dive",
      "financial-ai-research": "Financial AI Research",
      "banking-technology": "Banking Technology",
      "solution-architecture": "Solution Architecture",
      "market-trends": "Market Trends",
    },
  },
  architectureLibrary: {
    breadcrumbLabel: "Architecture Library",
    eyebrowLabel: "Architecture Library",
    heading: "Architecture Library",
    intro:
      "Reference architecture documents — reusable reference shapes, not implementation guides and not a claim that any of these have been built and deployed at a real institution. Every entry below is labeled honestly: \u201cAvailable\u201d means the full document exists and is linked; \u201cPlanned\u201d means only this catalog entry exists today.",
    fictionalNote:
      "All institutions and systems referenced in these documents — including \u201cMeridian Bank\u201d — are fictional, used for illustration only.",
    categoryLabels: {
      "AI Design Quality Engineering": "AI Design Quality Engineering",
      "Financial AI Architecture": "Financial AI Architecture",
      Governance: "Governance",
    },
    availableLabel: "Available",
    plannedLabel: "Planned",
    provenanceLabel: "Provenance",
    backToLibraryLabel: "Back to Architecture Library",
    qualityHubLinkLabel: "AI Design Quality Engineering Hub",
    platformLinkLabel: "AI Design Quality Platform (MVP)",
    fallbackLanguageNotice:
      "This document's Vietnamese translation is not available yet — showing the English original.",
  },
  designQualityHub: {
    breadcrumbLabel: "AI Design Quality Engineering",
    eyebrowLabel: "AI Design Quality Engineering",
    heading: "AI Design Quality Engineering",
    intro:
      "Requirements quality, design consistency, traceability, and defect/root-cause analysis — applied with rule-based tooling today, and an honest, separately-gated path toward AI-assisted review tomorrow.",
    note: "This is a 2027 strategic focus area, not a finished product line. The Academy track, the rule-based platform prototype, and the architecture documents linked below are real and working; nothing here is a placeholder page describing a capability that doesn\u2019t exist yet.",
    academyTrackCard: {
      status: "Available",
      title: "Academy Track",
      body: "3 complete lessons across a 5-level curriculum — Foundation level published, the rest planned honestly.",
    },
    platformCard: {
      status: "Rule-Based Prototype",
      title: "AI Design Quality Platform",
      body: "4 working modules: Requirements Quality, Design Consistency, Traceability, and Defect/RCA — all rule-based, zero LLM calls today.",
    },
    libraryCard: {
      status: "Available",
      title: "Architecture Library",
      body: "ARCH-001 and ARCH-003 cover this platform\u2019s own reference architecture in full, alongside 3 more published Financial AI architecture documents.",
    },
    knowledgeAreasHeading: "The 8 Knowledge Areas",
    availableLabel: "Available",
    inDevelopmentLabel: "In Development",
    aiNoteLabel: "A note on AI in this Hub",
    aiNoteBody:
      "Every tool linked from this page today is rule-based: deterministic logic a human can verify by reading the rule, not a large language model. Where this Hub mentions AI-assisted review as a future direction, that is explicitly a future, separately-gated extension — not a claim that it exists yet. See each architecture document\u2019s final section (\u201cStatus, Open Questions, and Future Improvements\u201d) for exactly where that line is drawn today.",
  },
  labDesignQualityPlatform: {
    eyebrowLabel: "Lab",
    statusLabel: "Rule-Based Prototype",
    pageTitle: "AI Design Quality Platform",
    intro1:
      "Four working modules \u2014 Requirements Quality, Design Consistency, Requirements Traceability, and Defect & Root Cause Analysis \u2014 all rule-based, deterministic logic. Every finding below names the exact rule that produced it.",
    intro2Before:
      "No LLM is integrated in this round. Nothing is sent to a server or stored \u2014 every calculation below runs directly in your browser against the sample (synthetic, fictional \u201cMeridian Bank\u201d) text, which you can edit freely. See",
    intro2LinkLabel: "ARCH-001",
    intro2After: "for the full reference architecture behind this prototype.",
    requirementsQuality: {
      title: "Requirements Quality Checker",
      description:
        "Flags an unmeasurable qualifier (\u201cfast,\u201d \u201creasonable,\u201d \u201cappropriate\u201d) with no nearby threshold, a requirement with no modal verb (not a testable obligation), and a duplicate requirement id. One requirement per line; prefix with \u201cREQ-014: \u201d to keep a stable id, otherwise one is assigned automatically.",
      textareaAriaLabel: "Requirements text",
      emptyLabel:
        "No findings \u2014 every requirement has a measurable threshold (or no vague qualifier), a modal verb, and a unique id.",
    },
    designConsistency: {
      title: "Design Consistency Checker",
      description:
        "Parses a \u201c## Components\u201d bullet list as the declared component set, then flags a declared component never mentioned again (orphan declaration) and an inline-code `Token` span used elsewhere that is not in the declared list (undeclared reference).",
      textareaAriaLabel: "Design document text",
      emptyLabel: "No findings \u2014 every declared component is referenced, and no undeclared component is referenced.",
    },
    traceability: {
      title: "Requirements Traceability Matrix",
      description:
        "Checks structural completeness only (per Academy Lesson 2): an orphan requirement (no design element), missing test coverage, a duplicate requirement id, and an orphan design element (exists but no requirement traces to it). Row format: \u201cREQ-ID | design,elements | test,cases\u201d \u2014 either column may be left blank.",
      matrixRowsLabel: "Traceability matrix rows",
      matrixAriaLabel: "Requirements traceability matrix rows",
      knownElementsLabel: "Known design elements (one per line)",
      knownElementsAriaLabel: "Known design elements",
      emptyLabel:
        "No findings \u2014 every requirement has design and test coverage, and every known design element is traced to a requirement.",
    },
    defectRca: {
      title: "Defect & Root Cause Analysis Dashboard",
      description:
        "Classifies each defect description by lifecycle origin (requirements / design / implementation / environment) via keyword matching \u2014 an illustrative heuristic, not state-of-the-art NLP (see ARCH-001 \u00a77) \u2014 and ranks root-cause categories by a Pareto chart. One defect description per line.",
      defectsAriaLabel: "Defect descriptions",
      paretoHeading: "Pareto ranking by root-cause category",
      noDefectsLabel: "No defects entered yet.",
    },
    severityLabels: { blocker: "Blocker", major: "Major", minor: "Minor", info: "Info" },
    footer: {
      hubLabel: "AI Design Quality Engineering Hub",
      academyTrackLabel: "Academy Track",
      allLabProjectsLabel: "All Lab projects",
    },
    catalogCard: {
      statusLabel: "Rule-Based Prototype",
      title: "AI Design Quality Platform",
      subtitle:
        "Requirements quality, design consistency, traceability, and defect/root-cause analysis \u2014 four working modules.",
      intro:
        "Deterministic, rule-based checks you can read and verify \u2014 no LLM integrated in this round, and nothing you type is sent to a server or stored.",
      openPlatformLabel: "Open platform \u2192",
      modulesHeading: "4 modules, 0 LLM calls",
      modules: [
        "Requirements Quality Checker",
        "Design Consistency Checker",
        "Requirements Traceability Matrix",
        "Defect & Root Cause Analysis Dashboard",
      ],
      findingNote: "Every finding names the exact rule that produced it.",
      hubNoteBefore: "Part of the 2027 AI Design Quality Engineering strategic focus \u2014 see the",
      hubLinkLabel: "Hub",
      hubNoteAfter: "",
    },
  },
  contact: {
    label: "12",
    heading: "Contact",
    intro: "Open to new opportunities, collaborations, and conversations. Feel free to reach out.",
    name: "Dan Tran",
    basedIn: "Based in",
    basedInValue: "Japan",
    email: "doanhtran0801@gmail.com",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    facebook: "Facebook",
    form: {
      name: "Name",
      email: "Email",
      company: "Company",
      message: "Message",
      submit: "Send message",
      sendViaEmailApp: "Send via email app",
      sending: "Sending...",
      success: "Thanks! Your message has been sent — I'll get back to you soon.",
      error: "Something went wrong. Please try again or email me directly.",
      mailtoHint:
        "Online submission isn't connected yet — this opens your email app with the message pre-filled instead.",
    },
    directEmailNote: "Prefer email? Reach me directly at",
    homeTeaserHeading: "Let's talk Financial AI",
    homeTeaserText:
      "Open to conversations about Financial AI, system architecture, and technical leadership opportunities.",
    homeCtaLabel: "Get in touch",
  },
  footer: {
    copyright: "© 2026 Dan Tran (Trần Văn Doanh). All rights reserved.",
  },
};

export default en;
