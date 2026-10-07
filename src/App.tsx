import { useEffect, useState } from 'react'
import { Profile } from '@/components/Profile/Profile'
import { PortfolioHeader } from '@/components/PortfolioHeader/PortfolioHeader'
import { PortfolioTabs, ToolCard, CaseView, ExperienceList, FeaturedWork, type PortfolioTab } from '@/components/PortfolioTabs/PortfolioTabs'
import { DockBar } from '@/components/DockBar/DockBar'
import { ScrollBar } from '@/components/ScrollBar/ScrollBar'
import { projects } from '@/data/portfolio'
import { useLang } from '@/lib/i18n'
import styles from './App.module.css'

function App() {
  const { lang } = useLang()
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => { const onHash = () => { setHash(window.location.hash); window.scrollTo({ top: 0, behavior: 'instant' }) }; window.addEventListener('hashchange', onHash); return () => window.removeEventListener('hashchange', onHash) }, [])
  const caseId = hash.startsWith('#case/') ? hash.slice(6) : ''
  const project = projects.find(p => p.id === caseId)
  const rawTab = hash.slice(1)
  const active: PortfolioTab = ['work','explorations','tools','about'].includes(rawTab) ? rawTab as PortfolioTab : 'home'
  const showTab = (tab: PortfolioTab) => { window.location.hash = tab }
  useEffect(() => { document.title = project ? (lang === 'ru' ? project.title.ru : project.title.en) + ' · redheadesign' : (lang === 'ru' ? 'Федор Светлов · Продуктовый дизайнер' : 'Fedor Svetlov · Product designer') }, [project, lang])
  return <>
    <PortfolioHeader activeTab={project ? 'work' : active} onTabChange={showTab} />
    <div id="top" className={styles.page}>
      {project ? <CaseView project={project} /> : active === 'home' ? <main id="panel-home" role="tabpanel" aria-labelledby="tab-home" className={styles.homeScreen}>
        <Profile />
        <ExperienceList />
        <FeaturedWork />
        <div className={styles.productActivity}><ToolCard compact /></div>
      </main> : <PortfolioTabs activeTab={active} />}
    </div>
    <DockBar showBack={Boolean(project)} onBack={() => showTab('work')} onContact={() => showTab('about')} />
    <ScrollBar />
  </>
}
export default App
