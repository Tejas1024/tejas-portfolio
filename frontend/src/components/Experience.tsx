import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useR } from '../pages/Home'

export function Experience() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  const r = useR()

  return (
    <section id="experience" style={{ padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }} ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '0.75rem' }}>03 / Experience</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,5vw,3.5rem)', marginBottom: '3rem' }}>Where I have worked</h2>
        </motion.div>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 8, bottom: 0, width: 1, background: 'var(--border)' }} />
          {r.experience.map((job, i) => (
            <motion.div key={job.company} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{ paddingLeft: '2.5rem', marginBottom: '3.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: -5, top: 6, width: 11, height: 11, borderRadius: '50%', background: 'var(--amber)', border: '2px solid var(--ink)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '0.2rem' }}>{job.role}</h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--amber)' }}>{job.company}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-2)' }}>{job.period}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-3)' }}>{job.location}</p>
                </div>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {job.bullets.map((b, bi) => (
                  <li key={bi} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--text-2)', lineHeight: 1.7 }}>
                    <span style={{ color: 'var(--amber)', flexShrink: 0 }}>▶</span>{b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}