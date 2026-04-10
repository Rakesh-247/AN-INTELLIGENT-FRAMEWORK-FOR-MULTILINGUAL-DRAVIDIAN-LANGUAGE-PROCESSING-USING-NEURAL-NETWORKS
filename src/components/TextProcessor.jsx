import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Globe2, Sparkles, MessageCircle, AlertCircle } from 'lucide-react'
import { Loader, OutputCard } from './OutputCard'

export function TextProcessor() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('auto')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  
  const textareaRef = useRef(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [text])

  const handleProcess = async () => {
    if (!text.trim()) return

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const res = await fetch('http://localhost:5000/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text: text, 
          task: 'translation', 
          targetLanguage: language === 'auto' ? 'tamil' : 
                          language === 'ta' ? 'tamil' : 
                          language === 'te' ? 'telugu' : 
                          language === 'ml' ? 'malayalam' : 
                          language === 'kn' ? 'kannada' : language 
        })
      });

      if (!res.ok) {
        throw new Error("Failed to connect to Flask Backend.");
      }

      const data = await res.json();

      setResults({
        detectedLanguage: data.input_language || "English (Detected)",
        correctedText: text.trim(),
        sentiment: data.is_code_mixed ? "Code Mixed" : "Standard",
        translation: data.output || "Translation failed",
        confidence: 98
      })
    } catch (err) {
      setError(err.message || "An error occurred during processing.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:pl-72 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 inline-block mb-2">
          Translate English to Dravidian
        </h2>
        <p className="text-slate-600 dark:text-slate-400">Enter an English text sequence to translate to Dravidian languages.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-2 shadow-xl mb-12 border-2 border-transparent focus-within:border-teal-500/30 transition-colors"
      >
        <div className="p-4 bg-white/60 dark:bg-slate-900/60 rounded-xl relative">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your English text here... (try typing 'error' to see toast)"
            className="w-full bg-transparent border-none outline-none resize-none text-lg text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 min-h-[120px]"
          />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-4 border-t border-slate-200 dark:border-slate-700/50">
            <div className="w-full sm:w-auto flex items-center gap-3">
              <Globe2 className="w-5 h-5 text-slate-400" />
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-2 px-4 rounded-lg outline-none cursor-pointer border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-colors appearance-none min-w-[200px]"
              >
                <option value="ta">Translate to Tamil (தமிழ்)</option>
                <option value="te">Translate to Telugu (తెలుగు)</option>
                <option value="kn">Translate to Kannada (ಕನ್ನಡ)</option>
                <option value="ml">Translate to Malayalam (മലയാളം)</option>
              </select>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleProcess}
              disabled={loading || !text.trim()}
              className="w-full sm:w-auto bg-gradient-to-r from-teal-500 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/20"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Translate Text
                  <Send className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-3 shadow-sm"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="font-medium">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Area */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20"
            >
              <Loader />
            </motion.div>
          ) : results ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <OutputCard 
                title="Input Language" 
                value={results.detectedLanguage} 
                icon={Globe2} 
                confidence={results.confidence}
                delay={0.1}
              />
              <OutputCard 
                title="Sentiment Analysis" 
                value={results.sentiment} 
                icon={MessageCircle} 
                delay={0.2}
              />
              <div className="md:col-span-2">
                <OutputCard 
                  title="Original Text" 
                  value={results.correctedText} 
                  icon={Sparkles} 
                  delay={0.3}
                />
              </div>
              <div className="md:col-span-2">
                <OutputCard 
                  title="Dravidian Translation" 
                  value={results.translation} 
                  icon={Globe2} 
                  delay={0.4}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 flex flex-col items-center justify-center opacity-50"
            >
              <div className="w-32 h-32 mb-6 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-slate-400" />
              </div>
              <p className="text-slate-500 font-medium">Enter text above to see results</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
