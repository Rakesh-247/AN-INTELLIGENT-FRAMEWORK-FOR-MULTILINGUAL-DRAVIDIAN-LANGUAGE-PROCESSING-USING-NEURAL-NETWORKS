import React from 'react'
import { Moon, Sun, Search, Menu } from 'lucide-react'

export function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="h-16 glass border-b sticky top-0 z-10 flex items-center justify-between px-6 md:pl-72">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search (UI only)..."
            className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-teal-500/50 outline-none text-slate-700 dark:text-slate-200 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-teal-400 border-2 border-white dark:border-slate-800 shadow-sm"></div>
      </div>
    </header>
  )
}
