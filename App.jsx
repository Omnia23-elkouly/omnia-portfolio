import { useState } from 'react'
import { Mail, Copy, Menu, X, MapPin, GraduationCap, FolderGit2 } from 'lucide-react'
import { profile, projects, skills, education } from './data'
import { Section, Project, wrap } from './components'
import Visual from './Visual'

const primary = 'flow inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-ink hover:brightness-110 hover:-translate-y-0.5'
const secondary = 'glass inline-flex items-center justify-center gap-2 !rounded-full px-7 py-3.5 font-semibold hover:border-cyan'
const links = ['Projects', 'About', 'Skills', 'Education', 'Contact']

export default function App() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('vision')
  const [status, setStatus] = useState('Copy email')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email copied')
    } catch {
      setStatus('Copy failed, select the address')
    }
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-ink focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-10 border-b border-white/5 bg-ink/80 backdrop-blur-xl">
        <nav aria-label="Main" className={`${wrap} flex flex-wrap items-center justify-between py-4`}>
          <a href="#main" className="font-display font-semibold">Omnia Elkhouly</a>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
          <ul id="menu" className={`${open ? 'flex' : 'hidden'} w-full flex-col pt-3 text-mist md:flex md:w-auto md:flex-row md:gap-8 md:pt-0 md:text-sm`}>
            {links.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2 hover:text-cyan md:py-0">{l}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <div className="bg-[radial-gradient(ellipse_at_85%_10%,#8b7cf62e,transparent_55%),radial-gradient(ellipse_at_0%_90%,#4c8dff24,transparent_50%)]">
          <div className={`${wrap} rise py-14 sm:py-24`}>
            <p className="font-display text-[clamp(2.4rem,8vw,6.25rem)] font-semibold leading-[1.02] tracking-tighter">{profile.name}</p>
            <div className="flow mt-6 h-1 w-28 rounded-full" />
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="text-cyan">Junior AI Engineer | Computer Science &amp; Artificial Intelligence Graduate</p>
                <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">Building Intelligent Solutions with AI.</h1>
                <p className="mt-4 max-w-lg text-lg text-mist">I build with machine learning, deep learning, computer vision and NLP, from model training to working applications.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#projects" className={primary}>Explore My Projects</a>
                  <a href="#contact" className={secondary}>Contact Me</a>
                </div>
                <div className="mt-8 flex flex-wrap gap-6 text-sm text-mist">
                  <span className="flex items-center gap-2"><MapPin size={16} aria-hidden />Egypt</span>
                  <span className="flex items-center gap-2"><GraduationCap size={16} aria-hidden />GPA 3.68/4.00</span>
                </div>
              </div>
              <div className="glass p-5">
                <div className="mb-3 flex flex-wrap gap-2">
                  {[['vision', 'Object detection'], ['rag', 'Document retrieval']].map(([k, label]) => (
                    <button key={k} onClick={() => setView(k)} aria-pressed={view === k} className={`rounded-full px-4 py-2 text-sm ${view === k ? 'bg-white/10' : 'text-mist'}`}>{label}</button>
                  ))}
                </div>
                <div key={view} className="rise"><Visual kind={view} /></div>
              </div>
            </div>
          </div>
        </div>

        <Section id="projects" title="Selected work">
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((p, i) => <Project key={p.title} p={p} lead={i === 0} />)}
          </div>
        </Section>

        <Section id="about" title="About me">
          <p className="max-w-3xl text-xl leading-relaxed text-mist sm:text-2xl">
            I’m a Computer Science and Artificial Intelligence graduate with practical experience developing AI models and applications. I like learning, solving problems and turning a model into something people can use.
          </p>
        </Section>

        <Section id="skills" title="Technical skills">
          <dl>
            {skills.map(([group, items]) => (
              <div key={group} className="grid gap-2 border-t border-line py-5 md:grid-cols-[1fr_2fr]">
                <dt className="font-display font-semibold">{group}</dt>
                <dd className="text-lg text-mist">{items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education and training">
          <ol className="border-l border-line">
            {education.map(([year, title, detail]) => (
              <li key={title} className="relative pb-10 pl-7 last:pb-0">
                <span aria-hidden className="flow absolute -left-1.5 top-1.5 size-3 rounded-full" />
                <p className="text-sm text-cyan">{year}</p>
                <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-mist">{detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Hiring a junior AI engineer?">
          <div className="glass p-6 sm:p-10">
            <p className="text-lg text-mist">I’d like to hear about the role and what your team is building.</p>
            <p className="mt-3 break-all font-display text-xl sm:text-3xl">{profile.email}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`mailto:${profile.email}`} className={primary}><Mail size={18} aria-hidden />Email me</a>
              <button onClick={copy} className={secondary}><Copy size={18} aria-hidden /><span aria-live="polite">{status}</span></button>
              <a href={profile.github} target="_blank" rel="noreferrer" className={secondary}><FolderGit2 size={18} aria-hidden />GitHub</a>
            </div>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-mist">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
