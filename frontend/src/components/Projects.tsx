import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useR } from '../pages/Home'

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const r = useR()

  return (
    <section id="projects" style={{ padding: '8rem 2rem', background: 'var(--ink-2)' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }} ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '0.75rem' }}>04 / Projects</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,5vw,3.5rem)', marginBottom: '3rem' }}>Things I have built</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(400px,1fr))', gap: '1.5rem' }}>
          {r.projects.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'all 0.2s' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(245,158,11,0.3)'; el.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--border)'; el.style.transform = 'translateY(0)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2rem' }}>{p.emoji}</span>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--amber)' }}>Live ↗</a>}
                  <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-3)' }}>GitHub</a>
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>{p.name}</h3>
              <p style={{ fontSize: '0.87rem', color: 'var(--text-2)', lineHeight: 1.7, flexGrow: 1 }}>{p.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {p.tech.map(t => <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', padding: '0.2rem 0.55rem', background: 'var(--ink-3)', borderRadius: 4, color: 'var(--text-3)' }}>{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}