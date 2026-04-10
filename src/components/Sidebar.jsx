import React from 'react'
import { Home, FileText, Info } from 'lucide-react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'process', label: 'Process Text', icon: FileText },
    { id: 'about', label: 'About', icon: Info },
  ]

  return (
    <div className="w-64 h-screen fixed left-0 top-0 glass border-r z-20 hidden md:flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600">
          NeuroMorph
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dravidian language framework</p>
      </div>
      
      <nav className="flex-1 px-4 mt-8 flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 text-left cursor-pointer",
                isActive 
                  ? "text-teal-700 dark:text-teal-300 font-medium" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-teal-50 dark:bg-teal-900/20 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
