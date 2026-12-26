import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CodeXml, Download, Mail, MapPin, Phone } from 'lucide-react'
import { profile, workUrl, emailUrl } from './data'

export default function Hero(){
  const quiet = useReducedMotion()
  const reveal = (delay:number) => ({
    initial: quiet ? false as const : { opacity:0, y:18 },
    animate:{ opacity:1, y:0 },
    transition:{ duration:.55, delay }
  })
  return <div className="hero">
    <section aria-label="Introduction" className="wrap intro">
      <div>
        <motion.p {...reveal(0)} className="role">Full-Stack Software Developer</motion.p>
        <motion.h1 {...reveal(.08)}>Shandana<br/><span>Wazir.</span></motion.h1>
        <motion.p {...reveal(.16)} className="summary">I build responsive web applications with Angular and TypeScript, backed by Node.js, NestJS and MongoDB.</motion.p>
        <motion.div {...reveal(.24)} className="actions flex gap-4">
          <a className="btn flex bg-accent text-night hover:bg-ink" href={workUrl}>View Projects <ArrowUpRight size={19}/></a>
          <a className="btn flex border border-ink/25 text-muted hover:border-accent hover:text-accent" href="/assets/Shandana-Wazir-CV.pdf" download="Shandana-Wazir-CV.pdf"><Download size={18}/> Download CV</a>
        </motion.div>
        <motion.div {...reveal(.3)} className="socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><img width="18" height="18" className="invert" src="/tools/github.svg" alt=""/>GitHub <ArrowUpRight size={15}/></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15}/></a>}
          <a href={emailUrl}>Let's Talk <ArrowUpRight size={15}/></a>
        </motion.div>
        <motion.div {...reveal(.32)} className="details flex items-center gap-4 text-muted">
          <MapPin className="text-accent" size={18}/><span className="-ml-2">{profile.location}</span>
          <span className="h-5 border-l border-ink/20"/>
          <a href={'tel:'+profile.phone} aria-label="Call Shandana" className="hover:text-accent p-2"><Phone size={18}/></a>
          <a href={emailUrl} aria-label="Email Shandana" className="hover:text-accent p-2"><Mail size={19}/></a>
        </motion.div>
      </div>
      <motion.div className="portrait" {...reveal(.12)}>
        <div className="photo"><img src="./hero.jpg" alt="Developer working on a laptop surrounded by glowing code" width="736" height="736"/></div>
        <span className="spark top-[9%] right-[9%]" aria-hidden="true"/>
        <span className="spark bottom-[12%] left-[6%]" aria-hidden="true"/>
        <div className="badge" aria-hidden="true"><CodeXml size="54%"/></div>
      </motion.div>
    </section>
  </div>
}

