import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Languages } from 'lucide-react'

export function Hero({ onStart }) {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden px-6 pt-16 md:pl-72">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-400/20 dark:bg-teal-900/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-400/20 dark:bg-indigo-900/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl glass-card p-10 md:p-16 relative"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-white dark:bg-slate-800 rounded-2xl shadow-xl flex items-center justify-center rotate-3 border border-slate-100 dark:border-slate-700">
          <Languages className="w-10 h-10 text-teal-500" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-6 mb-6">
          Multilingual Dravidian
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-indigo-600">
            Language Processing
          </span>
        </h1>
        
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          An intelligent framework leveraging neural networks to process, correct, and translate Dravidian languages efficiently. Built for speed and accuracy.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-xl font-semibold shadow-lg shadow-slate-900/20 dark:shadow-white/10 flex items-center gap-2 mx-auto transition-colors hover:bg-slate-800 dark:hover:bg-slate-100"
        >
          Start Processing
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  )
}
