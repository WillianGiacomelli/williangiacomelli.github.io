import type { Lang } from '../../site.ts';
import { en } from './en.ts';
import { pt } from './pt.ts';
import type { Focus, FocusId, ResumeContent } from './types.ts';

export const resumes: Record<Lang, ResumeContent> = { en, pt };

export const focuses: Record<FocusId, Focus> = {
  fullStack: {
    iatec: ['modules', 'integrations', 'jobs', 'queries', 'documents', 'delivery'],
    nutrigenai: ['api', 'app', 'payments', 'aurora', 'tests', 'pipelines'],
    inovahub: ['monorepo', 'ecommerce', 'mcp'],
    skills: ['backEnd', 'frontEnd', 'data', 'infra', 'ai', 'agents', 'quality'],
  },
  backEnd: {
    iatec: ['modules', 'jobs', 'queries', 'documents', 'integrations', 'delivery'],
    nutrigenai: ['api', 'queues', 'payments', 'search', 'tests', 'pipelines'],
    inovahub: ['ecommerce', 'mcp', 'planning'],
    skills: ['backEnd', 'data', 'quality', 'infra', 'ai', 'frontEnd', 'agents'],
  },
  frontEnd: {
    iatec: ['screens', 'integrations', 'team'],
    nutrigenai: ['app', 'interface', 'serverState', 'aurora', 'tests'],
    inovahub: ['interface', 'ecommerce'],
    kedalion: ['site', 'accessibility', 'designSystem'],
    skills: ['frontEnd', 'quality', 'backEnd', 'data', 'infra', 'ai', 'agents'],
  },
  ai: {
    iatec: ['modules', 'integrations', 'jobs', 'queries'],
    nutrigenai: ['search', 'reliableAi', 'aurora', 'aiCost', 'tests'],
    inovahub: ['mcp', 'luma', 'planning'],
    agents: ['harness', 'guardrails', 'verification'],
    skills: ['ai', 'agents', 'backEnd', 'data', 'frontEnd', 'infra', 'quality'],
  },
  devOps: {
    iatec: ['delivery', 'jobs', 'queries', 'modules'],
    nutrigenai: ['pipelines', 'environments', 'rollback', 'tests'],
    inovahub: ['pipelines', 'supplyChain', 'edge', 'health'],
    agents: ['guardrails', 'verification'],
    skills: ['infra', 'quality', 'data', 'backEnd', 'agents', 'ai', 'frontEnd'],
  },
};

export const focusIds = Object.keys(focuses) as FocusId[];

export const resumePath = (lang: Lang, focus: FocusId) =>
  `${lang === 'pt' ? '/pt/curriculo' : '/resume'}/${resumes[lang].focuses[focus].slug}/`;

/** The PDF is printed from the page after the build, see `scripts/build-resumes.mjs`. */
export const pdfPath = (lang: Lang, focus: FocusId) => `/cv/${resumes[lang].focuses[focus].file}.pdf`;
