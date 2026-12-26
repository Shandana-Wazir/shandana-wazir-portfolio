import { useState, type FormEvent } from 'react'
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { emailUrl, profile } from './data'
import { Reveal } from './Profile'
import './contact.css'


const fields = [
  ['name','Your name',100], ['email','Email address',254],
  ['subject','Subject',160], ['message','Message',4000]
] as const

function ContactForm(){
  const [errors,setErrors]=useState<Record<string,string>>({})
  const [status,setStatus]=useState<'idle'|'sending'|'accepted'|'activation'|'failed'>('idle')
  const sending=status==='sending'
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    if(sending) return
    const form=event.currentTarget
    const data=new FormData(form)
    const issues:Record<string,string>={}
    for(const [key,,limit] of fields){
      const value=String(data.get(key)??'').trim()
      if(!value) issues[key]='Please fill in this field.'
      else if(value.length>limit) issues[key]='Please shorten this field.'
      else if(key==='email' && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || !form.querySelector<HTMLInputElement>('#email')?.validity.valid))
        issues[key]='Enter a valid email address.'
      data.set(key,value)
    }
    setErrors(issues)
    const first=Object.keys(issues)[0]
    if(first){
      setStatus('idle')
      document.getElementById(first)?.focus()
      return
    }
    setStatus('sending')
    try{
      const response=await fetch(form.action,{
        method:form.method,body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)
      })
      const result=await response.json()
      if(/activat|verif(?:y|ication of) (?:your |the )?(?:email|form)|confirm your (email|form)/i.test(String(result?.message))){
        setStatus('activation')
        return
      }
      if(!response.ok || ![true,'true'].includes(result?.success)) throw Error()
      form.reset()
      setStatus('accepted')
    }catch{
      setStatus('failed')
    }
  }
  return <form action={"https://formsubmit.co/ajax/"+profile.email} method="post" aria-busy={sending} className="message-form" noValidate onSubmit={submit} aria-label="Send a message">
    {fields.map(([key,label,limit])=>{
      const props={
        id:key,name:key,required:true,maxLength:limit,readOnly:sending,
        'aria-invalid':!!errors[key],'aria-describedby':errors[key]?key+'-error':undefined,
        onChange:()=>{setErrors(prev=>({...prev,[key]:''}));setStatus('idle')}
      }
      return <div key={key} className={key==='subject'||key==='message'?'col-span-full':''}>
        <label htmlFor={key}>{label}</label>
        {key==='message'?<textarea {...props} rows={5} placeholder="Tell me about your project…"/>:
          <input {...props} type={key==='email'?'email':'text'} autoComplete={key==='subject'?'off':key}/>}
        {errors[key] && <span className="text-sm text-red-300" id={key+'-error'}>{errors[key]}</span>}
      </div>
    })}
    <button className="btn flex bg-accent text-night col-span-full cursor-pointer disabled:opacity-70" disabled={sending}>
      {sending?'Sending…':'Send Message'} <Send size={18}/>
    </button>
    <div className="col-span-full empty:hidden text-sm" role="status">
      {sending && <span className="sr-only">Sending your message…</span>}
      {status==='accepted' && 'FormSubmit accepted your submission. Email delivery is not confirmed.'}
      {status==='activation' && <>This form needs verification. Please <a className="underline" href={emailUrl}>email me directly</a>.</>}
      {status==='failed' && <>We couldn’t confirm your submission. Your message is still here. Try again or <a className="underline" href={emailUrl}>email me directly</a>.</>}
    </div>
  </form>
}

export function Contact(){
  return <section className="chapter" id="contact" aria-labelledby="contact-title">
    <div className="wrap contact-layout">
      <Reveal>
        <p className="role">07 / Contact</p>
        <h2 id="contact-title">Let’s build<br/><em>something together.</em></h2>
        <p>Have a project in mind? Tell me what you’re working on and how I can help.</p>
        <address className="mt-8 grid gap-2 not-italic">
          <a href={emailUrl}><Mail/>{profile.email}</a>
          <a href={'tel:'+profile.phone}><Phone/>+92 332-5832439</a>
          <a href={'https://wa.me/'+profile.phone.slice(1)} target="_blank" rel="noopener noreferrer"><MessageCircle/>Chat on WhatsApp <ArrowUpRight/></a>
          <span><MapPin/>{profile.location}</span>
        </address>
      </Reveal>
      <Reveal delay={.08}><ContactForm/></Reveal>
    </div>
  </section>
}

export function Footer(){
  return <footer className="border-t border-ink/10">
    <div className="wrap flex flex-wrap justify-between items-center gap-6 py-8 text-sm text-muted">
      <div className="flex items-center gap-4"><img width="44" height="29" src="./mark.svg" alt=""/>© {new Date().getFullYear()} {profile.name}</div>
      <div className="flex flex-wrap gap-x-6">
        <a href="#projects">Projects</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16}/></a>
        <a href="#home">Back to top <ArrowUp size={16}/></a>
      </div>
    </div>
  </footer>
}


