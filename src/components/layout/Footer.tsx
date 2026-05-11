import Link from 'next/link'
import { ArrowRight, MapPin, Mail, Phone, Linkedin, Twitter, Github } from 'lucide-react'

const services = [
  { name: 'AI & Machine Learning', href: '/services/ai-ml' },
  { name: 'Custom Software Development', href: '/services/software-development' },
  { name: 'Data Analytics & BI', href: '/services/data-analytics' },
  { name: 'Digital Transformation', href: '/services/digital-transformation' },
]

const company = [
  { name: 'About Us', href: '/about' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Blog & Insights', href: '/blog' },
  { name: 'Careers', href: '/careers' },
]

const legal = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Cookie Policy', href: '/cookies' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-mint-400 to-emerald-500 flex items-center justify-center text-navy-900 font-bold text-xl">
                H
              </div>
              <div>
                <span className="text-white font-display font-bold text-lg">Habib Systems</span>
              </div>
            </Link>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              We help businesses automate processes, gain insights from data, and build intelligent software. Your strategic partner for AI solutions and digital transformation.
            </p>
            <div className="space-y-3 text-slate-400">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-mint-400" />
                <span>hello@habibsystems.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-mint-400" />
                <span>Global / Remote-first</span>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-mint-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-mint-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-mint-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="text-slate-400 hover:text-mint-400 transition-colors text-sm">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-mint-400 transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-mint-400 transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-white/5">
              <Link href="/contact" className="btn-primary text-sm w-full justify-center">
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Habib Systems. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Discover Smart Solutions with Data and AI
          </p>
        </div>
      </div>
    </footer>
  )
}