import { ArrowUpRight, CodeXml, Globe, Star } from 'lucide-react'
import { Reveal } from './Profile'
import { services, featured } from './workData'
import { projects } from './data'
import './work.css'

export function Services(){
  return <section id="services" className="chapter" aria-labelledby="services-title">
    <div className="wrap">
      <p className="role">03 / Services</p>
      <h2 id="services-title">How I can <em>help.</em></h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">
        {services.map(({title,icon:Icon,text},i)=><Reveal key={title} delay={i*.06}>
          <article className="service work-card">
            <div className="flex justify-between items-center"><Icon size={32} strokeWidth={1.5} className="text-accent"/><span className="font-mono text-muted">0{i+1}</span></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>
}

function ProjectCard({item}:{item:typeof featured[number]}){
  const original = item.image==='jhagra' && projects.find(p=>p.name==='Jhagra Construction')?.url
  return <article className={'work-card project '+(item.client?'client':'')}>
    <div className="shot"><img src={'./'+item.image+'.jpg'} width="1366" height="820" alt={item.name+' homepage'}/></div>
    <div className="project-body">
      <span className="client-label">{item.client && <><Star size={15} fill="currentColor"/> Client Project · </>}{item.category}</span>
      <h3>{item.name}</h3>
      <p>{item.text}</p>
      <ul className="flex flex-wrap gap-2 my-5">{item.stack.map(tag=><li key={tag}>{tag}</li>)}</ul>
      <div className="project-links">
        {item.demo ? <a href={item.demo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={17}/></a> : <a href={"./"+item.image+".jpg"} target="_blank" rel="noopener noreferrer">View screenshot <ArrowUpRight size={17}/></a>}
        <a href={'https://github.com/Shandana-Wazir/'+item.repo} target="_blank" rel="noopener noreferrer"><CodeXml size={18}/> GitHub</a>
        {original && <a href={original} target="_blank" rel="noopener noreferrer"><Globe size={16}/> Company Site</a>}
      </div>
    </div>
  </article>
}

export function Projects(){
  return <section id="projects" className="chapter" aria-labelledby="projects-title">
    <div className="wrap">
      <p className="role">04 / Portfolio</p>
      <h2 id="projects-title">Featured <em>projects.</em></h2>
      <div className="grid md:grid-cols-2 gap-7 mt-10">
        {featured.map((item,i)=><Reveal key={item.repo} delay={i%2*.08}><ProjectCard item={item}/></Reveal>)}
      </div>
    </div>
  </section>
}
