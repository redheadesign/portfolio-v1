# redheadesign

Портфолио Федора Светлова. Основано на форке [Darlingfxx02/portfolio](https://github.com/Darlingfxx02/portfolio). Сохранены визуальные токены, композиция профиля, навигация, нижняя панель и поведение переключателя языков. Контент, фото, кейсы, ссылки и резюме заменены.

[Поддержать проект на DonateX](https://donatex.gg/donate/redheadesign)

## Разработка

Node.js 24+, pnpm 11.

pnpm install --frozen-lockfile
pnpm dev
pnpm build

Контент: src/data/portfolio.ts и src/data/profile.ts. Разделы: главная, работы, кейсы, инструменты, обо мне.

## Публикация

Главная: https://redheadesign.ru. Dresser: https://redheadesign.ru/dresser.
GitHub хранит исходники портфолио. Существующий Sites-проект объединяет эту сборку с Dresser и его MCP. Приватные исходники Dresser в публичный форк не входят.

## Материалы

Публичные факты сверены с актуальным профилем HR Assist. Изображения взяты из собственного прежнего портфолио redheadesign.super.site. АТБ закрыт NDA; Газоны Канады содержит явную заглушку для отсутствующих скриншотов. В проект не перенесены переписки, зарплатные ожидания и внутренние данные HR Assist.

Портрет обработан через Image Generation; видео создано в Strophe / MiniMax H3 Max. Официальные логотипы: public/logos/sources.json. Знак Газонов Канады — нейтральная иллюстрация. При prefers-reduced-motion показывается статичный портрет.
