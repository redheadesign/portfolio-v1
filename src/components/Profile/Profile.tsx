import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { t, useLang } from '@/lib/i18n'
import styles from './Profile.module.css'
export function Profile() {
 const { lang } = useLang()
 const [motion,setMotion]=useState(false)
 const [ready,setReady]=useState(false)
 useEffect(()=>{const query=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setMotion(!query.matches);update();query.addEventListener('change',update);return()=>query.removeEventListener('change',update)},[])
 return <section className={styles.section}>
  <div className={styles.hero}>
   <img className={styles.video} src="/personal/portrait-black.png" alt={t(profile.name,lang)} fetchPriority="high" width="1299" height="1211" />
   {motion && <video className={styles.video} style={{opacity:ready?1:0}} src="/personal/portrait-loop.mp4" poster="/personal/portrait-black.png" autoPlay muted playsInline loop preload="metadata" aria-hidden="true" onCanPlay={()=>setReady(true)} onError={()=>setReady(false)} />}
   <div className={styles.videoGradients} aria-hidden />
  </div>
  <div className={styles.intro}>
   <div className={styles.identity}><h1 className={styles.name}>{t(profile.name,lang)}</h1><p className={styles.age}>{t(profile.age,lang)}</p></div>
   <div className={styles.description}><p className={styles.introText}>{t(profile.bio.lead,lang)}</p><p className={styles.tokenLine}>{t(profile.bio.token,lang)}</p></div>
  </div>
 </section>
}
