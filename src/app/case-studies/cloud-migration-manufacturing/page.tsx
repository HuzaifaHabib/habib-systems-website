import Link from 'next/link'
import { ArrowLeft, Cloud, DollarSign, Shield, Zap, Server } from 'lucide-react'

export const metadata = {
  title: 'Cloud Migration | Case Study',
  description: 'How Atlas Industrial achieved $2M annual savings through strategic AWS migration with zero downtime.',
}

const challenge = {
  title: 'The Challenge',
  content: `Atlas Industrial was spending $400,000 per month on on-premise infrastructure that couldn&apos;t scale during peak demand. When orders spiked, systems crashed. When demand dropped, they were paying for idle capacity. The infrastructure team spent 60% of their time on maintenance instead of innovation.`,
  points: [
    '$400K monthly infrastructure cost',
    'Weeks to scale for demand changes',
    '99.5% uptime (frequent outages)',
    '60% of IT time on maintenance',
    'Limited ability to launch new digital services',
  ],
}

const solution = {
  title: 'Our Solution',
  content: `We designed and executed a strategic migration to AWS, implementing auto-scaling infrastructure, managed services, and a modern DevOps pipeline that eliminated waste while improving reliability.`,
  approach: [
    {
      step: '1',
      title: 'Assessment & Planning',
      description: 'Comprehensive audit of current infrastructure, workloads, and dependencies. Created migration roadmap with risk mitigation.',
    },
    {
      step: '2',
      title: 'Foundation Setup',
      description: 'Built AWS landing zone with security controls, networking, and IaC (Infrastructure as Code) using Terraform.',
    },
    {
      step: '3',
      title: 'Migration Execution',
      description: 'Phased migration using lift-and-shift for quick wins, then re-architecture for optimization. Zero-downtime cutover.',
    },
    {
      step: '4',
      title: 'Optimization',
      description: 'Cost optimization, auto-scaling implementation, and continuous improvement with CloudOps practices.',
    },
  ],
}

const techStack = ['AWS', 'Terraform', 'Kubernetes', 'RDS', 'S3', 'CloudFront', 'Lambda']

const results = [
  { icon: DollarSign, value: '55%', label: 'Cost Reduction' },
  { icon: Shield, value: '99.9%', label: 'Uptime Achieved' },
  { icon: Zap, value: 'Minutes', label: 'Scale Time' },
  { icon: Server, value: '$2M+', label: 'Annual Savings' },
]

const testimonial = {
  quote: 'The migration exceeded our expectations. We expected maybe 20-30% cost savings—we got 55%. And our infrastructure is now a competitive advantage instead of a liability.',
  author: 'James Rodriguez',
  role: 'CTO, Atlas Industrial',
  initials: 'JR',
}

export default function CloudMigrationManufacturingPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-slate-400 hover:text-mint-400 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
              <Cloud className="w-4 h-4" />
              <span>Digital Transformation</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Cloud Migration
            </h1>
            <p className="text-2xl text-mint-400 mb-6">$2M Annual Cost Reduction</p>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Strategic migration from on-premise infrastructure to AWS, dramatically reducing costs while improving scalability and enabling new digital capabilities.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Manufacturing
              </span>
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Cloud Migration
              </span>
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                AWS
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
                  <Server className="w-6 h-6 text-red-400" />
                  <span className="text-white font-semibold">Before Migration</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Monthly Cost</span>
                      <span className="text-red-400 font-semibold">$400K</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[95%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Scale Time</span>
                      <span className="text-red-400 font-semibold">Weeks</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[80%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Uptime</span>
                      <span className="text-red-400 font-semibold">99.5%</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[60%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Innovation Time</span>
                      <span className="text-red-400 font-semibold">40%</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[40%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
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
                <span className="text-sm text-mint-400 font-medium">After AWS Migration</span>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Monthly Cost</span>
                    <span className="text-mint-400 font-semibold">$180K</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[45%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Scale Time</span>
                    <span className="text-mint-400 font-semibold">Minutes</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[5%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Uptime</span>
                    <span className="text-mint-400 font-semibold">99.9%</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[99%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Innovation Time</span>
                    <span className="text-mint-400 font-semibold">85%</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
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
            Ready to Reduce Your{' '}
            <span className="gradient-text">Infrastructure Costs?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s evaluate your infrastructure and create a cloud migration strategy that delivers measurable savings.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Get Migration Assessment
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