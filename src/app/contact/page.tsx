'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Clock, CheckCircle2, ArrowRight } from 'lucide-react'

const services = [
  'AI & Machine Learning',
  'Custom Software Development',
  'Data Analytics & BI',
  'Digital Transformation',
  'Not sure yet',
]

const budgets = [
  'Under $10,000',
  '$10,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000 - $500,000',
  '$500,000+',
]

const timelines = [
  'Immediate (within 1 month)',
  '1-3 months',
  '3-6 months',
  '6-12 months',
  'Just exploring',
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    service: '',
    budget: '',
    timeline: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (isSubmitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-mint-400/20 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-mint-400" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-4">Thank You!</h1>
          <p className="text-slate-400 mb-8">
            We&apos;ve received your message and will be in touch within 24 hours. In the meantime, feel free to explore our{' '}
            <a href="/case-studies" className="text-mint-400 hover:underline">case studies</a> or{' '}
            <a href="/blog" className="text-mint-400 hover:underline">insights</a>.
          </p>
          <a href="/" className="btn-primary">
            Back to Home
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Let&apos;s{' '}
              <span className="gradient-text">Solve Your Business Problem</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Whether you have a clear project in mind or just want to explore possibilities, we&apos;re here to help. Tell us about your challenges and we&apos;ll provide honest, actionable guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-navy-800/50 backdrop-blur border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-display font-bold mb-6">Send Us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Acme Corporation"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-300 mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-slate-300 mb-2">
                        Project Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select budget range</option>
                        {budgets.map((budget) => (
                          <option key={budget} value={budget}>{budget}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-slate-300 mb-2">
                        Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select timeline</option>
                        {timelines.map((timeline) => (
                          <option key={timeline} value={timeline}>{timeline}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                      Tell Us About Your Project *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field resize-none"
                      placeholder="Describe your business challenge, goals, or questions. The more context you provide, the better we can help."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-slate-500 text-sm">
                    By submitting, you agree to our{' '}
                    <a href="/privacy" className="text-slate-400 hover:text-mint-400">privacy policy</a>.
                    We typically respond within 24 hours.
                  </p>
                </form>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-navy-800/50 backdrop-blur border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <a href="mailto:hello@habibsystems.com" className="flex items-center gap-3 text-slate-300 hover:text-mint-400 transition-colors">
                    <Mail className="w-5 h-5 text-mint-400" />
                    <span>hello@habibsystems.com</span>
                  </a>
                  <a href="tel:+1234567890" className="flex items-center gap-3 text-slate-300 hover:text-mint-400 transition-colors">
                    <Phone className="w-5 h-5 text-mint-400" />
                    <span>+1 (234) 567-890</span>
                  </a>
                  <div className="flex items-center gap-3 text-slate-300">
                    <MapPin className="w-5 h-5 text-mint-400" />
                    <span>Global / Remote-first</span>
                  </div>
                </div>
              </div>

              <div className="bg-navy-800/50 backdrop-blur border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Response Time</h3>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-mint-400 mt-0.5" />
                  <div className="text-slate-300">
                    <p className="font-medium">Within 24 hours</p>
                    <p className="text-sm text-slate-400 mt-1">
                      We respond to all inquiries personally. No automated responses.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-navy-800/50 backdrop-blur border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-300 hover:text-mint-400 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-mint-400" />
                  <span>Follow us on LinkedIn</span>
                </a>
              </div>

              <div className="bg-gradient-to-br from-mint-400/10 to-emerald-400/5 border border-mint-400/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Prefer to Talk?</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Book a free 30-minute discovery call to discuss your project directly.
                </p>
                <a href="#schedule" className="btn-primary w-full justify-center">
                  Schedule a Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Trusted by Businesses Worldwide
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
            {['TechCorp', 'Innovate Inc', 'GlobalSys', 'DataFirst', 'CloudPeak', 'NextWave'].map((company) => (
              <div key={company} className="text-xl font-bold text-slate-500">
                {company}
              </div>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-mint-400 mb-2">200+</div>
              <div className="text-slate-400">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-mint-400 mb-2">98%</div>
              <div className="text-slate-400">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-mint-400 mb-2">15+</div>
              <div className="text-slate-400">Countries Served</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}