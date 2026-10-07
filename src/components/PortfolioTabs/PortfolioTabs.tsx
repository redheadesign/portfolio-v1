import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, LockSimple, ImageSquare, DownloadSimple, EnvelopeSimple, TelegramLogo, GithubLogo, Check } from '@phosphor-icons/react'
import { t, useLang } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { projects, employers, explorations, type Project } from '@/data/portfolio'
import styles from './PortfolioContent.module.css'

export type PortfolioTab = 'home' | 'work' | 'explorations' | 'tools' | 'about'
export type PortfolioContentTab = Exclude<PortfolioTab,'home'>

function ProjectMedia({ project, index = 0 }: { project: Project; index?: number }) {
 const { lang } = useLang()
 const [failed,setFailed] = useState(false)
 const src = project.images[index]
 return src && !failed ? <img className={styles.projectImage} src={src} alt={t(project.imageAlt,lang)} loading="lazy" onError={() => setFailed(true)} /> : <div className={styles.placeholder}>
  {project.id === 'atb' ? <LockSimple size={28} weight="light" /> : <ImageSquare size={28} weight="light" />}
  <p>{project.placeholder ? t(project.placeholder,lang) : lang === 'ru' ? 'Изображение пока недоступно' : 'Image currently unavailable'}</p>
  <span>{t(project.company,lang)} · {t(project.category,lang)}</span>
 </div>
}

export function ToolCard({ compact = false }: { compact?: boolean }) {
 const { lang } = useLang()
 return <a className={styles.toolCard} href="/dresser" aria-label={lang === 'ru' ? 'Открыть Dresser Studio, редактор мокапов' : 'Open Dresser Studio, the mockup editor'}>
  <div className={styles.toolTop}><span className={styles.toolIcon}><img src="/logos/dresser.svg" alt="" width="26" height="26" /></span><span className={styles.toolKicker}>{lang === 'ru' ? 'Мой инструмент' : 'My tool'}</span><ArrowUpRight className={styles.arrow} size={20} /></div>
  <div className={styles.toolCopy}><h2>Dresser Studio</h2><p>{lang === 'ru' ? 'Скриншот превращается в готовый мокап. Рамки устройств, фоны и рецепты для AI-агентов.' : 'Turn a screenshot into a finished mockup. Device frames, backgrounds and recipes for AI agents.'}</p></div>
  {!compact && <img className={styles.toolPreview} src="/personal/dresser.png" alt={lang === 'ru' ? 'Dresser Studio — редактор мокапов' : 'Dresser Studio — mockup editor'} loading="lazy" />}
  <div className={styles.toolBottom}><span>{lang === 'ru' ? 'Открыть редактор' : 'Open editor'} <ArrowUpRight size={14} /></span><span>redheadesign.ru/dresser</span></div>
 </a>
}

export function ExperienceList() {
 const { lang } = useLang()
 return <section className={styles.experience}><div className={styles.sectionHead}><h2>{lang === 'ru' ? 'Опыт работы' : 'Work experience'}</h2><a href="#work">{lang === 'ru' ? 'Кейсы' : 'Case studies'} <ArrowUpRight size={14} /></a></div><div className={styles.jobs}>{employers.map(job => <a className={styles.job} href={'#case/'+job.caseId} key={job.company.en}><img className={styles.companyLogo} src={job.logo} alt="" width="42" height="42" /><div><h3>{t(job.company,lang)}</h3><p>{t(job.role,lang)}</p></div><span>{job.period}</span></a>)}</div></section>
}

export function FeaturedWork() {
 const { lang } = useLang()
 return <section className={styles.featured}><div className={styles.sectionHead}><h2>{lang === 'ru' ? 'Выбранные кейсы' : 'Selected case studies'}</h2><a href="#work">{lang === 'ru' ? 'Все кейсы' : 'All case studies'} <ArrowUpRight size={14} /></a></div><div className={styles.featuredGrid}>{projects.filter(p=>['zinda','apelsin'].includes(p.id)).map(p=><a href={'#case/'+p.id} className={styles.featuredCard} key={p.id}><div className={styles.featuredImage}><ProjectMedia project={p}/></div><div className={styles.featuredCopy}><span>{t(p.company,lang)}</span><h3>{t(p.title,lang)}</h3><p><strong>{p.metrics[0].value}</strong> {t(p.metrics[0].label,lang)} <ArrowUpRight size={15}/></p></div></a>)}</div></section>
}

