import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useR } from '../pages/Home'

export function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const r = useR()
  const links = [{ label: 'GitHub', href: r.github }, { label: 'LinkedIn', href: r.linkedin }, { label: 'LeetCode', href: r.leetcode }]
  const stats = [{ num: r.stats.gpa, label: 'CGPA / 10' }, { num: r.stats.projects, label: 'Major Projects' }, { num: r.stats.cicd_stages, label: 'CI/CD Stages' }, { num: r.stats.infra_cost_cut, label: 'Infra Cost Cut' }]

  return (
    <section id="about" style={{ padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }} ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '0.75rem' }}>01 / About</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,5vw,3.5rem)', marginBottom: '1.5rem' }}>Code, Cloud,<br /><em style={{ color: 'var(--text-2)' }}>and DevOps</em></h2>
            <p style={{ color: 'var(--text-2)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>{r.summary}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {links.map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--amber)', border: '1px solid var(--amber)', padding: '0.35rem 0.85rem', borderRadius: 6, transition: 'all 0.2s' }}
                  onMouseEnter={e => { const el = e.currentTarget; el.style.background = 'var(--amber)'; el.style.color = 'var(--ink)' }}
                  onMouseLeave={e => { const el = e.currentTarget; el.style.background = 'transparent'; el.style.color = 'var(--amber)' }}>{l.label}</a>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {stats.map(s => (
              <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--amber)', lineHeight: 1 }}>{s.num}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}