import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import Home from '@/pages/Home'
import Chords from '@/pages/Chords'

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark-glass')
    } else {
      root.classList.remove('dark-glass')
    }
  }, [isDark])

  return (
    <BrowserRouter>
      {/* Decorative background orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {isDark ? (
          <>
            <div className="absolute -top-48 -right-48 h-125 w-125 rounded-full bg-sky-900/60 blur-[80px]" />
            <div className="absolute top-1/3 -left-48 h-105 w-105 rounded-full bg-indigo-900/50 blur-[80px]" />
            <div className="absolute bottom-24 right-1/3 h-90 w-90 rounded-full bg-blue-950/55 blur-[80px]" />
            <div className="absolute bottom-0 left-1/4 h-70 w-70 rounded-full bg-cyan-900/40 blur-[60px]" />
          </>
        ) : (
          <>
            <div className="absolute -top-48 -right-48 h-125 w-125 rounded-full bg-sky-300/35 blur-[80px]" />
            <div className="absolute top-1/3 -left-48 h-105 w-105 rounded-full bg-cyan-400/25 blur-[80px]" />
            <div className="absolute bottom-24 right-1/3 h-90 w-90 rounded-full bg-blue-300/20 blur-[80px]" />
            <div className="absolute bottom-0 left-1/4 h-70 w-70 rounded-full bg-sky-200/20 blur-[60px]" />
          </>
        )}
      </div>

      <div className="flex min-h-screen flex-col">
        <Navbar isDark={isDark} onToggle={() => setIsDark((v) => !v)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chords" element={<Chords />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