function WorkList() {
 const { lang } = useLang()
 return <div className={styles.workList}><div className={styles.pageIntro}><h1>{lang === 'ru' ? 'Кейсы' : 'Case studies'}</h1><p>{lang === 'ru' ? 'Контекст, решения и результаты моей работы.' : 'The context, decisions and outcomes behind my work.'}</p></div>{projects.map(project => <a className={styles.projectCard} href={'#case/'+project.id} key={project.id}><div className={styles.projectCover}><ProjectMedia project={project} /></div><div className={styles.projectMeta}><div><span className={styles.eyebrow}>{t(project.company,lang)} · {project.period}</span><h2>{t(project.title,lang)}</h2><p>{t(project.summary,lang)}</p></div><ArrowUpRight className={styles.arrow} size={21} /></div><div className={styles.projectTags}>{project.metrics.slice(0,2).map(metric => <span key={metric.value}><strong>{metric.value}</strong> {t(metric.label,lang)}</span>)}</div></a>)}</div>
}

export function CaseView({ project }: { project: Project }) {
 const { lang } = useLang()
 return <main className={styles.casePage}><a className={styles.backLink} href="#work">{lang === 'ru' ? '← Все кейсы' : '← All case studies'}</a><header className={styles.caseHeader}><p className={styles.eyebrow}>{t(project.company,lang)} · {project.period}</p><h1>{t(project.title,lang)}</h1><p>{t(project.summary,lang)}</p><span className={styles.eyebrow}>{t(project.category,lang)}</span></header><div className={styles.caseCover}><ProjectMedia project={project} /></div><div className={styles.metrics}>{project.metrics.map(metric => <div key={metric.value}><strong>{metric.value}</strong><span>{t(metric.label,lang)}</span></div>)}</div>{project.sections.map((section,i) => <section className={styles.caseSection} key={section.title.en}><div className={styles.sectionNumber}>{String(i+1).padStart(2,'0')}</div><div><h2>{t(section.title,lang)}</h2><p>{t(section.text,lang)}</p></div>{project.images[i+1] && <figure className={styles.caseFigure}><ProjectMedia project={project} index={i+1} /><figcaption>{t(project.imageAlt,lang)}</figcaption></figure>}</section>)}<footer className={styles.caseFooter}><p>{lang === 'ru' ? 'Обсудим продукт или вашу задачу?' : 'Let’s talk about your product or challenge.'}</p><a href={profile.telegram} target="_blank" rel="noreferrer">Telegram <ArrowUpRight size={16} /></a></footer></main>
}

function Gallery() {
 const { lang } = useLang()
 const [selected,setSelected] = useState<number | null>(null)
 const dialog = useRef<HTMLDialogElement>(null)
 useEffect(() => { if(selected !== null) dialog.current?.showModal() },[selected])
 const close = () => { dialog.current?.close(); setSelected(null) }
 return <><div className={styles.pageIntro}><h1>{lang === 'ru' ? 'Работы и эксперименты' : 'Work and experiments'}</h1><p>{lang === 'ru' ? 'Интерфейсы, визуалы и собственные продукты.' : 'Interfaces, visuals and products of my own.'}</p></div><div className={styles.gallery}>{explorations.map((item,i) => <figure key={item.src}><button type="button" className={styles.galleryButton} onClick={() => setSelected(i)} aria-label={(lang === 'ru' ? 'Увеличить: ' : 'Enlarge: ')+t(item.title,lang)}><img src={item.src} alt={t(item.title,lang)} loading="lazy" /></button><figcaption>{t(item.title,lang)}{item.href && <a href={item.href} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubLogo size={16} /></a>}</figcaption></figure>)}</div><dialog ref={dialog} className={styles.lightbox} onCancel={() => setSelected(null)} onClose={() => setSelected(null)} onClick={e => {if(e.target === e.currentTarget) close()}} aria-label={lang === 'ru' ? 'Просмотр работы' : 'Work preview'}>{selected !== null && <><button className={styles.closeButton} onClick={close}>{lang === 'ru' ? 'Закрыть' : 'Close'}</button><img src={explorations[selected].src} alt={t(explorations[selected].title,lang)} /><p>{t(explorations[selected].title,lang)}</p></>}</dialog></>
}

