'use client'

import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const services = [
  { name: 'AI & Machine Learning', href: '/services/ai-ml' },
  { name: 'Custom Software', href: '/services/software-development' },
  { name: 'Data Analytics', href: '/services/data-analytics' },
  { name: 'Digital Transformation', href: '/services/digital-transformation' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-mint-400 to-emerald-500 flex items-center justify-center text-navy-900 font-bold text-xl">
              H
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-display font-bold text-lg tracking-tight">Habib</span>
              <span className="text-mint-400 font-display font-bold text-lg tracking-tight"> Systems</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors py-2">
                Services <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className={`absolute top-full left-0 pt-2 w-56 ${isServicesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="bg-navy-800 border border-white/10 rounded-xl p-2 shadow-2xl">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/about" className="text-slate-300 hover:text-white transition-colors link-hover">
              About
            </Link>
            <Link href="/case-studies" className="text-slate-300 hover:text-white transition-colors link-hover">
              Case Studies
            </Link>
            <Link href="/blog" className="text-slate-300 hover:text-white transition-colors link-hover">
              Insights
            </Link>
            <Link href="/contact" className="text-slate-300 hover:text-white transition-colors link-hover">
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact" className="btn-primary text-sm">
              Get Free Consultation
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-slate-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-x-0 top-16 z-40 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'} transition-all duration-300`}>
        <div className="bg-navy-800 border-t border-white/10 border-b backdrop-blur-xl px-4 py-6 space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-slate-500 font-medium px-4">Services</p>
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {service.name}
              </Link>
            ))}
          </div>
          <div className="border-t border-white/10 pt-4 space-y-2">
            <Link href="/about" className="block px-4 py-2 text-slate-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link href="/case-studies" className="block px-4 py-2 text-slate-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Case Studies</Link>
            <Link href="/blog" className="block px-4 py-2 text-slate-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Insights</Link>
            <Link href="/contact" className="block px-4 py-2 text-slate-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </div>
          <div className="pt-4 px-4">
            <Link href="/contact" className="btn-primary w-full justify-center" onClick={() => setIsMenuOpen(false)}>
              Get Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}