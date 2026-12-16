export type Lang = 'en' | 'pt';

export const site = {
  name: 'Willian Giacomelli',
  email: 'contato@kedalion.tech',
  /** Country code, area code and number, digits only. Empty hides WhatsApp and leaves the email. */
  whatsapp: '',
  github: 'https://github.com/WillianGiacomelli',
  linkedin: 'https://www.linkedin.com/in/williangiacomelli/',
  /** Google Analytics 4. Empty turns it off. Only loads on the production domain. */
  analyticsId: 'G-85YW1WJSG5',
  iatecSince: '2024-03',
} as const;

export const homePath: Record<Lang, string> = { en: '/', pt: '/pt/' };
export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };
