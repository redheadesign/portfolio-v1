import type { Loc } from '@/lib/i18n'

export type Project = {
  id: string; company: Loc; title: Loc; category: Loc; period: string;
  summary: Loc; images: string[]; imageAlt: Loc; placeholder?: Loc;
  metrics: { value: string; label: Loc }[];
  sections: { title: Loc; text: Loc }[];
}

export const projects: Project[] = [
  {
    id: 'atb', company: { ru: 'Азиатско-Тихоокеанский Банк', en: 'Asia-Pacific Bank' },
    title: { ru: 'Мобильный банк и Premium', en: 'Mobile banking and Premium' },
    category: { ru: 'Финтех · Mobile · Дизайн-система', en: 'Fintech · Mobile · Design system' },
    period: '11.2025 – 09.2026',
    summary: { ru: 'Перевёл 40+ пользовательских сценариев на новую дизайн-систему. Вёл отдельное направление Premium: карты, сервисы, привилегии и условия обслуживания.', en: 'Moved 40+ user flows to a new design system. Designed the Premium experience: cards, services, benefits and eligibility trackers.' },
    images: [], imageAlt: { ru: 'Интерфейсы АТБ', en: 'Asia-Pacific Bank interfaces' },
    placeholder: { ru: 'Интерфейсы под NDA', en: 'Interfaces under NDA' },
    metrics: [{ value: '40+', label: { ru: 'пользовательских сценариев', en: 'user flows' } }, { value: 'Premium', label: { ru: 'отдельное направление', en: 'dedicated product track' } }, { value: '≈40%', label: { ru: 'меньше токенов при сборке экранов', en: 'fewer tokens when assembling screens' } }],
    sections: [
      { title: { ru: 'Задача', en: 'Challenge' }, text: { ru: 'Обновить действующие сценарии мобильного банка и перевести их на новую дизайн-систему. Сохранить понятную логику продукта, проработать состояния и пограничные случаи.', en: 'Update existing mobile banking flows using a new design system. Preserve clear product logic and define states and edge cases.' } },
      { title: { ru: 'Моя работа', en: 'My contribution' }, text: { ru: 'Проектировал детализацию карт, подключение сервисов и привилегий, MirPass ID и трекеры условий обслуживания. Собирал интерактивные прототипы для исследований, готовил спецификации и сопровождал реализацию.', en: 'Designed card details, service and benefit activation, MirPass ID and eligibility trackers. Built research prototypes, documented behavior and supported implementation.' } },
      { title: { ru: 'AI в процессе', en: 'AI in the workflow' }, text: { ru: 'Индексировал дизайн-систему и настроил поиск компонентов для агентов. Расход токенов при сборке экранов сократился примерно на 40%. Использовал MCP Mobbin и Scrn Gallery для бенчмарков; анимации и шейдерные эффекты проверял в HTML/React.', en: 'Indexed the design system and enabled component search for agents, reducing token use by approximately 40% in screen assembly. Used MCP Mobbin and Scrn Gallery for benchmarks and HTML/React to prototype motion and shader effects.' } },
      { title: { ru: 'О материалах', en: 'Project materials' }, text: { ru: 'Проект завершён в сентябре 2026. Интерфейсы закрыты NDA; здесь опубликованы только описание моей роли и подтверждённый объём работы.', en: 'The project ended in September 2026. Interfaces are covered by NDA; this page includes my role and confirmed scope of work.' } },
    ],
  },
  {
    id: 'zinda', company: { ru: 'Aprika / Zinda', en: 'Aprika / Zinda' },
    title: { ru: 'B2B-банк с нуля', en: 'A B2B bank from the ground up' },
    category: { ru: 'Финтех · Web / Mobile · 0→1', en: 'Fintech · Web / Mobile · 0→1' }, period: '06.2025 – 09.2025',
    summary: { ru: 'Спроектировал банк для бизнеса в Таджикистане: счета, платежи, подписи, роли и права доступа. От интервью и структуры до дизайн-системы и передачи в разработку.', en: 'Designed a business bank for Tajikistan: accounts, payments, signatures, roles and permissions. From interviews and information architecture to the design system and handoff.' },
    images: ['/personal/zinda-cover.webp','/personal/zinda-1.webp','/personal/zinda-2.webp'], imageAlt: { ru: 'Мои интерфейсы B2B-банка Zinda', en: 'My Zinda business banking interfaces' },
    metrics: [{ value: '8', label: { ru: 'интервью', en: 'interviews' } }, { value: '22', label: { ru: 'пользовательских сценария', en: 'user flows' } }, { value: '800+', label: { ru: 'токенов дизайн-системы', en: 'design tokens' } }],
    sections: [
      { title: { ru: 'Исследование и структура', en: 'Research and structure' }, text: { ru: 'Провёл 8 интервью и собрал CJM. Разделил сценарии владельца, бухгалтера и директора с правом подписи и без него. За 1,5 месяца подготовил 22 user flow и описания 24 страниц, которые стали основой работы команды.', en: 'Conducted 8 interviews and mapped the customer journey. Defined flows for owners, accountants and directors with different signing permissions. Created 22 user flows and specifications for 24 pages in 1.5 months.' } },
      { title: { ru: 'Сложность продукта', en: 'Product complexity' }, text: { ru: 'Банк проектировался без готовой документации и с жёсткими юридическими ограничениями. Важно было связать счета, платежи, подписи и доступы в понятную систему, где роль пользователя определяет доступные действия.', en: 'The bank had no existing documentation and strict legal constraints. The challenge was to connect accounts, payments, signatures and access into a clear system with actions governed by user roles.' } },
      { title: { ru: 'Дизайн-система и результат', en: 'Design system and outcome' }, text: { ru: 'Собрал 800+ токенов, две темы и связал web/mobile через переменные. Описания страниц стали стандартом разработки; вопросов от команды стало примерно в три раза меньше.', en: 'Created 800+ tokens, two themes and shared web/mobile variables. Page specifications became the development standard, with approximately three times fewer questions from the team.' } },
    ],
  },
  {
    id: 'apelsin', company: { ru: 'X5 Group / «Апельсин»', en: 'X5 Group / Apelsin' },
    title: { ru: 'Лояльность, которая работает каждый день', en: 'Everyday loyalty' },
    category: { ru: 'Лояльность · iOS / Android', en: 'Loyalty · iOS / Android' }, period: '04.2024 – 01.2025',
    summary: { ru: 'Проектировал отдельное приложение «Апельсин»: кешбэк, баллы X5 Клуба и предложения партнёров. От MVP до развития механик после релиза.', en: 'Designed the standalone Apelsin app: cashback, X5 Club points and partner offers. From MVP to improving mechanics after release.' },
    images: ['/personal/apelsin-1.webp','/personal/apelsin-2.webp','/personal/apelsin-3.webp','/personal/apelsin-4.webp'], imageAlt: { ru: 'Мои экраны приложения «Апельсин»', en: 'My Apelsin app screens' },
    metrics: [{ value: '+10%', label: { ru: 'удержание', en: 'retention' } }, { value: '+17%', label: { ru: 'оборот по картам', en: 'card turnover' } }, { value: '−70%', label: { ru: 'время разработки лендингов', en: 'landing page development time' } }],
    sections: [
      { title: { ru: 'Задача и роль', en: 'Challenge and role' }, text: { ru: 'Спроектировать и запустить MVP отдельного сервиса лояльности для iOS и Android, затем развивать механики продукта. Работал над сценариями «Потратить» и «Накопить», главной, баннерами, попапами и инструкциями.', en: 'Design and launch the MVP of a standalone loyalty app for iOS and Android, then evolve its mechanics. Worked on Spend and Save flows, the home screen, banners, popups and instructions.' } },
      { title: { ru: 'Системность', en: 'A systematic approach' }, text: { ru: 'Готовил UI-кит и документацию компонентов. Собирал лендинги партнёрских офферов на Tilda; повторное использование решений сократило время их разработки на 70%.', en: 'Created the UI kit and component documentation. Built partner offer pages in Tilda; reusable solutions cut development time by 70%.' } },
      { title: { ru: 'Результаты', en: 'Outcomes' }, text: { ru: 'По данным проекта удержание выросло на 10%, оборот по картам на 17%. Работа включала доработку сценариев после выпуска MVP.', en: 'Project results showed a 10% increase in retention and a 17% increase in card turnover. The work included improving flows after the MVP release.' } },
    ],
  },
  {
    id: 'gazony', company: { ru: 'Газоны Канады', en: 'Gazony Kanady' }, title: { ru: 'B2B-каталог и путь к заявке', en: 'A B2B catalog and enquiry journey' },
    category: { ru: 'B2B · Web / Mobile · Исследования', en: 'B2B · Web / Mobile · Research' }, period: '04.2024 – 03.2025',
    summary: { ru: 'Редизайн витрины семян и газонных смесей для девелоперов, муниципалитетов и ландшафтников. 30 страниц web/mobile, новая структура каталога и понятный путь к заявке.', en: 'Redesigned a seed and lawn mix catalog for developers, municipalities and landscape professionals. 30 web/mobile pages, new catalog architecture and a clearer enquiry journey.' },
    images: [], imageAlt: { ru: 'Каталог «Газоны Канады»', en: 'Gazony Kanady catalog' }, placeholder: { ru: 'Скриншоты скоро', en: 'Screenshots coming soon' },
    metrics: [{ value: '30', label: { ru: 'страниц web и mobile', en: 'web and mobile pages' } }, { value: '−30%', label: { ru: 'время до заявки', en: 'time to enquiry' } }, { value: '−90%', label: { ru: 'отказы на mobile', en: 'mobile bounce rate' } }],
    sections: [
      { title: { ru: 'Исследования', en: 'Research' }, text: { ru: 'Проводил интервью, собирал CJM и проверял решения на юзабилити-тестах. Разобрал потребности B2B-аудиторий и выстроил витрину под выбор товара и обращение в компанию.', en: 'Conducted interviews, mapped the customer journey and ran usability tests. Studied B2B audience needs and designed the catalog around choosing a product and contacting the company.' } },
      { title: { ru: 'Что изменилось', en: 'What changed' }, text: { ru: 'Переработал структуру каталога, фильтры, карточки, кейсы, CTA и блоки доверия. Подготовил 30 страниц web/mobile с учётом SEO. Онлайн-оплата не входила в задачу: ключевой результат сценария, заявка или звонок.', en: 'Reworked the catalog, filters, product cards, case studies, calls to action and trust signals. Designed 30 web/mobile pages with SEO in mind. The key conversion was an enquiry or call; online payment was outside the scope.' } },
      { title: { ru: 'Результаты', en: 'Outcomes' }, text: { ru: 'Время до заявки снизилось на 30%, отказы на мобильной версии на 90%. Также подготовил гайд по AI-генерации превью товаров. Скриншоты пока заменены заглушкой; описание и результаты основаны на подтверждённых материалах проекта.', en: 'Time to enquiry fell by 30% and mobile bounce rate by 90%. Also prepared a guide for AI-generated product previews. Screenshots are represented by a placeholder; the description and results come from verified project materials.' } },
    ],
  },
  {
    id: 'guarantees', company: { ru: 'Hawking Bros', en: 'Hawking Bros' }, title: { ru: 'Банковская гарантия за 5 шагов', en: 'Bank guarantees in 5 steps' }, category: { ru: 'Финтех · UX · Прототипирование', en: 'Fintech · UX · Prototyping' }, period: '06.2022 – 03.2023',
    summary: { ru: 'Сервис сравнения гарантий банков и брокеров. Сократил путь от заявки до получения гарантии с 9 до 5 шагов.', en: 'A service for comparing guarantees from banks and brokers. Reduced the journey from 9 to 5 steps.' },
    images: ['/personal/guarantees.webp'], imageAlt: { ru: 'Прототип сервиса банковских гарантий', en: 'Bank guarantee service prototype' },
    metrics: [{ value: '9 → 5', label: { ru: 'шагов в сценарии', en: 'steps in the journey' } }, { value: '20+', label: { ru: 'UX/UI-тестов', en: 'UX/UI tests' } }, { value: '+40%', label: { ru: 'скорость разработки', en: 'development speed' } }],
    sections: [{ title: { ru: 'Процесс и результат', en: 'Process and outcome' }, text: { ru: 'Подготовил CJM, BPMN и кликабельный прототип: заявка, сравнение по срокам, ставкам и требованиям, личный кабинет и статусы. Провёл 20+ UX/UI-тестов. Универсальные элементы ускорили разработку на 40%, удовлетворённость выросла на 12%.', en: 'Created the customer journey, BPMN and an interactive prototype covering applications, comparison, account pages and statuses. Ran 20+ UX/UI tests. Reusable elements accelerated development by 40%; satisfaction grew by 12%.' } }],
  },
  {
    id: 'sws', company: { ru: 'Hawking Bros', en: 'Hawking Bros' }, title: { ru: 'SWS Group: от исследования к структуре', en: 'SWS Group: from research to structure' }, category: { ru: 'B2B / B2C · Исследования · Web', en: 'B2B / B2C · Research · Web' }, period: '01.2023 – 06.2023',
    summary: { ru: 'Редизайн сайта строительной компании. Исследование B2B- и B2C-аудиторий, CJM, USM и информационная архитектура.', en: 'Redesigned a construction company website. B2B and B2C research, customer journeys, user story mapping and information architecture.' },
    images: ['/personal/sws.webp'], imageAlt: { ru: 'Моя работа над сайтом SWS Group', en: 'My work on the SWS Group website' },
    metrics: [{ value: '16', label: { ru: 'интервью в публичном кейсе', en: 'interviews in the public case study' } }],
    sections: [{ title: { ru: 'Моя работа', en: 'My contribution' }, text: { ru: 'Исследовал потребности B2B- и B2C-клиентов, подготовил CJM, USM и структуру под SEO. Выделил новый сценарий подбора и покупки участков. Помогал арт-директору с web и адаптивами; прототипы переданы в дизайн, сайт выпущен.', en: 'Researched B2B and B2C customer needs and created customer journeys, a user story map and an SEO-aware structure. Identified a new land selection and purchase journey. Supported the art director on web and responsive layouts; the website shipped.' } }],
  },
  {
    id: 'dobuy', company: { ru: 'Hawking Bros', en: 'Hawking Bros' }, title: { ru: 'DoBuy: покупки из Дубая', en: 'DoBuy: shopping from Dubai' }, category: { ru: 'E-commerce · Web / Mobile', en: 'E-commerce · Web / Mobile' }, period: '04.2022 – 06.2022',
    summary: { ru: 'Подключился в середине разработки интернет-магазина товаров из ОАЭ: UI-кит, ключевые экраны и адаптивные версии.', en: 'Joined the development of a UAE goods online store midway through the project: UI kit, key screens and responsive layouts.' },
    images: ['/personal/dobuy.webp'], imageAlt: { ru: 'Дизайн интернет-магазина DoBuy', en: 'DoBuy online store design' },
    metrics: [{ value: '65%+', label: { ru: 'трафика с телефона', en: 'mobile traffic' } }],
    sections: [{ title: { ru: 'Моя работа', en: 'My contribution' }, text: { ru: 'Работал над UI-китом и дизайн-системой, сценариями поиска, сравнения и заказа. Доработал ключевые экраны для мобильных устройств, планшетов и десктопа. Спроектировал около половины адаптивов и 20% web-экранов.', en: 'Worked on the UI kit, design system and search, comparison and ordering journeys. Refined key screens for phones, tablets and desktop. Designed approximately half of the responsive layouts and 20% of web screens.' } }],
  },
]

export const employers = [
  { logo: '/logos/atb.svg', caseId: 'atb', company: { ru: 'Азиатско-Тихоокеанский Банк', en: 'Asia-Pacific Bank' }, period: '2025 – 2026', role: { ru: 'Продуктовый дизайнер · Premium', en: 'Product designer · Premium' } },
  { logo: '/logos/zinda.svg', caseId: 'zinda', company: { ru: 'Aprika / Zinda', en: 'Aprika / Zinda' }, period: '2025', role: { ru: 'Продуктовый дизайнер · B2B-банк', en: 'Product designer · B2B banking' } },
  { logo: '/logos/gazony.svg', caseId: 'gazony', company: { ru: 'Газоны Канады', en: 'Gazony Kanady' }, period: '2024 – 2025', role: { ru: 'Продуктовый дизайнер · B2B', en: 'Product designer · B2B' } },
  { logo: '/logos/x5.png', caseId: 'apelsin', company: { ru: 'X5 Group / «Апельсин»', en: 'X5 Group / Apelsin' }, period: '2024 – 2025', role: { ru: 'Продуктовый дизайнер · Mobile', en: 'Product designer · Mobile' } },
  { logo: '/logos/hawking.svg', caseId: 'guarantees', company: { ru: 'Hawking Bros', en: 'Hawking Bros' }, period: '2022 – 2024', role: { ru: 'Продуктовый дизайнер · CX', en: 'Product designer · CX' } },
]

export const explorations = [
  { src: '/personal/music-island.webp', title: { ru: 'Music Island · Windows', en: 'Music Island · Windows' }, href: 'https://github.com/redheadesign/music-island' },
  { src: '/personal/voice.webp', title: { ru: 'Music Island · Голосовой ввод', en: 'Music Island · Voice input' }, href: 'https://github.com/redheadesign/music-island' },
  { src: '/personal/transfers.webp', title: { ru: 'Трансграничные переводы · Концепт', en: 'Cross-border transfers · Concept' } },
  { src: '/personal/poster.webp', title: { ru: 'Плакат · #FFFFFF', en: 'Poster · #FFFFFF' } },
  { src: '/personal/banner-1.webp', title: { ru: 'Purple Plane · Визуалы для кейсов', en: 'Purple Plane · Case study visuals' } },
  { src: '/personal/banner-2.webp', title: { ru: 'Purple Plane · Визуалы для кейсов', en: 'Purple Plane · Case study visuals' } },
  { src: '/personal/banner-3.webp', title: { ru: 'Purple Plane · Визуалы для кейсов', en: 'Purple Plane · Case study visuals' } },
  { src: '/personal/garden.webp', title: { ru: 'САД · Сайт семейного ресторана', en: 'SAD · Family restaurant website' } },
]
