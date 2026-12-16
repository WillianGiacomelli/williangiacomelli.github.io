import type { Lang } from '../site.ts';
import { en } from './en.ts';
import { pt } from './pt.ts';
import type { Content } from './types.ts';

export const content: Record<Lang, Content> = { en, pt };
