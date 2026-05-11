import Link from 'next/link'
import { ArrowLeft, Database, Clock, Target, Zap, DollarSign } from 'lucide-react'

export const metadata = {
  title: 'Enterprise Data Warehouse | Case Study',
  description: 'How Precision Manufacturing consolidated 12 systems into a unified data warehouse, enabling real-time visibility across operations.',
}

const challenge = {
  title: 'The Challenge',
  content: `Precision Manufacturing Co. operated with fragmented data across 12 different systems—ERP, CRM, inventory, quality control, and more. Generating a simple monthly report required 3 days of manual consolidation by a team of analysts, and even then, the data was often inconsistent and outdated.`,
  points: [
    '3 days to generate monthly reports',
    '12 disconnected systems with no single source of truth',
    '78% data accuracy (estimated)',
    '$400K annual cost in manual reporting labor',
    'Limited visibility for real-time decision making',
  ],
}

const solution = {
  title: 'Our Solution',
  content: `We designed and implemented a unified data warehouse that consolidated all data sources into a single, reliable repository with real-time synchronization and automated reporting capabilities.`,
  approach: [
    {
      step: '1',
      title: 'Data Audit',
      description: 'Inventory and classification of all data sources, mapping relationships and identifying quality issues.',
    },
    {
      step: '2',
      title: 'Architecture Design',
      description: 'Designed a scalable data model using dimensional modeling, optimized for analytical queries.',
    },
    {
      step: '3',
      title: 'ETL Pipeline',
      description: 'Built automated pipelines with data quality rules, transformation logic, and monitoring.',
    },
    {
      step: '4',
      title: 'BI Layer',
      description: 'Created executive dashboards and operational reports for different user personas.',
    },
  ],
}

const techStack = ['Snowflake', 'dbt', 'Airbyte', 'Looker', 'Python', 'AWS']

const results = [
  { icon: Clock, value: '2hrs', label: 'Report Generation (was 3 days)' },
  { icon: Target, value: '99.5%', label: 'Data Accuracy' },
  { icon: DollarSign, value: '$800K', label: 'Annual Savings' },
  { icon: Zap, value: '12→1', label: 'Systems Consolidated' },
]

const testimonial = {
  quote: 'This data warehouse transformed how we run the business. We can now see real-time operational metrics, run ad-hoc analyses in minutes instead of days, and make data-driven decisions at every level.',
  author: 'Michael Chen',
  role: 'VP of Operations, Precision Manufacturing Co.',
  initials: 'MC',
}

export default function EnterpriseDataWarehousePage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-slate-400 hover:text-mint-400 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
              <Database className="w-4 h-4" />
              <span>Data Analytics</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Enterprise Data Warehouse
            </h1>
            <p className="text-2xl text-mint-400 mb-6">50M+ Records, Real-Time Visibility</p>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Consolidating fragmented data across 12 systems into a unified warehouse, enabling real-time operational visibility and informed decision-making.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Manufacturing
              </span>
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Data Engineering
              </span>
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Business Intelligence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">{challenge.title}</h2>
              <p className="text-slate-400 leading-relaxed mb-8">{challenge.content}</p>

              <div className="bg-navy-800/50 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Key Challenges</h3>
                <ul className="space-y-3">
                  {challenge.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-slate-300">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-navy-800/80 backdrop-blur border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="w-6 h-6 text-mint-400" />
                  <span className="text-white font-semibold">Before Data Warehouse</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Report Time</span>
                      <span className="text-red-400 font-semibold">3 days</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Data Accuracy</span>
                      <span className="text-red-400 font-semibold">78%</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[78%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Systems</span>
                      <span className="text-red-400 font-semibold">12</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Visibility</span>
                      <span className="text-red-400 font-semibold">Low</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[25%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">{solution.title}</h2>
          <p className="text-slate-400 leading-relaxed mb-12 max-w-3xl">{solution.content}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solution.approach.map((item, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-display font-bold text-mint-400/10 absolute -top-2 -left-1">{item.step}</div>
                <div className="relative pt-10">
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy-800/50 border border-white/10 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-white mb-6">Technology Stack</h3>
            <div className="flex flex-wrap gap-3">
              {techStack.map((tech) => (
                <span key={tech} className="px-4 py-2 bg-mint-400/10 text-mint-400 rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-12 text-center">Measurable Results</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {results.map((result, i) => (
              <div key={i} className="bg-navy-800/50 border border-white/10 rounded-xl p-6 text-center">
                <result.icon className="w-8 h-8 text-mint-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-mint-400 mb-1">{result.value}</div>
                <div className="text-sm text-slate-400">{result.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 rounded-2xl p-8">
              <div className="text-center mb-6">
                <span className="text-sm text-mint-400 font-medium">After Data Warehouse</span>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Report Time</span>
                    <span className="text-mint-400 font-semibold">2 hours</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[5%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Data Accuracy</span>
                    <span className="text-mint-400 font-semibold">99.5%</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[99%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Systems</span>
                    <span className="text-mint-400 font-semibold">1</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[8%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Visibility</span>
                    <span className="text-mint-400 font-semibold">Real-time</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[95%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy-800/50 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Testimonial</h3>
              <blockquote className="text-slate-300 leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-mint-400 to-emerald-500 flex items-center justify-center text-navy-900 font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="text-white font-medium">{testimonial.author}</div>
                  <div className="text-slate-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Consolidate Your{' '}
            <span className="gradient-text">Data?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s build a unified data foundation that enables real-time insights and informed decision-making.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Request Data Audit
            </a>
            <a href="/case-studies" className="btn-secondary text-lg px-8 py-4">
              View More Case Studies
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}