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

export type Content = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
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
  };
  hero: {
    name: string;
    title: string;
    tagline: string;
    description: string;
    techLine: string;
    cta: string;
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    growthLabel: string;
    growthLine: string;
  };
  highlights: {
    label: string;
    heading: string;
    items: { value: string; label: string }[];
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
    items: CaseStudy[];
  };
  aiProjects: {
    label: string;
    heading: string;
    viewProjectLabel: string;
    items: { title: string; description: string; tech: string; url: string; image?: string }[];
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
  latestVideo: {
    label: string;
    heading: string;
    subtitle: string;
    watchLabel: string;
    viewChannelLabel: string;
  };
  blog: {
    label: string;
    heading: string;
    subtitle: string;
    readMoreLabel: string;
    backLabel: string;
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
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
    directEmailNote: string;
  };
  footer: {
    copyright: string;
  };
};
