import { RefreshCw, Cloud, Cpu, TrendingUp, ShieldCheck, Globe } from 'lucide-react'

const services = [
  {
    icon: RefreshCw,
    title: 'Business Process Automation',
    description: 'Identify bottlenecks, automate repetitive workflows, and eliminate manual hand-offs between systems.',
    href: '/services/digital-transformation/automation',
  },
  {
    icon: Cloud,
    title: 'Cloud Migration',
    description: 'Strategic migration to AWS, Azure, or Google Cloud with zero-downtime transitions and cost optimization.',
    href: '/services/digital-transformation/cloud',
  },
  {
    icon: Cpu,
    title: 'Legacy Modernization',
    description: 'Refactor aging systems with modern architectures—microservices, APIs, and cloud-native patterns.',
    href: '/services/digital-transformation/modernization',
  },
  {
    icon: TrendingUp,
    title: 'Digital Strategy',
    description: 'Comprehensive roadmaps that align technology investments with business objectives and market opportunities.',
    href: '/services/digital-transformation/strategy',
  },
  {
    icon: Globe,
    title: 'API Integration',
    description: 'Connect disparate systems, enable data flow, and create unified ecosystems from fragmented infrastructure.',
    href: '/services/digital-transformation/integration',
  },
  {
    icon: ShieldCheck,
    title: 'Change Management',
    description: 'Training, documentation, and support that ensures your team adopts new systems effectively.',
    href: '/services/digital-transformation/change',
  },
]

const problems = [
  'Legacy systems slowing down every business process',
  'Manual data entry creating errors and delays',
  'Inability to scale during peak demand periods',
  'Integration challenges between departments',
  'High operational costs from outdated technology',
  'Competitive disadvantage from slow digital capabilities',
]

const outcomes = [
  { value: '40%', label: 'Operational Cost Reduction' },
  { value: '3x', label: 'Faster Time-to-Market' },
  { value: '99.9%', label: 'System Uptime' },
  { value: '60%', label: 'Less Manual Work' },
]

const process = [
  {
    step: '01',
    title: 'Discovery & Assessment',
    description: 'Audit current systems, interview stakeholders, and identify the highest-impact transformation opportunities.',
  },
  {
    step: '02',
    title: 'Strategy Development',
    description: 'Create a phased roadmap with clear milestones, ROI projections, and risk mitigation plans.',
  },
  {
    step: '03',
    title: 'Implementation',
    description: 'Agile execution with regular updates. Parallel running systems ensure zero disruption.',
  },
  {
    step: '04',
    title: 'Optimization',
    description: 'Continuous monitoring, user feedback integration, and iterative improvements post-launch.',
  },
]

const faqs = [
  {
    question: 'How do you handle transformation without disrupting operations?',
    answer: 'We use parallel running strategies—new systems operate alongside old ones until validated. This approach enables zero-downtime transitions. We also prioritize quick wins that deliver value while long-term transformation progresses.',
  },
  {
    question: 'How long does a digital transformation take?',
    answer: 'Full transformation programs typically span 12-24 months. However, we deliver value in phases—expect initial wins within 4-8 weeks. We break large programs into manageable sprints with clear deliverables at each stage.',
  },
  {
    question: 'What\'s the typical ROI for digital transformation?',
    answer: 'Our clients see 25-50% operational cost reductions, 2-3x productivity improvements, and significantly improved customer satisfaction. ROI typically arrives within 12-18 months for enterprise programs.',
  },
  {
    question: 'Do you handle the technical implementation only, or strategy too?',
    answer: 'Both. We offer end-to-end services from strategy and roadmap development through implementation and optimization. Many clients start with strategy consulting and expand into implementation once they see our work quality.',
  },
  {
    question: 'How do you ensure user adoption of new systems?',
    answer: 'We embed change management into every project—user training, documentation, feedback channels, and gradual rollout. Systems are designed for usability, not just technical capability. We measure adoption rates and address friction points.',
  },
]

export const metadata = {
  title: 'Digital Transformation Consulting',
  description: 'Transform your business with cloud migration, process automation, and legacy modernization. Strategic consulting and implementation.',
  keywords: ['digital transformation consulting', 'business process automation', 'cloud migration', 'enterprise modernization'],
}

