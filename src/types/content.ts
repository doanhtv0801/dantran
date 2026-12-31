export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  subsections?: {
    title: string;
    role?: string;
    summary?: string;
    responsibilities: string[];
    tech: string;
  }[];
  responsibilities?: string[];
  tech?: string;
  industry?: string;
  achievement?: string;
  note?: string;
};

export type CaseStudy = {
  number: string;
  title: string;
  role: string;
  description: string;
  contributions?: string[];
  keyAreas?: string[];
  tech: string;
  note?: string;
  quote?: string;
  quoteAuthor?: string;
};

/**
 * A single Core Competency item (e.g. "Banking", "Machine Learning") tagged
 * with an honest status so the Competencies page never implies a skill is
 * professional production experience when it is really a personal project,
 * active study, or a forward-looking goal. See
 * DAN_TRAN_ECOSYSTEM_PHASE1_IMPLEMENTATION_REPORT.md for the item-by-item
 * rationale behind each classification.
 */
export type CompetencyStatus = "experience" | "project" | "learning" | "goal";

export type Competency = {
  code: string;
  title: string;
  statusGroups: {
    status: CompetencyStatus;
    items: string[];
  }[];
  /** Optional clarifying note — used when an item's classification needs
   * a short honest caveat (e.g. distinguishing general, verified
   * engineering experience from experience specific to this competency),
   * so the distinction is visible rather than silently implied by
   * where an item is or isn't listed. */
  note?: string;
};

export type EcosystemPillarStatus = "available" | "roadmap";

export type EcosystemPillar = {
  title: string;
  description: string;
  status: EcosystemPillarStatus;
  href?: string;
};

export type RoadmapStatus = "planned" | "research" | "prototype" | "in-development" | "published";

export type RoadmapItem = {
  title: string;
  description: string;
  status: RoadmapStatus;
};

