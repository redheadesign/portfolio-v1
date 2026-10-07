import type { Loc } from '@/lib/i18n'
export const profile = {
 name: { ru: 'Федор Светлов', en: 'Fedor Svetlov' } as Loc,
 age: { ru: '4+ года опыта', en: '4+ years of experience' } as Loc,
 role: { ru: 'Продуктовый дизайнер', en: 'Product designer' } as Loc,
 bio: {
  lead: { ru: 'Проектирую понятные продукты: от исследования и сценариев до дизайн-системы и работающего интерфейса.', en: 'I design clear products: from research and user flows to design systems and working interfaces.' } as Loc,
  token: { ru: 'Финтех, B2B и AI.', en: 'Fintech, B2B and AI.' } as Loc,
  tail: { ru: 'Дизайн довожу до реализации.', en: 'Taking design through to implementation.' } as Loc,
 },
 employer: 'АТБ', employerHref: 'https://www.atb.su/',
 email: 'fedorr.svetlov@gmail.com', telegram: 'https://t.me/redheadesign', telegramHandle: '@redheadesign',
 links: { claudeSkills: 'https://github.com/redheadesign' },
}
