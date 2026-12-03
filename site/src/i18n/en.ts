// English (primary language). Every other dictionary is typed against the Dictionary interface below,
// so the TypeScript compiler reports any missing key (plan.md Decision 6).

export type PageName = 'index' | 'about' | 'services' | 'projects' | 'contact';
export type Domain = 'informatics' | 'statistics' | 'both';
export type Proficiency = 'working' | 'proficient' | 'expert';

export interface Service {
  name: string;
  domain: Domain;
  description: string;
}

export interface SkillArea {
  name: string;
  domain: Domain;
  proficiency: Proficiency;
  /** Ids of projects that show this skill. */
  evidence?: string[];
}

export interface Project {
  id: string;
  title: string;
  domain: Domain;
  summary: string;
  link?: string;
  /** Required for any calculation example: method, assumptions, and data source. */
  methodNote?: string;
}

export interface ContactProfile {
  label: string;
  url: string;
}

export interface Dictionary {
  lang: 'en' | 'de' | 'bg';
  brand: { name: string; logoAlt: string };
  nav: Record<PageName, string>;
  switcherLabel: string;
  languageNames: Record<'en' | 'de' | 'bg', string>;
  footerNote: string;
  skipLink: string;
  fallbackNotice: string;
  ui: {
    menuOpen: string;
    progressLabel: string;
    filterLabel: string;
    filterAll: string;
    emptyList: string;
    photoAlt: string;
    viewServices: string;
    contactCta: string;
    readMore: string;
    /** Interactive logo (feature 003, contracts/interactive-logo.md). */
    logo: {
      info: string;
      statics: string;
      infoAria: string;
      staticsAria: string;
      replay: string;
      hint: string;
    };
  };
  domains: Record<Domain, string>;
  proficiency: Record<Proficiency, string>;
  chooser: { heading: string; intro: string; choose: string };
  home: {
    kicker: string;
    heading: string;
    intro: string;
    domainsHeading: string;
    informaticsText: string;
    statisticsText: string;
    servicesLink: string;
  };
  services: { heading: string; intro: string; domainLabel: string; items: Service[] };
  about: {
    heading: string;
    intro: string;
    skillsHeading: string;
    matrix: { caption: string; name: string; domain: string; proficiency: string; evidence: string };
    skillSetHeading: string;
    skillSetEmpty: string;
    skillsEmpty: string;
  };
  skills: { areas: SkillArea[]; skillSet: string[] };
  projects: { heading: string; intro: string; items: Project[]; methodLabel: string; linkLabel: string };
  contact: {
    heading: string;
    intro: string;
    emailLabel: string;
    /** Owner decision pending: left empty until the owner approves a published contact address. */
    email: string;
    profilesHeading: string;
    profiles: ContactProfile[];
  };
}

export const en: Dictionary = {
  lang: 'en',
  brand: { name: 'Info-Statics', logoAlt: 'Info-Statics logo' },
  nav: {
    index: 'Home',
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    contact: 'Contact',
  },
  switcherLabel: 'Language',
  languageNames: { en: 'English', de: 'Deutsch', bg: 'Български' },
  footerNote: 'Informatics and statistical calculations.',
  skipLink: 'Skip to content',
  fallbackNotice: 'This text is shown in English until its translation is available.',
  ui: {
    menuOpen: 'Menu',
    progressLabel: 'Reading progress',
    filterLabel: 'Filter by domain',
    filterAll: 'All',
    emptyList: 'Entries will be listed here once they have been verified.',
    photoAlt: 'Photograph of a solar panel field under a blue sky',
    viewServices: 'View services',
    contactCta: 'Contact',
    readMore: 'Read more',
    logo: {
      info: 'Info',
      statics: 'Statics',
      infoAria: 'Info: informatics services',
      staticsAria: 'Statics: statistics services',
      replay: 'Replay',
      hint: 'Choose a side of the logo',
    },
  },
  domains: { informatics: 'Informatics', statistics: 'Statistics', both: 'Informatics and statistics' },
  proficiency: { working: 'Working knowledge', proficient: 'Proficient', expert: 'Expert' },
  chooser: { heading: 'Info-Statics', intro: 'Choose a language.', choose: 'Continue' },
  home: {
    kicker: 'Informatics · Statistical calculations',
    heading: 'Info-Statics',
    intro: 'Info-Statics combines informatics and statistical calculations in one practice.',
    domainsHeading: 'Two domains, one practice',
    informaticsText: 'Informatics: software tools, data processing, and information systems.',
    statisticsText: 'Statistics: statistical calculations, analysis, and reporting of numerical data.',
    servicesLink: 'See services',
  },
  services: {
    heading: 'Services',
    intro: 'The practice offers services in both domains.',
    domainLabel: 'Domain',
    items: [
      {
        name: 'Data processing and software tools',
        domain: 'informatics',
        description: 'Design and implementation of tools that collect, process, and check data.',
      },
      {
        name: 'Statistical calculations and analysis',
        domain: 'statistics',
        description:
          'Calculation, analysis, and reporting of statistical results, with the method and assumptions stated.',
      },
      {
        name: 'Combined informatics and statistics projects',
        domain: 'both',
        description: 'Projects that need both the technical implementation and the statistical method.',
      },
    ],
  },
  about: {
    heading: 'About and skills',
    intro: 'Skills and experience, shown by area.',
    skillsHeading: 'Skills matrix',
    matrix: {
      caption: 'Skill areas by domain and proficiency',
      name: 'Skill area',
      domain: 'Domain',
      proficiency: 'Proficiency',
      evidence: 'Evidence',
    },
    skillSetHeading: 'Skill set',
    skillSetEmpty: 'The skill set will be listed here.',
    skillsEmpty: 'Skill areas will be listed here.',
  },
  skills: { areas: [], skillSet: [] },
  projects: {
    heading: 'Projects',
    intro: 'Selected work, with the method stated for each calculation.',
    items: [],
    methodLabel: 'Method, assumptions, and data source',
    linkLabel: 'Project link',
  },
  contact: {
    heading: 'Contact',
    intro: 'Get in touch about a project or an enquiry.',
    emailLabel: 'Email',
    email: '',
    profilesHeading: 'Profiles',
    profiles: [],
  },
};
