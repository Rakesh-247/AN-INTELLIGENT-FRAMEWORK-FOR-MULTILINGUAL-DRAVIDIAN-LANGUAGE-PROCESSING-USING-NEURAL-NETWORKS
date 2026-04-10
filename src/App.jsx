import React, { useState, useEffect } from 'react'
import { Sidebar } from './components/Sidebar'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { TextProcessor } from './components/TextProcessor'
import { ArrowUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from './components/Sidebar'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [darkMode, setDarkMode] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Initialize dark mode from system preference
  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true)
    }
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderContent = () => {
    if (activeTab === 'home') return <Hero onStart={() => setActiveTab('process')} />
    if (activeTab === 'process') return <TextProcessor />
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] md:pl-72">
        <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200">About Project</h2>
        <p className="text-slate-500 mt-4">Dravidian-NeuroMorph MVP Beta Version</p>
      </div>
    )
  }

  return (
    <div className={cn("min-h-screen", darkMode ? "dark" : "")}>
      <div className="fixed inset-0 bg-slate-50 dark:bg-slate-950 -z-20 transition-colors duration-300"></div>
      
      {/* Background gradients */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[100px] pointer-events-none z-[-10]"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none z-[-10]"></div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="min-h-screen transition-all duration-300">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-full shadow-xl border border-slate-200 dark:border-slate-700 z-50 hover:scale-110 transition-transform"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
