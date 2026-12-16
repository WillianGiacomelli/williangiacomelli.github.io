import type { MessageTemplate } from '../lib/message.ts';

export interface Fact {
  label: string;
  text: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Job {
  id: 'iatec' | 'kedalion' | 'unect';
  company: string;
  period: string;
  /** Short line under the period. IATec shows the time in the job instead. */
  note?: string;
  role: string;
  summary: string;
  highlights?: Fact[];
  stack?: string[];
  link?: Link;
}

export interface School {
  name: string;
  period: string;
  course: string;
  note: string;
}

export interface Project {
  id: 'sevenYou' | 'nutrigenai' | 'inovahub' | 'kedalion';
  name: string;
  role: string;
  summary: string;
  points: string[];
  imageAlt: string;
  phoneAlt?: string;
  cta: Link;
  /** Short note beside the button. */
  ctaNote?: string;
  stores?: Link[];
}

/** Texts of the 7You home drawn in its project card. */
export interface Portal {
  greeting: string;
  modulesTitle: string;
  modules: Fact[];
  /** Tasks with a text are the ones I worked on, shown larger. */
  tasks: { icon: 'chat' | 'clipboard' | 'person' | 'document' | 'briefcase' | 'lock'; label: string; text?: string }[];
}

export interface ContactTopic {
  label: string;
  sentence: string;
}

export interface Content {
  meta: { title: string; description: string; ogAlt: string };
  nav: {
    menu: string;
    language: string;
    lightTheme: string;
    skip: string;
    items: { id: SectionId; label: string }[];
  };
  hero: {
    role: string;
    /** May contain `<strong>`. */
    intro: string;
    resume: string;
    about: string;
    email: string;
    tabsLabel: string;
    code: {
      file: string;
      comment: string;
      method: string;
      type: string;
      argument: string;
      steps: { result?: string; call: string; argument: string }[];
    };
    agents: { file: string; steps: { who: string; what: string; me?: boolean }[] };
    profile: { file: string; entries: [key: string, value: string | number | string[]][] };
  };
  about: { title: string; photoAlt: string; lead: string; paragraphs: string[]; facts: Fact[] };
  experience: { title: string; sinceLabel: string; since: string; jobs: Job[]; educationTitle: string; schools: School[] };
  skills: { title: string; filterLabel: string; all: string; groups: Record<SkillGroupId, string> };
  method: { title: string; items: Fact[] };
  projects: { title: string; portal: Portal; items: Project[] };
  contact: {
    title: string;
    intro: string;
    /** Replaces `intro` while the site has no WhatsApp number. */
    introEmail: string;
    email: string;
    topicLabel: string;
    topics: ContactTopic[];
    name: string;
    body: string;
    preview: string;
    sendWhatsapp: string;
    sendEmail: string;
    newTab: string;
    message: MessageTemplate;
  };
  footer: { links: string; builtWith: string; rights: string };
  notFound: { title: string; text: string; back: string };
}

export type SectionId = 'about' | 'experience' | 'skills' | 'method' | 'projects' | 'contact';
export type SkillGroupId = 'backend' | 'frontend' | 'data' | 'infra' | 'ai';
