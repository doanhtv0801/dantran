import { Content } from "@/types/content";

const en: Content = {
  meta: {
    title: "Dan Tran — Senior Software Engineer | Cloud & AI | Bridge System Engineer",
    description:
      "Japan-based software engineer with 9+ years of IT experience in enterprise software development, cloud technologies, and cross-cultural technical leadership.",
  },
  nav: {
    about: "About",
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
  },
  hero: {
    name: "Dan Tran",
    title:
      "Senior Software Engineer | Cloud & AI | Bridge System Engineer | Technical Lead",
    tagline:
      "Building reliable software, connecting engineering teams, and bridging technology across cultures.",
    description:
      "Japan-based software engineer with 9+ years of IT experience, specializing in enterprise software development, backend engineering, cloud technologies, technical coordination, and cross-cultural software delivery.",
    techLine: "Java · Python · AWS · Cloud · AI · System Design · Technical Leadership",
    cta: "Let's connect",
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
  latestVideo: {
    label: "11",
    heading: "Latest Video",
    subtitle: "The most recent upload from my YouTube channel.",
    watchLabel: "Watch on YouTube",
    viewChannelLabel: "View all videos",
  },
  blog: {
    label: "01",
    heading: "Blog",
    subtitle: "Thoughts on mindfulness, soft skills, and learning languages for an IT career.",
    readMoreLabel: "Read more",
    backLabel: "← Back to Blog",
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
    form: {
      name: "Name",
      email: "Email",
      company: "Company",
      message: "Message",
      submit: "Send message",
      sending: "Sending...",
      success: "Thanks! Your message has been sent — I'll get back to you soon.",
      error: "Something went wrong. Please try again or email me directly.",
    },
    directEmailNote: "Prefer email? Reach me directly at",
  },
  footer: {
    copyright: "© 2026 Dan Tran (Trần Văn Doanh). All rights reserved.",
  },
};

export default en;
