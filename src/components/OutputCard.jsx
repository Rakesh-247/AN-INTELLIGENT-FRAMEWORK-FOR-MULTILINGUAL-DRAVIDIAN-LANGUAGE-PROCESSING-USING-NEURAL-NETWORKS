import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <div className="relative w-20 h-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-slate-200 dark:border-slate-700 border-t-teal-500 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 border-4 border-transparent border-t-indigo-500 rounded-full"
        />
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400"
      >
        Processing with Neural Networks...
      </motion.p>
    </div>
  )
}

export function OutputCard({ title, value, icon: Icon, delay = 0, confidence }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 flex flex-col h-full bg-white/50 dark:bg-slate-800/50"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Icon className="w-4 h-4" />
          <h3 className="text-sm font-medium uppercase tracking-wider">{title}</h3>
        </div>
        {confidence && (
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400">
            {confidence}% certainty
          </span>
        )}
      </div>
      <p className="text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-wrap flex-1">
        {value}
      </p>
    </motion.div>
  )
}
