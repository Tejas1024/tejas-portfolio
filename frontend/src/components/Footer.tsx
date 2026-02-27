import { useR } from '../pages/Home'

export function Footer() {
  const r = useR()
  return (
    <footer style={{ padding: '3rem 2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-3)' }}>2025 {r.name} — Built with FastAPI + React + OpenRouter</p>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-3)' }}>{r.location}</p>
    </footer>
  )
}