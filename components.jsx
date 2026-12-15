import { ArrowUpRight, ChevronRight } from 'lucide-react'
import Visual from './Visual'

export const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'

export function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${wrap} py-16 sm:py-24`}>
      <h2 id={`${id}-title`} className="mb-10 text-3xl font-semibold sm:text-5xl">{title}</h2>
      {children}
    </section>
  )
}

function Pipeline({ steps }) {
  return (
    <ol aria-label="Project pipeline" className="flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
      {steps.map((s, i) => (
        <li key={s} className="stage flex items-center gap-1 rounded-lg border border-line bg-ink/70 px-3 py-1.5 text-sm text-mist">
          {i > 0 && <ChevronRight size={14} aria-hidden className="rotate-90 sm:rotate-0" />}
          {s}
        </li>
      ))}
    </ol>
  )
}

export function Project({ p, lead }) {
  return (
    <article className={`project flex flex-col overflow-hidden ${p.visual ? 'lg:col-span-2 lg:flex-row' : ''} ${lead ? '' : 'lg:even:flex-row-reverse'}`}>
      {p.visual && (
        <div className="flex items-center bg-ink/60 p-6 lg:w-5/12"><Visual kind={p.visual} /></div>
      )}
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <div>
          <p className="text-sm text-cyan">{p.area}</p>
          <h3 className={`mt-2 font-semibold ${p.visual ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{p.title}</h3>
        </div>
        <p className="leading-relaxed text-mist">{p.text}</p>
        <Pipeline steps={p.steps} />
        <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-300">
          {p.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="mt-auto">
          {p.repo ? (
            <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold hover:text-cyan">
              View on GitHub <ArrowUpRight size={18} aria-hidden />
            </a>
          ) : <span className="text-sm text-mist">GitHub link coming soon</span>}
        </div>
      </div>
    </article>
  )
}
