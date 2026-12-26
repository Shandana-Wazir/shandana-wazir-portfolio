import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import './profile.css'

export function Reveal({children, delay=0}: {children: ReactNode; delay?: number}) {
  const reduced = useReducedMotion()
  return <motion.div initial={reduced ? false : {opacity:0,y:18}}
    whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.1}}
    transition={{duration:0.5,delay,ease:'easeOut'}}>{children}</motion.div>
}

function StackArt(){
  return <svg className="stack" viewBox="0 0 460 380" aria-hidden="true">
    <defs>
      <linearGradient id="layer" x2="1" y2="1">
        <stop stopColor="var(--color-violet)"/><stop offset=".48" stopColor="var(--color-panel)"/><stop offset="1" stopColor="var(--color-night)"/>
      </linearGradient>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="8" r="1" fill="var(--color-accent)" opacity=".25"/>
      </pattern>
    </defs>
    <rect width="460" height="380" fill="url(#dots)"/>
    <g stroke="var(--color-accent)" fill="none">
      <ellipse cx="230" cy="233" rx="216" ry="108" opacity=".32"/>
      <path d="M86 112v140M374 112v140M230 184v142" strokeDasharray="4 6" opacity=".7"/>
      {[2,1,0].map(i=><g key={i} transform={'translate(230 '+(112+i*70)+')'} opacity={1-i*.18}>
        <rect transform="scale(1 .5) rotate(45)" x="-108" y="-108" width="216" height="216" rx="16" fill="url(#layer)" strokeWidth="2"/>
        <path d="M-142 6 -8 73 Q0 77 8 73 L142 6" opacity=".55"/>
      </g>)}
      <path d="M207 99l-27 13 27 13m46-26 27 13-27 13m-12-33-22 40" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      {[[49,174],[411,292],[230,325]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="var(--color-accent)"/>)}
    </g>
  </svg>
}

export function About(){
  return <section id="about" className="chapter" aria-labelledby="about-title">
    <div className="wrap about-grid">
      <Reveal><StackArt/></Reveal>
      <Reveal>
        <p className="role">01 / About me</p>
        <h2 id="about-title">Behind the <em>code.</em></h2>
        <p>I'm Shandana Wazir, a full-stack software developer based in Peshawar, Pakistan. I work with clients to understand how their teams use a website, then build the interfaces, RESTful APIs and databases that support that work.</p>
        <p>At <strong>Quantum Web Innovation</strong>, I’ve built responsive interfaces and connected them to databases and third-party services. I also handle cloud deployment, fix bugs and improve performance after launch.</p>
        <a className="inline-flex items-center gap-3 text-accent font-semibold mt-6 py-2 hover:underline underline-offset-8" href="#skills">Explore my skills <ArrowDown size={18}/></a>
      </Reveal>
    </div>
  </section>
}

type Item = readonly [id:string,name:string,purpose:string,category:string,learning?:boolean]
const skills: Item[] = [
  ['html5','HTML5','Page structure','Frontend'],
  ['css3','CSS3','Responsive layouts','Frontend'],
  ['javascript','JavaScript','Interactivity','Frontend'],
  ['typescript','TypeScript','Static typing','Frontend'],
  ['angular','Angular','Web applications','Frontend'],
  ['layout','Flexbox & CSS Grid','Page layouts','Frontend'],
  ['react','React','UI components','Frontend'],
  ['tailwindcss','Tailwind CSS','Utility styling','Frontend'],
  ['nodejs','Node.js','Server runtime','Backend'],
  ['nestjs','NestJS','Backend services','Backend'],
  ['api','RESTful APIs','Service integration','Backend'],
  ['express','Express.js','API routing','Backend'],
  ['mongodb','MongoDB','Document storage','Database'],
  ['mysql','MySQL','Relational storage','Database'],
  ['schema','Database Design','Data modeling','Database'],
]

const workflow: Item[] = [
  ['codex','OpenAI Codex','AI-assisted development','Development Tools'],
  ['npm','npm','Package management','Development Tools'],
  ['git','Git','Version control','Development Tools'],
  ['github','GitHub','Code collaboration','Development Tools'],
  ['gitlab','GitLab','Source control','Development Tools'],
  ['vscode','Visual Studio Code','Code editing','Development Tools'],
  ['postman','Postman','API testing','Development Tools'],
  ['vercel','Vercel','Web hosting','Deployment'],
  ['netlify','Netlify','Site deployment','Deployment'],
  ['render','Render','Cloud hosting','Deployment'],
  ['firebase','Firebase','Backend services','Deployment',true],
  ['docker','Docker','Containerization','Development Tools',true],
]

export function Skills(){
  return <section id="skills" className="chapter" aria-labelledby="skills-title">
    <div className="wrap">
      <Reveal><p className="role">02 / Technical skills</p>
        <h2 id="skills-title">Full-stack <em>development.</em></h2></Reveal>
      <Showcase items={skills} id="skill-grid" label="skills"/>
    </div>
  </section>
}

export function Tools(){
  return <section id="tools" className="chapter" aria-labelledby="tools-title">
    <div className="wrap">
      <Reveal>
        <p className="role">Development workflow</p>
        <h2 id="tools-title">The Tools Behind <em>the Work</em></h2>
        <p>Great digital experiences are built with the right tools, thoughtful workflows, and continuous learning.</p>
      </Reveal>
      <Showcase items={workflow} id="tool-grid" label="tools"/>
    </div>
  </section>
}

function Showcase({items,id,label}:{items:Item[],id:string,label:string}){
  const all = label==='tools'?'All Tools':'All Skills'
  const categories = [all,...new Set(items.map(item=>item[3]))]
  const [active,setActive] = useState(all)
  const reduced = useReducedMotion()
  const visible = items.filter(item=>active===all || item[3]===active)
  return <>
      <div className="tool-filters" role="group" aria-label={'Filter '+label}>
        {categories.map(category=><button key={category} type="button"
          aria-pressed={category===active} aria-controls={id}
          onClick={()=>setActive(category)}>{category}</button>)}
      </div>
      <span role="status" className="sr-only">{active}, {visible.length} {visible.length===1?label.slice(0,-1):label}</span>
      <div className="tool-grid" id={id} key={active}>
        {visible.map(([id,name,purpose,,learning],index)=>
          <motion.article key={id} className="tool-card"
            initial={reduced ? false : {opacity:0,y:14}}
            whileInView={{opacity:1,y:0}} viewport={{once:true}}
            transition={{duration:reduced?0:.4,delay:reduced?0:(index%8)*.045,ease:'easeOut'}}>
            <img src={'/tools/'+id+'.svg'} width="44" height="44" alt=""
              className={['github','express','vercel','render','npm'].includes(id)?'brightness-0 invert':''}/>
            <div><h3>{name}</h3><span>{purpose}</span>
              {learning && <small>Currently learning</small>}
            </div>
          </motion.article>)}
      </div>
  </>
}
