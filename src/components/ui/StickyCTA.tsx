'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setIsDismissed(false)
    setIsVisible(false)
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      if (!isDismissed && window.scrollY > 500) {
        setIsVisible(true)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isDismissed])

  if (isDismissed || !isVisible) return null

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 z-50 animate-fade-up">
      <div className="bg-navy-800 border border-white/10 rounded-xl p-4 shadow-2xl max-w-xs mx-auto sm:mx-0">
        <div className="flex items-start justify-between mb-3">
          <h4 className="text-white font-semibold">Ready to get started?</h4>
          <button
            onClick={() => setIsDismissed(true)}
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