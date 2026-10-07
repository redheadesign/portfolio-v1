import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LanguageProvider, getInitialLanguage } from '@/lib/i18n'
import App from './App'
import './index.css'
import './tailwind.css'
document.documentElement.lang = getInitialLanguage()
createRoot(document.getElementById('root')!).render(<StrictMode><LanguageProvider><App /></LanguageProvider></StrictMode>)
