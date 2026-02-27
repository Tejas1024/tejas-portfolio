import { Suspense, lazy, createContext, useContext } from 'react'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { useResume } from '../hooks/useResume'
import type { ResumeData } from '../types'

const About = lazy(() => import('../components/About').then(m => ({ default: m.About })))
const Skills = lazy(() => import('../components/Skills').then(m => ({ default: m.Skills })))
const Experience = lazy(() => import('../components/Experience').then(m => ({ default: m.Experience })))
const Projects = lazy(() => import('../components/Projects').then(m => ({ default: m.Projects })))
const Contact = lazy(() => import('../components/Contact').then(m => ({ default: m.Contact })))
const Footer = lazy(() => import('../components/Footer').then(m => ({ default: m.Footer })))
const ChatWidget = lazy(() => import('../components/ChatWidget').then(m => ({ default: m.ChatWidget })))

export const ResumeCtx = createContext<ResumeData | null>(null)
export const useR = () => useContext(ResumeCtx)!

function Loader() {
  return (
    <div style={{ padding: '8rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 32, height: 32, border: '2px solid var(--border)', borderTopColor: 'var(--amber)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}

export function Home() {
  const { resume } = useResume()
  return (
    <ResumeCtx.Provider value={resume}>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<Loader />}><About /></Suspense>
        <Suspense fallback={<Loader />}><Skills /></Suspense>
        <Suspense fallback={<Loader />}><Experience /></Suspense>
        <Suspense fallback={<Loader />}><Projects /></Suspense>
        <Suspense fallback={<Loader />}><Contact /></Suspense>
        <Suspense fallback={null}><Footer /></Suspense>
      </main>
      <Suspense fallback={null}><ChatWidget /></Suspense>
    </ResumeCtx.Provider>
  )
}