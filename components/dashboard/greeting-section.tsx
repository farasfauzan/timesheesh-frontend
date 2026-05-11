"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Clock, Calendar as CalendarIcon, Quote } from 'lucide-react'

interface GreetingSectionProps {
  userName?: string
}

const quotes = [
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Your time is limited, so don't waste it living someone else's life.",
  "The best way to predict the future is to create it.",
  "Focus on being productive instead of busy.",
  "Don't count the days, make the days count.",
  "Productivity is never an accident. It is always the result of a commitment to excellence.",
  "The secret of getting ahead is getting started.",
  "Small progress is still progress.",
  "Quality is not an act, it is a habit."
]

const GreetingSection: React.FC<GreetingSectionProps> = ({ userName }) => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [quote, setQuote] = useState("")

  useEffect(() => {
    // Update clock every second
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Select a random quote
    setQuote(quotes[Math.floor(Math.random() * quotes.length)])

    return () => clearInterval(timer)
  }, [])

  const getGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return "Good Morning"
    if (hour < 17) return "Good Afternoon"
    return "Good Evening"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 md:p-8 text-white shadow-xl mb-8"
    >
      {/* Decorative background elements */}
      <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-20%] left-[-10%] w-48 h-48 bg-purple-500/10 rounded-full blur-2xl" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {getGreeting()}, <span className="text-blue-400">{userName || 'User'}</span>! 👋
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-slate-300 text-sm md:text-base">
            <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-1 rounded-full backdrop-blur-sm border border-slate-600/50">
              <CalendarIcon className="w-4 h-4 text-blue-400" />
              {format(currentTime, 'EEEE, MMMM do')}
            </div>
            <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-1 rounded-full backdrop-blur-sm border border-slate-600/50">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="font-mono">{format(currentTime, 'HH:mm:ss')}</span>
            </div>
          </div>
        </div>

        <div className="max-w-md bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 self-start md:self-center">
          <div className="flex items-start gap-3">
            <Quote className="w-5 h-5 text-blue-400 shrink-0 mt-1 rotate-180" />
            <p className="italic text-slate-200 text-sm leading-relaxed">
              "{quote}"
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default GreetingSection
