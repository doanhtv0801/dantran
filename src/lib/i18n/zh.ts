import { Content } from "@/types/content";

const zh: Content = {
  meta: {
    title: "Dan Tran — 高级软件工程师 | 云计算与人工智能 | 桥梁系统工程师",
    description:
      "常驻日本的软件工程师,拥有9年以上IT行业经验,专注于企业级软件开发、云计算技术以及跨文化技术领导力。",
  },
  nav: {
    about: "关于我",
    highlights: "职业亮点",
    experience: "工作经历",
    skills: "专长",
    caseStudies: "案例",
    aiProjects: "项目",
    education: "教育背景",
    languages: "语言",
    latestVideo: "最新视频",
    blog: "博客",
    contact: "联系方式",
  },
  hero: {
    name: "Dan Tran",
    title: "高级软件工程师 | 云计算与人工智能 | 桥梁系统工程师 | 技术负责人",
    tagline: "构建可靠的软件,连接工程团队,跨越文化搭建技术的桥梁。",
    description:
      "常驻日本的软件工程师,拥有9年以上IT行业经验,专注于企业级软件开发、后端工程、云计算技术、技术协调以及跨文化软件交付。",
    techLine: "Java · Python · AWS · Cloud · AI · System Design · Technical Leadership",
    cta: "联系我",
  },
  about: {
    label: "01",
    heading: "关于我",
    paragraphs: [
      "我是Dan Tran,一名出生于越南、现居日本的软件工程师,在IT行业拥有九年以上的专业经验。",
      "我的职业生涯始于一线软件工程师,使用PHP、Java、JavaScript、SQL和Linux开发企业级Web应用程序。",
      "多年来,我的职责范围已从软件开发扩展到需求分析、系统设计、云计算技术、系统现代化改造、技术协调、离岸开发以及工程管理。",
      "我始终在日本的职场环境中工作,拥有连接日方相关人员与越南工程团队的桥梁经验。",
      "我的专业经验涵盖金融服务、银行相关系统、物流、电子商务、仓库管理、薪资处理、数据处理以及企业级应用等多个领域。",
      "如今,我将软件工程经验与云计算技术及跨文化技术领导力相结合。",
    ],
    growthLabel: "我下一步的成长方向在于以下领域的交汇点:",
    growthLine: "Software Engineering × Cloud × AI × Technical Leadership",
  },
  highlights: {
    label: "02",
    heading: "职业亮点",
    items: [
      { value: "10年以上", label: "在日本生活、学习和工作" },
      { value: "9年以上", label: "专业IT行业经验" },
      { value: "4种语言", label: "越南语 · 日语 · 英语 · 中文" },
      { value: "10+个项目", label: "企业级与软件开发项目" },
    ],
  },
  experience: {
    label: "03",
    heading: "工作经历",
    jobs: [
      {
        company: "MIRAI PLUS Inc.",
        role: "桥梁系统工程师 / 技术协调员",
        period: "2026年6月 – 至今",
        location: "日本",
        summary:
          "在一个大型企业金融服务项目中担任桥梁系统工程师(Bridge SE),连接日方相关人员与越南的应用工程团队。工作内容包括技术协调、需求分析、文档撰写、云计算/基础设施相关讨论以及跨文化沟通。",
        responsibilities: [
          "在日方相关人员与越南工程团队之间搭建沟通桥梁。",
          "分析业务与技术需求,并传达给开发团队。",
          "协调应用程序与基础设施相关需求。",
          "参与AWS架构与部署相关讨论。",
          "协调技术规格、API、批处理、日志记录及监控需求。",
          "审查并维护系统设计与技术文档。",
          "以日语主持技术会议。",
          "向离岸工程师传达决策、需求及行动事项。",
          "管理技术问答、问题、依赖关系、风险及项目进度。",
          "协调应用、基础设施及其他项目团队之间的工作。",
          "支持CI/CD及部署相关讨论。",
          "编制状态报告,向相关人员汇报项目进度。",
        ],
        tech: "AWS · EC2 · Lambda · Step Functions · Systems Manager · CloudWatch · Docker · PostgreSQL · Redis · Linux · CI/CD",
        industry: "金融服务 · 企业系统 · 云基础设施",
        note: "客户名称、内部系统名称及机密项目信息已被有意省略。",
      },
      {
        company: "Tinh Van Japan",
        role: "系统工程师",
        period: "2025年11月 – 2026年3月",
        location: "日本",
        summary: "负责仓库管理系统(WMS)的维护与功能增强。",
        responsibilities: [
          "需求分析", "基本设计", "详细设计", "软件开发", "测试", "项目进度与质量管理",
          "生产支持", "根本原因分析", "遗留系统集成", "库存管理功能", "出入库功能", "计费功能", "系统改进",
        ],
        tech: "Java · Spring Boot · REST API · PostgreSQL · Vue.js · Git · Linux",
      },
      {
        company: "Kaopiz",
        role: "桥梁系统工程师",
        period: "2025年6月 – 2025年9月",
        location: "日本",
        summary: "参与欺诈监控与数据分析项目。",
        responsibilities: [
          "负责日常监控工作。",
          "提取、验证并分析交易数据。",
          "开发并优化BigQuery SQL查询。",
          "支持欺诈检测规则的改进。",
          "编制面向相关人员的每日报告。",
          "使用Google Cloud技术开发自动化方案。",
          "协调各项目团队间的工作。",
          "编写运维文档及交接资料。",
        ],
        tech: "Google Cloud Platform · BigQuery · Cloud Storage · Cloud Functions · Python · SQL · Linux",
        achievement: "实现了重复性运维流程的自动化,降低了人工工作量与人为差错风险,并改善了文档记录与知识转移。",
      },
      {
        company: "FPT Japan Holdings",
        role: "桥梁系统工程师 / 现场SE负责人 / 系统工程师",
        period: "2023年11月 – 2025年3月",
        location: "日本",
        summary: "参与企业软件开发、系统现代化改造及基础设施运维项目。",
        subsections: [
          {
            title: "企业应用程序开发",
            summary: "使用Java开发和增强企业级应用程序。",
            responsibilities: ["需求分析", "应用程序开发", "业务逻辑实现", "文件校验", "批处理", "UI功能开发", "缺陷调查", "测试"],
            tech: "Java · Oracle · SQL Server · Tomcat · Nginx · Windows Server",
          },
          {
            title: "遗留系统现代化改造(VB.NET → C# .NET 8)",
            role: "Bridge SE / 现场SE负责人",
            summary: "支持物流订单系统的现代化改造,同时协调日方相关人员与离岸工程师。",
            responsibilities: [
              "需求澄清", "技术协调", "与离岸团队沟通", "规格管理", "进度管理", "源代码审查",
              "交付物审查", "质量管理", "问题升级处理", "会议主持", "行动事项管理", "团队成员协调",
            ],
            tech: "C# · .NET 8 · VB.NET · PostgreSQL · Windows Server",
          },
          {
            title: "基础设施运维转移",
            summary: "支持将企业基础设施运维工作转移至离岸工程团队。",
            responsibilities: ["离岸转移协调", "排程管理", "作业运维", "QA管理", "问题跟踪", "文档编写", "进度汇报", "团队协调"],
            tech: "Linux · JP1 · Zabbix",
          },
        ],
      },
      {
        company: "M-Mart",
        role: "软件工程师",
        period: "2022年2月 – 2023年10月",
        location: "日本",
        summary: "负责日本B2B电子商务平台的开发与维护。",
        responsibilities: [
          "Web应用程序开发", "后端开发", "数据库管理", "CSV处理", "系统集成", "商品管理",
          "订单处理", "计费功能", "批处理", "业务自动化", "服务器运维", "生产环境维护",
        ],
        tech: "PHP · CakePHP · JavaScript · MySQL · Apache · Linux · Shell Script · cron",
        achievement: "开发并维护了100多个业务相关的数据库与管理功能,同时为业务流程自动化和运营效率提升做出贡献。",
      },
      {
        company: "Team Factory",
        role: "软件工程师",
        period: "2019年10月 – 2022年1月",
        location: "日本",
        summary: "参与金融行业Web应用程序及基于云的电子商务系统开发。",
        subsections: [
          {
            title: "云端电子商务平台",
            summary: "开发基于AWS的电子商务平台。",
            responsibilities: [
              "后端API开发", "数据库设计", "AWS环境搭建", "基于Docker的开发",
              "部署", "应用程序监控", "管理功能", "商品管理功能", "搜索功能",
            ],
            tech: "Python · Django · Docker · AWS EC2 · RDS · DynamoDB · S3 · CloudWatch · MySQL · Nginx · Gunicorn",
          },
          {
            title: "金融行业Web平台",
            summary: "为日本主要金融行业项目开发Web应用程序及内容管理功能。",
            responsibilities: [],
            tech: "PHP · CakePHP · JavaScript · jQuery · MySQL · Linux · Apache",
          },
        ],
      },
      {
        company: "BIP Systems",
        role: "软件工程师",
        period: "2017年11月 – 2019年9月",
        location: "日本",
        summary: "从企业级Web应用程序开发开始了专业软件工程师的职业生涯。",
        subsections: [
          {
            title: "薪资管理系统",
            summary: "开发基于Web的薪资管理平台。",
            responsibilities: [
              "后端开发", "REST API开发", "数据库设计", "身份验证与授权", "批处理",
              "CI/CD", "测试", "生产运维", "与越南工程师协作",
            ],
            tech: "Java · Spring Boot · Vue.js · Spring Security · JWT · MySQL · Docker · Linux · REST API",
          },
          {
            title: "个人门户系统",
            summary: "开发企业级Web应用功能,包括数据处理、批处理任务、提醒邮件以及面向用户的功能。",
            responsibilities: [],
            tech: "PHP · CakePHP · JavaScript · MySQL · Linux · Shell Script",
          },
        ],
      },
    ],
  },
  skills: {
    label: "04",
    heading: "核心专长",
    groups: [
      {
        title: "软件工程",
        items: ["Java", "Spring Boot", "Python", "Django", "Flask", "PHP", "CakePHP", "C#", ".NET", "JavaScript", "REST API"],
      },
      {
        title: "云计算与基础设施",
        items: ["AWS", "Amazon EC2", "AWS Lambda", "Amazon RDS", "Amazon S3", "DynamoDB", "CloudWatch", "AWS Step Functions", "AWS Systems Manager", "Docker", "Linux", "Nginx", "CI/CD"],
      },
      {
        title: "数据与数据库",
        items: ["PostgreSQL", "MySQL", "Oracle", "SQL Server", "DynamoDB", "BigQuery", "SQL"],
      },
      {
        title: "人工智能与机器学习",
        items: ["Python", "TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV", "Generative AI"],
      },
      {
        title: "工程与领导力",
        items: [
          "需求分析", "系统设计", "技术文档编写", "技术协调", "相关方管理", "离岸开发",
          "跨文化工程协作", "项目协调", "质量管理", "交付物审查", "问题管理", "风险管理", "团队领导力",
        ],
      },
    ],
  },
  caseStudies: {
    label: "05",
    heading: "重点案例研究",
    items: [
      {
        number: "01",
        title: "企业金融服务平台",
        role: "桥梁系统工程师 / 技术协调员",
        description: "一个大型企业金融服务项目,涉及应用程序开发、云基础设施、批处理、日志记录、监控以及多个工程团队之间的协调。",
        contributions: [
          "跨团队技术协调", "需求分析", "AWS基础设施协调", "应用/基础设施集成", "批处理架构讨论",
          "技术文档编写", "CI/CD讨论", "日志与监控协调", "问题管理", "依赖关系管理", "相关方沟通",
        ],
        tech: "AWS · EC2 · Lambda · Step Functions · Systems Manager · CloudWatch · Docker · PostgreSQL · Redis",
        note: "出于保密考虑,已有意省略客户识别信息及内部系统信息。",
      },
      {
        number: "02",
        title: "企业遗留系统现代化改造(VB.NET → C# .NET 8)",
        role: "Bridge SE / 现场SE负责人",
        description: "支持企业物流系统的现代化改造,同时在日方相关人员与离岸工程师之间搭建桥梁。",
        keyAreas: ["系统迁移", "需求分析", "技术协调", "质量管理", "离岸开发", "团队领导力"],
        tech: "",
      },
      {
        number: "03",
        title: "AWS云端电子商务平台",
        role: "软件工程师",
        description: "使用Django和Docker开发运行在AWS上的电子商务应用程序。",
        keyAreas: ["后端API", "AWS基础设施", "数据库架构", "Docker开发", "部署", "监控", "电子商务功能"],
        tech: "Python · Django · Docker · EC2 · RDS · DynamoDB · S3 · CloudWatch · MySQL · Nginx · Gunicorn",
      },
      {
        number: "04",
        title: "日本B2B电子商务平台",
        role: "软件工程师",
        description: "为日本B2B电子商务平台开发并维护关键业务功能。",
        tech: "PHP · CakePHP · JavaScript · MySQL · Linux · Shell · cron",
        note: "亮点:横跨应用程序、数据库、批处理、服务器及业务运营等多个层面开展工作。",
      },
    ],
  },
  aiProjects: {
    label: "06",
    heading: "个人项目",
    viewProjectLabel: "查看项目",
    items: [
      {
        title: "Mission365 — IT从业者日语学习",
        description:
          "一个帮助IT从业者掌握职场日语的学习平台,通过12个章节、365个每日任务,涵盖日本IT团队中的会议、代码评审、缺陷报告和技术文档等场景。",
        tech: "365个每日任务 · IT词汇 · 进度跟踪",
        url: "https://mission365-virid.vercel.app/",
        image: "/projects/mission365.jpg",
      },
      {
        title: "Sushi Craftsmanship 365",
        description:
          "一套结构化的365天课程,教授日本寿司工艺,从入门到专业水准,涵盖鱼类挑选、刀具技巧、醋饭(shari)制作、江户前保存技法以及omakase待客之道。",
        tech: "365个每日任务 · 技能跟踪 · 职业发展路径",
        url: "https://sushi-craftsmanship-365.vercel.app/",
        image: "/projects/sushi-craftsmanship-365.jpg",
      },
      {
        title: "寿司师傅职业发展作品集",
        description:
          "记录从IT行业转型为江户前寿司师傅的个人作品集,包含四阶段发展路线图(2026-2035年及以后)、技能清单、季节性海鲜参考指南以及日本刀具技巧概览。",
        tech: "职业发展路径 · 江户前技法 · 作品集",
        url: "https://dantran-sushichef.vercel.app/",
        image: "/projects/sushichef-portfolio.jpg",
      },
      {
        title: "IELTS Writing 8.0",
        description:
          "一个AI驱动的雅思写作辅导平台,提供每日任务、四项专项AI评估(Task Response、Coherence & Cohesion、Lexical Resource、Grammar)、个人错题库以及完整的限时模拟考试。",
        tech: "AI评估 · 错题库 · 模拟考试",
        url: "https://ielts-writing-8.vercel.app/",
        image: "/projects/ielts-writing.jpg",
      },
      {
        title: "IELTS Speaking 8.0",
        description:
          "一个AI驱动的雅思口语辅导平台,提供每日口语练习和实时AI反馈,助力学员达到Band 8水平。",
        tech: "AI反馈 · 每日练习 · 口语教练",
        url: "https://ielts-speaking-8.vercel.app/",
        image: "/projects/ielts-speaking.jpg",
      },
    ],
  },
  education: {
    label: "07",
    heading: "教育背景",
    items: [
      {
        school: "河内大学",
        degree: "信息技术学士学位",
        location: "越南",
        description: "主修信息技术,专注于软件开发、计算机科学基础及英语。",
        icon: "university",
      },
      {
        school: "Meros日语学校",
        degree: "日语课程",
        location: "日本东京",
        period: "2016年 – 2017年",
        icon: "language",
        description:
          "在开始软件工程师职业生涯之前,在日本完成了约一年的强化日语学习。该课程帮助我打下了在日本IT行业从事专业工作所需的日语沟通能力与跨文化基础。",
        focus: ["日语沟通", "商务日语", "IT相关日语", "跨文化沟通", "赴日工作准备"],
      },
    ],
  },
  languages: {
    label: "08",
    heading: "语言能力",
    items: [
      { name: "越南语", flag: "🇻🇳", level: "母语" },
      {
        name: "日语",
        flag: "🇯🇵",
        level: "高级 / 专业工作水平",
        detail: "NAT-TEST 1级(相当于N1水平)。在专业IT环境中拥有丰富的日语使用经验,包括技术会议、需求讨论、文档编写、相关方沟通及项目协调等。",
      },
      { name: "英语", flag: "🇬🇧", level: "专业工作水平" },
      { name: "中文", flag: "🇨🇳", level: "基础水平" },
    ],
  },
  certifications: {
    label: "",
    heading: "资格证书",
    items: [
      { title: "日语NAT-TEST 1级", detail: "高级日语能力 / 相当于N1水平" },
      { title: "IELTS雅思", detail: "总分6.0" },
      { title: "日本驾驶执照", detail: "普通汽车驾驶执照" },
    ],
  },
  strengths: {
    label: "09",
    heading: "职业优势",
    items: [
      { number: "01", title: "软件工程", description: "在后端、Web、企业级及云端应用程序开发方面拥有九年以上经验。" },
      { number: "02", title: "技术沟通", description: "能够理解业务需求,并有效传达给工程团队。" },
      { number: "03", title: "跨文化工程协作", description: "拥有在日方相关人员与越南工程团队之间开展工作的丰富经验。" },
      { number: "04", title: "云计算技术", description: "在AWS、Docker、Linux、云部署、监控及基础设施协调方面拥有实践与项目级经验。" },
      { number: "05", title: "技术领导力", description: "拥有协调工程师、审查交付物、管理技术问题、跟踪进度及主持沟通的经验。" },
      { number: "06", title: "端到端开发", description: "拥有贯穿需求 → 设计 → 开发 → 测试 → 部署 → 运维全流程的经验。" },
      { number: "07", title: "持续学习", description: "持续在云计算、人工智能、生成式AI、自动化及软件架构等领域提升技能。" },
    ],
  },
  industries: {
    label: "",
    heading: "行业经验",
    items: ["金融服务", "企业系统", "银行相关系统", "电子商务", "物流", "仓库管理", "薪资/人力资源系统", "数据处理", "云应用程序"],
  },
  careerDirection: {
    label: "10",
    heading: "职业发展方向",
    intro:
      "我的目标是从软件工程师和桥梁系统工程师的角色,持续成长为一名兼具深厚技术知识与技术领导力的高级技术专业人才。我长期发展的主要方向包括:",
    areas: [
      { title: "软件工程", description: "构建可靠且易于维护的企业级应用程序。" },
      { title: "云工程", description: "设计并交付可扩展的云端系统。" },
      { title: "人工智能", description: "将AI与生成式AI融入实际的软件解决方案中。" },
      { title: "技术领导力", description: "连接技术、业务需求、相关方与工程团队。" },
    ],
    tagline: "Software Engineering × Cloud × AI × Technical Leadership",
    positioningHeading: "目标职业定位",
    positioningText: [
      "对于国际发展机会,我的核心职业定位是高级软件工程师 / 云工程师(Senior Software Engineer / Cloud Engineer),并具备技术领导力、桥梁工程、日语商务沟通及AI等方面的额外优势。",
      "我并不将桥梁系统工程定位为唯一的专长,而是将其视为建立在软件工程背景之上的附加能力。",
    ],
  },
  latestVideo: {
    label: "11",
    heading: "最新视频",
    subtitle: "我YouTube频道上最新发布的视频。",
    watchLabel: "在YouTube上观看",
    viewChannelLabel: "查看所有视频",
  },
  blog: {
    label: "01",
    heading: "博客",
    subtitle: "关于正念、软技能和IT行业外语学习技巧的分享。",
    readMoreLabel: "阅读更多",
    backLabel: "← 返回博客",
  },
  contact: {
    label: "12",
    heading: "联系方式",
    intro: "欢迎新的机会、合作与交流,期待您的联系。",
    name: "Dan Tran",
    basedIn: "常驻地",
    basedInValue: "日本",
    email: "doanhtran0801@gmail.com",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    form: {
      name: "姓名",
      email: "邮箱",
      company: "公司",
      message: "留言",
      submit: "发送信息",
      sending: "发送中...",
      success: "谢谢！您的留言已发送，我会尽快回复您。",
      error: "发生错误，请重试，或直接发邮件给我。",
    },
    directEmailNote: "更喜欢邮件联系？欢迎直接发送至",
  },
  footer: {
    copyright: "© 2026 Dan Tran (Trần Văn Doanh). 保留所有权利。",
  },
};

export default zh;
