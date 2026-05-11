'use client'

import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollTop = window.scrollY
      setProgress((scrollTop / scrollHeight) * 100)
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-1 bg-navy-900">
      <div
        className="h-full bg-gradient-to-r from-mint-400 to-emerald-400 transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}