import Link from 'next/link'
import { ArrowRight, Zap, TrendingUp, Shield, Users, Brain } from 'lucide-react'
import StatsSection from '@/components/sections/StatsSection'
import ServicesGrid from '@/components/sections/ServicesGrid'
import ProcessSection from '@/components/sections/ProcessSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQSection from '@/components/sections/FAQSection'
import CTASection from '@/components/sections/CTASection'

const services = [
  {
    icon: 'Brain',
    title: 'AI & Machine Learning',
    description: 'Predictive analytics, NLP automation, and intelligent systems that learn and improve.',
    href: '/services/ai-ml',
  },
  {
    icon: 'Code',
    title: 'Custom Software',
    description: 'Web applications, SaaS platforms, mobile apps, and APIs built for scale.',
    href: '/services/software-development',
  },
  {
    icon: 'BarChart3',
    title: 'Data Analytics & BI',
    description: 'Dashboards, ETL pipelines, and reporting systems that turn data into decisions.',
    href: '/services/data-analytics',
  },
  {
    icon: 'Database',
    title: 'Digital Transformation',
    description: 'Cloud migration, process automation, and modernization strategies.',
    href: '/services/digital-transformation',
  },
]

const industries = [
  'Healthcare', 'Financial Services', 'E-commerce', 'Manufacturing',
  'Logistics', 'Education', 'Non-profit', 'Government',
]

const differentiators = [
  {
    icon: Zap,
    title: 'Speed to Value',
    description: 'Rapid prototyping and agile delivery means you see results weeks, not months.',
  },
  {
    icon: TrendingUp,
    title: 'Business-First Approach',
    description: 'We start with your business outcomes, not technology preferences.',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Quality',
    description: 'Security, scalability, and reliability built into every solution.',
  },
  {
    icon: Users,
    title: 'Dedicated Partnership',
    description: 'You get a committed team, not a rotating cast of contractors.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mint-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 animate-fade-in">
                <Zap className="w-4 h-4" />
                <span>AI-Powered Business Solutions</span>
              </div>

              <h1 className="section-title text-balance animate-fade-up">
                Turn Data Into{' '}
                <span className="gradient-text">Decisions</span>,{' '}
                <span className="gradient-text">Automation</span>, and{' '}
                <span className="gradient-text">Growth</span>
              </h1>

              <p className="section-subtitle animate-fade-up animate-delay-100">
                We help startups, enterprises, and NGOs solve complex business problems with AI solutions, custom software, and data analytics that deliver measurable outcomes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-200">
                <Link href="/contact" className="btn-primary text-center">
                  Get Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/case-studies" className="btn-secondary text-center">
                  View Case Studies
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4 animate-fade-up animate-delay-300">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-navy-600 to-navy-700 border-2 border-navy-900 flex items-center justify-center text-xs font-medium text-white/80"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="text-white font-medium">500+ projects delivered</span>
                  <span className="text-slate-500 block">Trusted by global clients</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative animate-fade-up animate-delay-200 hidden lg:block">
              <div className="relative w-full aspect-square">
                {/* Central Element */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-mint-400/20 to-emerald-400/10 border border-mint-400/20 flex items-center justify-center animate-glow">
                    <Brain className="w-32 h-32 text-mint-400/50" />
                  </div>
                </div>

                {/* Orbiting Elements */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-24 rounded-xl bg-navy-800/80 backdrop-blur border border-white/10 p-4 animate-float">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="text-xs text-slate-400">Live</span>
                  </div>
                  <div className="h-8 rounded bg-mint-400/20" />
                </div>

                <div className="absolute bottom-8 left-8 w-36 h-28 rounded-xl bg-navy-800/80 backdrop-blur border border-white/10 p-4 animate-float animate-float-delayed">
                  <div className="text-xs text-slate-400 mb-2">Efficiency</div>
                  <div className="text-2xl font-bold text-mint-400">+47%</div>
                </div>

                <div className="absolute top-1/4 right-4 w-40 h-32 rounded-xl bg-navy-800/80 backdrop-blur border border-white/10 p-4 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-4 rounded"
                        style={{ height: `${i * 6}px`, backgroundColor: i === 5 ? '#22d3a5' : '#334155' }}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-slate-400">Revenue Growth</div>
                </div>

                <div className="absolute bottom-1/4 right-8 w-36 h-28 rounded-xl bg-navy-800/80 backdrop-blur border border-white/10 p-4 animate-float" style={{ animationDelay: '2s' }}>
                  <div className="text-xs text-slate-400 mb-1">Processed</div>
                  <div className="text-xl font-bold text-white">2.4M</div>
                  <div className="text-xs text-slate-500">Records today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Services Overview */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-mint-400/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              Solutions That{' '}
              <span className="gradient-text">Drive Results</span>
            </h2>
            <p className="section-subtitle mx-auto">
              From AI-powered automation to enterprise software, we build technology that solves real business problems.
            </p>
          </div>

          <ServicesGrid services={services} />
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Deep expertise across sectors, with solutions tailored to each industry&apos;s unique challenges.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry) => (
              <div
                key={industry}
                className="px-6 py-3 bg-navy-800/50 border border-white/10 rounded-full text-slate-300 hover:border-mint-400/30 hover:text-mint-400 transition-all duration-300"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title mb-6">
                Why Businesses{' '}
                <span className="gradient-text">Choose Us</span>
              </h2>
              <p className="section-subtitle mb-10">
                We&apos;re not just developers — we&apos;re strategic partners who understand that technology must deliver business value.
              </p>

              <div className="space-y-6">
                {differentiators.map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center group-hover:bg-mint-400/20 transition-colors">
                      <item.icon className="w-6 h-6 text-mint-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 p-8 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-mint-400">98%</div>
                    <div className="text-sm text-slate-400">Client satisfaction</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-mint-400">40%</div>
                    <div className="text-sm text-slate-400">Avg cost reduction</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-mint-400">3x</div>
                    <div className="text-sm text-slate-400">Faster delivery</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-mint-400">24/7</div>
                    <div className="text-sm text-slate-400">Support available</div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {['A', 'M', 'S'].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-gradient-to-br from-mint-400 to-emerald-500 flex items-center justify-center text-navy-900 text-xs font-bold"
                        >
                          {i}
                        </div>
                      ))}
                    </div>
                    <span className="text-sm text-slate-400">Join 200+ companies transforming with us</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <ProcessSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA */}
      <CTASection />
    </>
  )
}