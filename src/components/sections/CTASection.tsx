import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mint-400/5 rounded-full blur-[100px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
          Ready to Transform Your{' '}
          <span className="gradient-text">Business?</span>
        </h2>
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Book a free consultation and discover how technology can solve your most pressing challenges.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Book Free Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/case-studies" className="btn-secondary text-lg px-8 py-4">
            View Success Stories
          </Link>
        </div>

        <p className="mt-8 text-slate-500 text-sm">
          No commitment required. 30-minute call. Honest advice.
        </p>
      </div>
    </section>
  )
}