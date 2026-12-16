import type { Fact, Link } from '../types.ts';

export type FocusId = 'fullStack' | 'backEnd' | 'frontEnd' | 'ai' | 'devOps';

export type IatecPoint = 'modules' | 'screens' | 'integrations' | 'jobs' | 'queries' | 'documents' | 'delivery' | 'team';
export type NutrigenaiPoint =
  | 'api'
  | 'queues'
  | 'payments'
  | 'app'
  | 'interface'
  | 'serverState'
  | 'search'
  | 'reliableAi'
  | 'aurora'
  | 'aiCost'
  | 'tests'
  | 'pipelines'
  | 'environments'
  | 'rollback';
export type InovahubPoint =
  | 'monorepo'
  | 'interface'
  | 'ecommerce'
  | 'mcp'
  | 'luma'
  | 'planning'
  | 'pipelines'
  | 'supplyChain'
  | 'edge'
  | 'health';
export type KedalionPoint = 'site' | 'accessibility' | 'designSystem';
export type AgentsPoint = 'harness' | 'guardrails' | 'verification';
export type SkillsId = 'ai' | 'agents' | 'backEnd' | 'frontEnd' | 'data' | 'infra' | 'quality';

/** What each résumé shows and in which order. The same for every language. */
export interface Focus {
  iatec: IatecPoint[];
  nutrigenai: NutrigenaiPoint[];
  inovahub: InovahubPoint[];
  kedalion?: KedalionPoint[];
  agents?: AgentsPoint[];
  skills: SkillsId[];
}

export interface FocusText {
  /** Last part of the page address. */
  slug: string;
  /** Name of the PDF, without the extension. */
  file: string;
  name: string;
  /** Main technologies, shown in the list of résumés. */
  tools: string;
  headline: string;
  summary: string;
}

export interface Entry<Point extends string> {
  name: string;
  role: string;
  period: string;
  links?: Link[];
  summary: string;
  points: Record<Point, Fact>;
  stack: string;
}

export interface ResumeContent {
  title: string;
  choose: string;
  download: string;
  downloadPdf: string;
  location: string;
  headings: {
    summary: string;
    skills: string;
    experience: string;
    products: string;
    agents: string;
    earlier: string;
    education: string;
    languages: string;
    stack: string;
  };
  focuses: Record<FocusId, FocusText>;
  iatec: Entry<IatecPoint>;
  nutrigenai: Entry<NutrigenaiPoint>;
  inovahub: Entry<InovahubPoint>;
  kedalion: Entry<KedalionPoint>;
  agents: { summary: string; points: Record<AgentsPoint, Fact> };
  earlier: { name: string; role: string; period: string; summary: string };
  skills: Record<SkillsId, Fact>;
  education: { course: string; school: string; period: string }[];
  languages: Fact[];
}
