'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up">
      <div className="bg-navy-800 border border-white/10 rounded-xl p-4 shadow-2xl max-w-sm">
        <div className="flex items-start justify-between mb-3">
          <h4 className="text-white font-semibold">Ready to get started?</h4>
          <button
            onClick={() => setIsVisible(false)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-slate-400 text-sm mb-4">
          Book a free consultation and let&apos;s discuss your project.
        </p>
        <Link
          href="/contact"
          className="btn-primary w-full justify-center text-sm"
        >
          Get Free Consultation
        </Link>
      </div>
    </div>
  )
}