function About() {
 const { lang } = useLang()
 const [copied,setCopied] = useState(false)
 const [copyFailed,setCopyFailed] = useState(false)
 const copy = async () => {try{await navigator.clipboard.writeText(profile.email); setCopied(true); setCopyFailed(false);window.setTimeout(() => setCopied(false),2400)}catch{setCopyFailed(true)}}
 return <div className={styles.about}><div className={styles.aboutPortrait}><img src="/personal/portrait-black.png" alt={t(profile.name,lang)} /></div><div className={styles.pageIntro}><h1>{lang === 'ru' ? 'Федор Светлов' : 'Fedor Svetlov'}</h1><p>{lang === 'ru' ? 'Продуктовый дизайнер · Москва · 4+ года опыта' : 'Product designer · Moscow · 4+ years of experience'}</p></div><div className={styles.aboutCopy}><p>{lang === 'ru' ? 'Проектирую цифровые продукты в финтехе, B2B и e-commerce. Разбираюсь в задаче, исследую пользователей, выстраиваю сценарии и довожу интерфейс до реализации вместе с командой.' : 'I design digital products in fintech, B2B and e-commerce. I study the problem, research user needs, map journeys and take interfaces through to implementation with the team.'}</p><p>{lang === 'ru' ? 'Работал над мобильным банком АТБ и направлением Premium, B2B-банком Zinda, приложением «Апельсин» и каталогом «Газоны Канады». В Hawking Bros занимался продуктовым дизайном и CX-исследованиями: Сбер, Мир детства, SWS Group, банковские гарантии и DoBuy.' : 'Worked on Asia-Pacific Bank’s mobile and Premium experiences, Zinda’s B2B bank, Apelsin and the Gazony Kanady catalog. At Hawking Bros, worked on product design and CX research for Sber, Mir Detstva, SWS Group, bank guarantees and DoBuy.'}</p><p>{lang === 'ru' ? 'AI встроен в мой рабочий процесс: поиск компонентов дизайн-системы, бенчмарки, быстрые прототипы и проверка анимаций в HTML/React. Развиваю собственные инструменты, в том числе Dresser Studio и Music Island.' : 'AI is part of my workflow: design system component search, benchmarks, fast prototypes and motion studies in HTML/React. I also develop my own tools, including Dresser Studio and Music Island.'}</p></div><section className={styles.contact}><h2>{lang === 'ru' ? 'Связаться' : 'Get in touch'}</h2><div className={styles.contactLinks}><a href={profile.telegram} target="_blank" rel="noreferrer"><TelegramLogo size={18} /> Telegram <ArrowUpRight size={14} /></a><a href={'mailto:'+profile.email}><EnvelopeSimple size={18} /> Email <ArrowUpRight size={14} /></a><a href="https://github.com/redheadesign" target="_blank" rel="noreferrer"><GithubLogo size={18} /> GitHub <ArrowUpRight size={14} /></a><a href="/personal/Fedor-Svetlov-CV-RU.pdf" download="Fedor-Svetlov-CV-RU.pdf"><DownloadSimple size={18} /> {lang === 'ru' ? 'Резюме · PDF' : 'CV · PDF in Russian'}</a></div><button className={styles.copyEmail} onClick={copy}>{copied ? <Check size={16} /> : null}{copied ? (lang === 'ru' ? 'Email скопирован' : 'Email copied') : profile.email}</button><p className={styles.copyStatus} role="status">{copyFailed ? (lang === 'ru' ? 'Не удалось скопировать. Напишите через ссылку Email.' : 'Could not copy. Use the Email link to write to me.') : copied ? (lang === 'ru' ? 'Адрес скопирован в буфер обмена' : 'Address copied to clipboard') : ''}</p></section><div className={styles.aboutFacts}><p>{lang === 'ru' ? 'Образование' : 'Education'}<span>{lang === 'ru' ? 'Владимирский государственный университет · 2023' : 'Vladimir State University · 2023'}</span></p><p>{lang === 'ru' ? 'Английский' : 'English'}<span>B2</span></p></div></div>
}

export function PortfolioTabs({ activeTab }: {activeTab:PortfolioContentTab}) {
 const { lang } = useLang()
 return <main className={styles.content} id={'panel-'+activeTab} role="tabpanel" aria-labelledby={'tab-'+activeTab} key={activeTab}>
  {activeTab === 'work' && <WorkList />}
  {activeTab === 'explorations' && <Gallery />}
  {activeTab === 'tools' && <><div className={styles.pageIntro}><h1>{lang === 'ru' ? 'Инструменты' : 'Tools'}</h1><p>{lang === 'ru' ? 'То, что собираю для своей работы и делюсь с другими дизайнерами.' : 'Tools I build for my work and share with other designers.'}</p></div><ToolCard /><div className={styles.toolDetails}><div><h2>{lang === 'ru' ? 'От исходника к мокапу' : 'From source to mockup'}</h2><p>{lang === 'ru' ? 'Загрузите скриншот или запись, выберите рамку устройства, настройте фон и скачайте результат. Изображения обрабатываются в браузере.' : 'Upload a screenshot or recording, choose a device frame, adjust the background and download the result. Images are processed in the browser.'}</p></div><div><h2>{lang === 'ru' ? 'Для дизайнеров и агентов' : 'For designers and agents'}</h2><p>{lang === 'ru' ? '93 варианта рамок, браузерная рамка, режим без рамки, 100 фотофонов, видео, mesh и прозрачность. JSON-рецепты и MCP помогают повторять композиции.' : '93 device frames, browser and frameless modes, 100 photo backgrounds, video, mesh and transparency. JSON recipes and MCP make compositions repeatable.'}</p></div></div></>}
  {activeTab === 'about' && <About />}
 </main>
}
