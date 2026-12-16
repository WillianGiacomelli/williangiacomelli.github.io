import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://williangiacomelli.dev.br',
  i18n: { locales: ['en', 'pt'], defaultLocale: 'en' },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } } })],
});