export default function DigitalTransformationPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
              <RefreshCw className="w-4 h-4" />
              <span>Digital Transformation</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Transform Your Operations,{' '}
              <span className="gradient-text">Accelerate Growth</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Stop letting outdated technology hold you back. We help enterprises modernize infrastructure, automate processes, and build digital capabilities that create competitive advantage.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/contact" className="btn-primary">
                Schedule Strategy Session
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="/case-studies?category=transformation" className="btn-secondary">
                See Transformation Results
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Your Technology Is{' '}
                <span className="gradient-text">Holding You Back</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Legacy systems, manual processes, and siloed data create friction that costs your business time, money, and competitive position.
              </p>

              <ul className="space-y-4">
                {problems.map((problem, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-slate-300">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="bg-navy-800/80 backdrop-blur border border-white/10 rounded-2xl p-8">
                <div className="text-center mb-6">
                  <span className="text-sm text-mint-400 font-medium">The Cost of Inaction</span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-navy-900/50 rounded-xl">
                    <div className="text-3xl font-bold text-red-400 mb-1">$2.3M</div>
                    <div className="text-xs text-slate-400">Avg annual cost of legacy systems</div>
                  </div>
                  <div className="text-center p-4 bg-navy-900/50 rounded-xl">
                    <div className="text-3xl font-bold text-amber-400 mb-1">47%</div>
                    <div className="text-xs text-slate-400">Products delayed by tech debt</div>
                  </div>
                  <div className="text-center p-4 bg-navy-900/50 rounded-xl">
                    <div className="text-3xl font-bold text-red-400 mb-1">18mo</div>
                    <div className="text-xs text-slate-400">Avg time to implement changes</div>
                  </div>
                  <div className="text-center p-4 bg-navy-900/50 rounded-xl">
                    <div className="text-3xl font-bold text-amber-400 mb-1">65%</div>
                    <div className="text-xs text-slate-400">Revenue lost to inefficiency</div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10 text-center">
                  <a href="/contact" className="text-mint-400 hover:underline text-sm">
                    Transform your operations →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Transformation{' '}
              <span className="gradient-text">Services</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              End-to-end capabilities to modernize your technology landscape and build digital resilience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div key={i} className="card group">
                <div className="card-glow" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center mb-4 group-hover:bg-mint-400/20 transition-colors">
                    <service.icon className="w-6 h-6 text-mint-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Measurable{' '}
              <span className="gradient-text">Transformation Results</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Our transformation programs deliver concrete business outcomes, not just technology upgrades.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map((outcome, i) => (
              <div key={i} className="bg-navy-800/50 border border-white/10 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-mint-400 mb-2">{outcome.value}</div>
                <div className="text-sm text-slate-400">{outcome.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Highlight */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 rounded-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-mint-400/10 rounded-full text-xs text-mint-400 mb-4">
                  Case Study
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Cloud Migration Saving $2M Annually
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  A mid-size manufacturer was spending $400K/month on on-premise infrastructure that couldn't scale. We migrated to AWS with auto-scaling, reducing costs to $180K/month while improving performance and enabling new capabilities.
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-mint-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-300">55% infrastructure cost reduction</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-mint-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-300">Zero-downtime migration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-mint-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-300">New digital capabilities enabled</span>
                  </li>
                </ul>

                <a href="/case-studies/cloud-migration-manufacturing" className="btn-secondary">
                  Read Full Case Study
                </a>
              </div>

              <div className="bg-navy-900/50 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Cloud className="w-5 h-5 text-mint-400" />
                  <span className="text-sm text-slate-400">Infrastructure Comparison</span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-navy-800/50 rounded-lg">
                    <span className="text-slate-400">Monthly Cost</span>
                    <div className="text-right">
                      <span className="text-red-400 line-through text-sm">$400K</span>
                      <span className="text-mint-400 font-bold ml-2">$180K</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-navy-800/50 rounded-lg">
                    <span className="text-slate-400">Uptime</span>
                    <div className="text-right">
                      <span className="text-slate-400 text-sm">99.5%</span>
                      <span className="text-mint-400 font-bold ml-2">99.9%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-navy-800/50 rounded-lg">
                    <span className="text-slate-400">Scale Time</span>
                    <div className="text-right">
                      <span className="text-slate-400 text-sm">Weeks</span>
                      <span className="text-mint-400 font-bold ml-2">Minutes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our Transformation{' '}
              <span className="gradient-text">Methodology</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A proven approach that minimizes risk while maximizing business impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-display font-bold text-mint-400/10 absolute -top-4 -left-2">{item.step}</div>
                <div className="relative pt-10">
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Transformation{' '}
              <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-navy-800/50 border border-white/10 rounded-xl p-6" itemProp="mainEntity" itemScope itemType="https://schema.org/Question">
                <h3 className="text-lg font-semibold text-white mb-3" itemProp="name">{faq.question}</h3>
                <div className="text-slate-400 leading-relaxed" itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                  <span itemProp="text">{faq.answer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mint-400/5 rounded-full blur-[100px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Ready to Transform{' '}
            <span className="gradient-text">Your Business?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Book a free strategy session and discover how digital transformation can accelerate your growth and reduce costs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Book Strategy Session
            </a>
            <a href="/case-studies" className="btn-secondary text-lg px-8 py-4">
              See Transformation Results
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}