import { CodeXml, ArrowUpRight, BriefcaseBusiness, GraduationCap, Handshake } from 'lucide-react'
import { Reveal } from './Profile'
import { featured } from './workData'
import './journey.css'

type Entry = {
  category: 'Higher education' | 'Additional training' | 'Certification' | 'Client project' | 'Agency work' | 'Software Development Intern' | 'Professional work'
  title: string
  detail?: string
  dates?: string
  status?: string
  url?: string
}

// Only publish qualifications once confirmed by Shandana.
const education: Entry[] = [
  {
    category: 'Higher education',
    title: "Master's Degree",
    detail: 'University of Peshawar',
    dates: '2025',
    status: 'In Progress',
  },
  {
    category: 'Additional training',
    title: 'Web Development',
    dates: 'Apr 2024 – Dec 2025',
    detail: 'At Saylani Mass IT Training (SMIT) in Peshawar, I built responsive websites and practiced connecting frontend interfaces to APIs and databases.',
  },
]
const client = featured.find(project => project.image === 'help')!
const experience: Entry[] = [
  {
    category: 'Client project',
    title: client.name,
    detail: 'I built a bilingual website for a logistics client. Visitors can compare warehousing services and request quotes, while the team can manage inquiries through an admin dashboard.',
    url: client.demo,
  },
  {
    category: 'Professional work',
    title: 'Quantum Web Innovation',
    detail: 'I built and deployed client websites and web applications, working on both the user interface and backend services.',
  },
  {
    category: 'Software Development Intern',
    title: 'CodeAlpha Software Development & IT Company',
    dates: 'Apr 2024 – Dec 2024',
    detail: 'I wrote and debugged code alongside experienced developers and worked with the team to resolve programming issues.',
  },
  {
    category: 'Software Development Intern',
    title: 'Hi Sky Tech Software Development & IT Company',
    dates: 'Jan 2022 – Sep 2023',
    detail: 'I contributed to web projects, followed the team’s development workflow and discussed technical issues with colleagues.',
  },
]

function Timeline({entries,academic=false}:{entries:Entry[];academic?:boolean}){
  return <ol className="timeline">
    {entries.map((entry,i)=>{
      const Icon = academic ? (entry.category==='Additional training' ? CodeXml : GraduationCap) : entry.category==='Client project' ? Handshake : BriefcaseBusiness
      return <li key={entry.title}>
        <Reveal delay={i*.07}>
          <article className="milestone">
            <span className="marker"><Icon size={22} aria-hidden="true"/></span>
            <div className="flex flex-wrap gap-2 justify-between">
              <span className="text-accent text-xs font-semibold uppercase tracking-[.14em]">{entry.category}</span>
              {entry.dates && <span className="text-muted text-sm">{entry.dates}</span>}
            </div>
            <h3>{entry.title}</h3>
            {entry.detail && <p>{entry.detail}</p>}
            {entry.status && <span className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-full text-sm font-medium text-accent bg-accent/10 border border-accent/30"><span className="size-2 rounded-full bg-accent"/>{entry.status}</span>}
            {entry.url && <a className="inline-flex gap-2 items-center mt-5 text-accent font-semibold hover:underline underline-offset-4" href={entry.url} target="_blank" rel="noopener noreferrer">
              {academic?'View credential':'View client website'} <ArrowUpRight size={17}/>
            </a>}
          </article>
        </Reveal>
      </li>
    })}
  </ol>
}

export function Journey(){
  return <div id="journey">
    {education.length>0 && <section id="education" className="chapter" aria-labelledby="education-title">
      <div className="wrap journey-grid">
        <div><p className="role">05 / Journey</p><h2 id="education-title">Education<em>.</em></h2></div>
        <Timeline entries={education} academic/>
      </div>
    </section>}
    <section id="experience" className="chapter" aria-labelledby="experience-title">
      <div className="wrap journey-grid">
        <div><p className="role">{education.length?'06':'05'} / Journey</p>
          <h2 id="experience-title">Professional <em>experience.</em></h2>
        </div>
        <Timeline entries={experience}/>
      </div>
    </section>
  </div>
}
