import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { useR } from '../pages/Home'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }

export function Hero() {
  const r = useR()
  const [first, ...rest] = r.name.split(' ')
  const last = rest[0] || ''

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '0 2rem', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '20%', left: '-10%', width: '60vw', height: '60vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 900, margin: '0 auto', paddingTop: 80 }}>
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1.5rem' }}>Hello, I am</motion.p>
          <motion.h1 variants={item} style={{ fontSize: 'clamp(3rem,9vw,6.5rem)', fontFamily: 'var(--font-serif)', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            {first}<br /><em style={{ fontStyle: 'italic', color: 'var(--text-2)' }}>{last}</em>
          </motion.h1>
          <motion.div variants={item} style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1rem,3vw,1.3rem)', color: 'var(--text-2)', marginBottom: '2rem', minHeight: '2em' }}>
            <TypeAnimation sequence={['Python Full Stack Developer', 2000, 'DevOps Engineer', 2000, 'Cloud & Kubernetes Expert', 2000]} speed={50} repeat={Infinity} />
            <span style={{ color: 'var(--amber)' }}>_</span>
          </motion.div>
          <motion.p variants={item} style={{ fontSize: '1.05rem', color: 'var(--text-2)', maxWidth: 580, lineHeight: 1.8, marginBottom: '3rem' }}>{r.summary}</motion.p>
          <motion.div variants={item} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" style={{ background: 'var(--amber)', color: 'var(--ink)', padding: '0.85rem 2rem', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', border: '2px solid var(--amber)' }}>View Projects</a>
            <a href="#contact" style={{ background: 'transparent', color: 'var(--text)', padding: '0.85rem 2rem', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', border: '2px solid var(--border-2)' }}>Get in touch</a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}