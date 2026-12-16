import type { Lang } from '../site.ts';

const units: Record<Lang, { year: [string, string]; month: [string, string]; and: string }> = {
  en: { year: ['year', 'years'], month: ['month', 'months'], and: 'and' },
  pt: { year: ['ano', 'anos'], month: ['mês', 'meses'], and: 'e' },
};

/** Time between a `YYYY-MM` month and a date, as "2 years and 9 months". */
export function duration(since: string, until: Date, lang: Lang): string {
  const [year, month] = since.split('-').map(Number) as [number, number];
  const total = Math.max(0, (until.getFullYear() - year) * 12 + until.getMonth() + 1 - month);
  const { year: yearUnit, month: monthUnit, and } = units[lang];
  const count = (value: number, unit: [string, string]) => value > 0 && `${value} ${unit[value === 1 ? 0 : 1]}`;

  return [count(Math.floor(total / 12), yearUnit), count(total % 12, monthUnit)].filter(Boolean).join(` ${and} `);
}