export type Content = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    academy: string;
    masterclasses: string;
    lab: string;
    insights: string;
    about: string;
    competencies: string;
    ventures: string;
    highlights: string;
    experience: string;
    skills: string;
    caseStudies: string;
    aiProjects: string;
    education: string;
    languages: string;
    latestVideo: string;
    blog: string;
    contact: string;
    qualityHub: string;
    architectureLibrary: string;
  };
  hero: {
    name: string;
    professionalHeadline: string;
    eyebrow: string;
    headline: string;
    description: string;
    techLine: string;
    currentRoleLabel: string;
    currentRoleValue: string;
    specializationLabel: string;
    specializationValue: string;
    specializationNote: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    growthLabel: string;
    growthLine: string;
    homeTeaserHeading: string;
    homeTeaserText: string;
    readFullProfileLabel: string;
  };
  highlights: {
    label: string;
    heading: string;
    items: { value: string; label: string }[];
  };
  missionVision: {
    label: string;
    heading: string;
    missionLabel: string;
    mission: string;
    visionLabel: string;
    vision: string;
    valuesLabel: string;
    values: string[];
  };
  competencies: {
    label: string;
    heading: string;
    subtitle: string;
    statusLabels: Record<CompetencyStatus, string>;
    items: Competency[];
    homeCtaLabel: string;
  };
  ecosystem: {
    label: string;
    heading: string;
    intro: string;
    availableLabel: string;
    roadmapLabel: string;
    roadmapSectionLabel: string;
    pillars: EcosystemPillar[];
  };
  experience: {
    label: string;
    heading: string;
    jobs: Job[];
  };
  skills: {
    label: string;
    heading: string;
    groups: { title: string; items: string[] }[];
  };
  caseStudies: {
    label: string;
    heading: string;
    homeIntro: string;
    viewAllLabel: string;
    items: CaseStudy[];
  };
  aiProjects: {
    label: string;
    heading: string;
    viewProjectLabel: string;
    items: { title: string; description: string; tech: string; url: string; image?: string }[];
  };
  ventures: {
    label: string;
    heading: string;
    intro: string;
  };
  education: {
    label: string;
    heading: string;
    items: {
      school: string;
      degree: string;
      location: string;
      period?: string;
      description: string;
      focus?: string[];
      icon?: "university" | "language";
    }[];
  };
  languages: {
    label: string;
    heading: string;
    items: { name: string; flag: string; level: string; detail?: string }[];
  };
  certifications: {
    label: string;
    heading: string;
    items: { title: string; detail: string }[];
  };
  strengths: {
    label: string;
    heading: string;
    items: { number: string; title: string; description: string }[];
  };
  industries: {
    label: string;
    heading: string;
    items: string[];
  };
  careerDirection: {
    label: string;
    heading: string;
    intro: string;
    areas: { title: string; description: string }[];
    tagline: string;
    positioningHeading: string;
    positioningText: string[];
  };
  // Phase 1.1: replaces CareerDirection in the actual information
  // architecture (CareerDirection's "Senior Software Engineer / Cloud
  // Engineer as primary identity" framing directly conflicted with the
  // new Hero's Financial AI specialization). CareerDirection's own data
  // above is left untouched for reference/rollback, just unrendered.
  professionalRoadmap: {
    label: string;
    heading: string;
    intro: string;
    disclaimer: string;
    phases: { years: string; title: string; description: string }[];
  };
  roadmap: {
    label: string;
    heading: string;
    intro: string;
    statusLabels: Record<RoadmapStatus, string>;
    items: RoadmapItem[];
  };
  academy: {
    label: string;
    heading: string;
    slogan: string;
    intro: string;
    introDetail: string;
    searchPlaceholder: string;
    allCategoriesLabel: string;
    categoryLabels: {
      "Finance Foundations": string;
      "System Architecture": string;
      "Artificial Intelligence": string;
      "Governance & Consulting": string;
      "Quality Engineering": string;
      "Sports & Life Skills": string;
    };
    prioritizedLabel: string;
    featuredLabel: string;
    featuredHeading: string;
    featuredIntro: string;
    // Learner-facing status only — deliberately collapses the internal
    // "planned" / "draft" / "archived" editorial states into one neutral
    // "coming soon" label. Visitors don't need to know a track's internal
    // authoring status, only whether it has something to read yet.
    availableLabel: string;
    comingSoonLabel: string;
    lessonsPublishedLabel: string; // e.g. "{n} lessons published" — {n} replaced at render time
    noLessonsYet: string;
    comingSoonBody: string;
    curriculumPreviewLabel: string;
    comingNextLabel: string;
    learningObjectivesLabel: string;
    viewCourseLabel: string;
    backToAcademyLabel: string;
    prevLessonLabel: string;
    nextLessonLabel: string;
    prerequisitesLabel: string;
    relatedCompetenciesLabel: string;
    relatedLessonsLabel: string;
    courseNotFoundTitle: string;
    courseNotFoundBody: string;
    lessonNotFoundTitle: string;
    lessonNotFoundBody: string;
    fallbackLanguageNotice: string;
    watchOnYouTubeLabel: string;
    videoPrivacyNote: string;
  };
  masterclasses: {
    label: string;
    heading: string;
    subtitle: string;
    intro: string;
    searchPlaceholder: string;
    allSeriesLabel: string;
    allTracksLabel: string;
    watchOnYouTubeLabel: string;
    readLessonLabel: string;
    emptyStateTitle: string;
    emptyStateBody: string;
    exploreAcademyLabel: string;
    visitChannelLabel: string;
    noResultsLabel: string;
    ctaLabel: string;
    featuredLabel: string;
    seriesSectionLabel: string;
    latestSectionLabel: string;
    browseSectionLabel: string;
    roadmapSectionLabel: string;
    roadmapAvailableLabel: string;
    roadmapLessonAvailableLabel: string;
    roadmapPlannedLabel: string;
    watchVideoLabel: string;
    continueLearningLabel: string;
    continueLearningBody: string;
    youtubeSectionLabel: string;
    youtubeSectionBody: string;
    publishedCountLabel: string;
    viewRoadmapLabel: string;
  };
  latestVideo: {
    label: string;
    heading: string;
    subtitle: string;
    watchLabel: string;
    viewChannelLabel: string;
    videoUnavailableTitle: string;
    videoUnavailableText: string;
    insightsCardLabel: string;
    readArticleLabel: string;
  };
  blog: {
    label: string;
    heading: string;
    subtitle: string;
    readMoreLabel: string;
    backLabel: string;
    // Added for the FinTech Market Intelligence phase.
    allCategoriesLabel: string;
    searchPlaceholder: string;
    noResultsLabel: string;
    readingMinutesLabel: string; // e.g. "{n} min read" — {n} replaced at render time
    featuredLabel: string;
    relatedArticlesLabel: string;
    relatedAcademyLabel: string;
    updatedLabel: string; // e.g. "Updated {date}" — {date} replaced at render time
    // Added for the bilingual EN/VI Insights localization. Optional so
    // ja.ts/zh.ts (which don't have a bilingual /vi-style route) need no
    // change; only en.ts and vi.ts populate these.
    viewInEnglishLabel?: string;
    viewInVietnameseLabel?: string;
    notYetTranslatedLabel?: string; // shown on /vi/blog/[slug] when no Vietnamese translation exists yet
    notYetTranslatedBody?: string;
    categories: {
      "japan-fintech-ecosystem": string;
      "company-deep-dive": string;
      "financial-ai-research": string;
      "banking-technology": string;
      "solution-architecture": string;
      "market-trends": string;
    };
  };
  /**
   * 2027 production-localization round: the Architecture Library index
   * and detail pages were previously hardcoded English-only JSX strings
   * in ArchitectureLibraryClient.tsx/ArchitectureDetailClient.tsx (the
   * catalog entries' own title/summary/originNote are translated
   * separately via ArchitectureEntry.vi, resolved through
   * resolveArchitectureEntryText() in src/lib/architecture-i18n.ts — this
   * section covers only the surrounding page chrome).
   */
  architectureLibrary: {
    breadcrumbLabel: string;
    eyebrowLabel: string;
    heading: string;
    intro: string;
    fictionalNote: string;
    categoryLabels: {
      "AI Design Quality Engineering": string;
      "Financial AI Architecture": string;
      Governance: string;
    };
    availableLabel: string;
    plannedLabel: string;
    provenanceLabel: string;
    backToLibraryLabel: string;
    qualityHubLinkLabel: string;
    platformLinkLabel: string;
    fallbackLanguageNotice: string;
  };
  /**
   * 2027 production-localization round: same gap and same fix as
   * architectureLibrary above — DesignQualityHubClient.tsx was entirely
   * hardcoded English JSX. KNOWLEDGE_AREAS' own title/summary are
   * translated separately via KnowledgeArea.vi (see
   * src/content/design-quality/knowledge-areas.ts); this section covers
   * only the surrounding page chrome.
   */
  designQualityHub: {
    breadcrumbLabel: string;
    eyebrowLabel: string;
    heading: string;
    intro: string;
    note: string;
    academyTrackCard: { status: string; title: string; body: string };
    platformCard: { status: string; title: string; body: string };
    libraryCard: { status: string; title: string; body: string };
    knowledgeAreasHeading: string;
    availableLabel: string;
    inDevelopmentLabel: string;
    aiNoteLabel: string;
    aiNoteBody: string;
  };
  /**
   * 2027 production-localization round: same gap and same fix as
   * architectureLibrary/designQualityHub above — the interactive AI
   * Design Quality Platform tool at /lab/design-quality-platform
   * (DesignQualityPlatform.tsx) and its summary card on /lab
   * (LabCatalog.tsx, second card) were entirely hardcoded English JSX.
   * The tool's own sample requirements/design/RTM/defect TEXT CONTENT
   * (what a visitor can edit) is deliberately left in English — it is
   * illustrative sample data a rule engine pattern-matches against, not
   * UI chrome, and translating it would silently change what the
   * English-pattern rules actually match. This section covers only the
   * surrounding page chrome, labels, and descriptions.
   */
  labDesignQualityPlatform: {
    eyebrowLabel: string;
    statusLabel: string;
    pageTitle: string;
    intro1: string;
    intro2Before: string;
    intro2LinkLabel: string;
    intro2After: string;
    requirementsQuality: {
      title: string;
      description: string;
      textareaAriaLabel: string;
      emptyLabel: string;
    };
    designConsistency: {
      title: string;
      description: string;
      textareaAriaLabel: string;
      emptyLabel: string;
    };
    traceability: {
      title: string;
      description: string;
      matrixRowsLabel: string;
      matrixAriaLabel: string;
      knownElementsLabel: string;
      knownElementsAriaLabel: string;
      emptyLabel: string;
    };
    defectRca: {
      title: string;
      description: string;
      defectsAriaLabel: string;
      paretoHeading: string;
      noDefectsLabel: string;
    };
    severityLabels: { blocker: string; major: string; minor: string; info: string };
    footer: { hubLabel: string; academyTrackLabel: string; allLabProjectsLabel: string };
    catalogCard: {
      statusLabel: string;
      title: string;
      subtitle: string;
      intro: string;
      openPlatformLabel: string;
      modulesHeading: string;
      modules: [string, string, string, string];
      findingNote: string;
      hubNoteBefore: string;
      hubLinkLabel: string;
      hubNoteAfter: string;
    };
  };
  contact: {
    label: string;
    heading: string;
    intro: string;
    name: string;
    basedIn: string;
    basedInValue: string;
    email: string;
    linkedin: string;
    youtube: string;
    facebook: string;
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      submit: string;
      sendViaEmailApp: string;
      sending: string;
      success: string;
      error: string;
      mailtoHint: string;
    };
    directEmailNote: string;
    homeTeaserHeading: string;
    homeTeaserText: string;
    homeCtaLabel: string;
  };
  footer: {
    copyright: string;
  };
};
