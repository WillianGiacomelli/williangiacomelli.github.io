import type { SkillGroupId } from './types.ts';

export const places = ['IATec', 'NutrigenAI', 'InovaHub 3D', 'Kedalion Tech'] as const;
type Place = (typeof places)[number];

const iatec: Place = 'IATec';
const nutrigen: Place = 'NutrigenAI';
const inovahub: Place = 'InovaHub 3D';
const kedalion: Place = 'Kedalion Tech';

/** Every skill and where it was used in production work. */
export const skills: Record<SkillGroupId, { name: string; usedAt: Place[] }[]> = {
  backend: [
    { name: '.NET Core', usedAt: [iatec] },
    { name: 'ASP.NET Core', usedAt: [iatec] },
    { name: 'EF Core', usedAt: [iatec] },
    { name: 'C#', usedAt: [iatec] },
    { name: 'Node.js', usedAt: [iatec, nutrigen, inovahub] },
    { name: 'Laravel', usedAt: [iatec] },
    { name: 'TypeScript', usedAt: [iatec, nutrigen, inovahub, kedalion] },
    { name: 'NestJS', usedAt: [nutrigen, inovahub] },
    { name: 'Python', usedAt: [inovahub] },
  ],
  frontend: [
    { name: 'Angular', usedAt: [iatec] },
    { name: 'React', usedAt: [nutrigen, inovahub, kedalion] },
    { name: 'Next.js', usedAt: [nutrigen, inovahub, kedalion] },
    { name: 'React Native', usedAt: [nutrigen] },
    { name: 'Expo', usedAt: [nutrigen] },
    { name: 'Tailwind CSS', usedAt: [nutrigen, inovahub, kedalion] },
  ],
  data: [
    { name: 'SQL Server', usedAt: [iatec] },
    { name: 'MySQL', usedAt: [nutrigen] },
    { name: 'PostgreSQL', usedAt: [inovahub] },
    { name: 'Prisma', usedAt: [nutrigen, inovahub] },
    { name: 'Redis', usedAt: [iatec, nutrigen, inovahub] },
    { name: 'Meilisearch', usedAt: [iatec] },
    { name: 'Hangfire', usedAt: [iatec] },
    { name: 'BullMQ', usedAt: [nutrigen, inovahub] },
  ],
  infra: [
    { name: 'Docker', usedAt: [iatec, nutrigen, inovahub] },
    { name: 'GitHub Actions', usedAt: [iatec, nutrigen, inovahub] },
    { name: 'AWS S3', usedAt: [iatec] },
    { name: 'Traefik', usedAt: [inovahub] },
    { name: 'Jest', usedAt: [nutrigen, inovahub] },
    { name: 'Playwright', usedAt: [nutrigen, kedalion] },
  ],
  ai: [
    { name: 'RAG', usedAt: [nutrigen] },
    { name: 'Qdrant', usedAt: [nutrigen] },
    { name: 'LangChain', usedAt: [nutrigen] },
    { name: 'Gemini', usedAt: [nutrigen, inovahub] },
    { name: 'Tool calling', usedAt: [nutrigen, inovahub] },
    { name: 'MCP', usedAt: [inovahub] },
  ],
};
