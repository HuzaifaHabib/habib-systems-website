import Link from 'next/link'
import { ArrowRight, Brain, Database, Cloud } from 'lucide-react'

const caseStudies = [
  {
    slug: 'healthcare-ai-scheduling',
    title: 'Healthcare AI Scheduling',
    subtitle: 'Reducing Patient Wait Times by 60%',
    client: 'MedFirst Clinics',
    industry: 'Healthcare',
    services: ['AI & Machine Learning'],
    results: ['60% wait time reduction', '4.2x patient throughput', '$1.2M annual savings'],
    icon: Brain,
    excerpt: 'How a regional healthcare network transformed their appointment scheduling with AI, eliminating bottlenecks and dramatically improving patient satisfaction.',
    category: 'ai',
  },
  {
    slug: 'enterprise-data-warehouse',
    title: 'Enterprise Data Warehouse',
    subtitle: '50M+ Records, Real-Time Visibility',
    client: 'Precision Manufacturing Co.',
    industry: 'Manufacturing',
    services: ['Data Analytics'],
    results: ['2hr report generation (was 3 days)', '99.5% data accuracy', '$800K annual savings'],
    icon: Database,
    excerpt: 'Consolidating fragmented data across 12 systems into a unified warehouse, enabling real-time operational visibility and informed decision-making.',
    category: 'data',
  },
  {
    slug: 'cloud-migration-manufacturing',
    title: 'Cloud Migration',
    subtitle: '$2M Annual Cost Reduction',
    client: 'Atlas Industrial',
    industry: 'Manufacturing',
    services: ['Digital Transformation'],
    results: ['55% infrastructure cost reduction', 'Zero-downtime migration', '99.9% uptime'],
    icon: Cloud,
    excerpt: 'Strategic migration from on-premise infrastructure to AWS, dramatically reducing costs while improving scalability and enabling new digital capabilities.',
    category: 'transformation',
  },
]

export const metadata = {
  title: 'Case Studies',
  description: 'Real results from AI, software, and data analytics projects. See how we help businesses solve complex challenges.',
  keywords: ['case studies', 'project portfolio', 'AI success stories', 'software development examples'],
}

export default function CaseStudiesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Results That{' '}
              <span className="gradient-text">Speak for Themselves</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Every project is a partnership. These case studies show how we&apos;ve helped businesses transform challenges into competitive advantages.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group card"
              >
                <div className="card-glow" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center">
                      <study.icon className="w-6 h-6 text-mint-400" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">{study.industry}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-mint-400 transition-colors">
                    {study.title}
                  </h2>
                  <p className="text-mint-400 text-sm mb-4">{study.subtitle}</p>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {study.excerpt}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Results</span>
                    <div className="flex flex-wrap gap-2">
                      {study.results.map((result) => (
                        <span
                          key={result}
                          className="px-3 py-1 bg-mint-400/10 text-mint-400 text-xs rounded-full"
                        >
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">{study.client}</span>
                      <span className="text-sm text-mint-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read Case Study
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-mint-400 mb-2">200+</div>
              <div className="text-slate-400">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-mint-400 mb-2">98%</div>
              <div className="text-slate-400">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-mint-400 mb-2">40%</div>
              <div className="text-slate-400">Avg Cost Reduction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-mint-400 mb-2">3x</div>
              <div className="text-slate-400">Average ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Be Our{' '}
            <span className="gradient-text">Next Success Story?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss how we can deliver measurable results for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Start Your Project
            </a>
            <a href="/services" className="btn-secondary text-lg px-8 py-4">
              Explore Services
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}