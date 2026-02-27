import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useR } from '../pages/Home'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export function Navbar() {
  const r = useR()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { const h = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])
  const initials = r.name.split(' ').slice(0, 2).map(w => w[0]).join('')

  return (
    <>
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '0 1.5rem', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled || open ? 'rgba(10,10,15,0.96)' : 'transparent', backdropFilter: scrolled || open ? 'blur(20px)' : 'none', borderBottom: scrolled || open ? '1px solid rgba(255,255,255,0.06)' : 'none', transition: 'all 0.3s' }}>
        <a href="#hero" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)' }}>
          {initials}<span style={{ color: 'var(--amber)' }}>.</span>
        </a>
        <div className="desk-nav" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-2)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--amber)'}
              onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-2)'}>{l}</a>
          ))}
          <a href={r.github} target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--amber)', border: '1px solid var(--amber)', padding: '0.45rem 1rem', borderRadius: 6, transition: 'all 0.2s' }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.background = 'var(--amber)'; el.style.color = 'var(--ink)' }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.background = 'transparent'; el.style.color = 'var(--amber)' }}>GitHub</a>
        </div>
        <button className="burger" onClick={() => setOpen(o => !o)} style={{ display: 'none', flexDirection: 'column', gap: 5, background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
          {[0, 1, 2].map(i => <span key={i} style={{ display: 'block', width: 24, height: 2, background: 'var(--text)', borderRadius: 2 }} />)}
        </button>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{ position: 'fixed', top: 72, left: 0, right: 0, zIndex: 999, background: 'rgba(10,10,15,0.98)', backdropFilter: 'blur(20px)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', textTransform: 'uppercase', color: 'var(--text-2)', padding: '1rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{l}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`@media(max-width:768px){.desk-nav{display:none!important}.burger{display:flex!important}}`}</style>
    </>
  )
}