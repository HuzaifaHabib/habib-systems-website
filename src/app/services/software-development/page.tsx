import { Code, Globe, Smartphone, Server, Layers, Zap } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Applications',
    description: 'Custom web apps built with modern frameworks—React, Next.js, Vue—for complex business workflows and user experiences.',
    href: '/services/software-development/web-apps',
  },
  {
    icon: Layers,
    title: 'SaaS Platforms',
    description: 'Multi-tenant SaaS products with subscription management, billing integration, and scalable architecture.',
    href: '/services/software-development/saas',
  },
  {
    icon: Smartphone,
    title: 'Mobile Applications',
    description: 'Native iOS, Android, and cross-platform apps with offline capability and deep system integration.',
    href: '/services/software-development/mobile',
  },
  {
    icon: Server,
    title: 'APIs & Integrations',
    description: 'RESTful and GraphQL APIs that connect your systems, third-party services, and enable new capabilities.',
    href: '/services/software-development/api',
  },
  {
    icon: Code,
    title: 'Legacy Modernization',
    description: 'Refactor, migrate, and extend existing systems to modern architectures without disrupting operations.',
    href: '/services/software-development/modernization',
  },
  {
    icon: Zap,
    title: 'Internal Tools',
    description: 'Custom dashboards, admin panels, and operational tools that streamline your workflows.',
    href: '/services/software-development/internal-tools',
  },
]

const problems = [
  'Off-the-shelf software doesn\'t fit your unique workflows',
  'Expensive subscriptions for features you don\'t need',
  'Integration challenges between multiple disconnected systems',
  'Vendor lock-in limiting your flexibility and control',
  'Scaling limitations as your business grows',
  'Security concerns with third-party cloud services',
]

const techStack = {
  frontend: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
  backend: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB'],
  cloud: ['AWS', 'Google Cloud', 'Azure', 'Vercel', 'Supabase'],
  mobile: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
}

const process = [
  {
    step: '01',
    title: 'Requirements & Architecture',
    description: 'Deep dive into your needs, technical constraints, and long-term goals. We create detailed specifications and architectural decisions.',
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    description: 'UI/UX design that prioritizes user experience. Interactive prototypes let you validate before full development.',
  },
  {
    step: '03',
    title: 'Agile Development',
    description: '2-week sprints with regular demos. You see progress weekly and can pivot as requirements evolve.',
  },
  {
    step: '04',
    title: 'QA & Launch',
    description: 'Comprehensive testing—automated and manual. Deployment support and post-launch monitoring.',
  },
  {
    step: '05',
    title: 'Ongoing Support',
    description: 'Dedicated maintenance, feature updates, and 24/7 support options to keep your system running smoothly.',
  },
]

const faqs = [
  {
    question: 'How long does custom software development take?',
    answer: 'Timelines vary by scope: simple internal tools can be delivered in 4-6 weeks, while complex enterprise systems typically take 4-8 months. We use agile methodologies to deliver working software early and iterate based on feedback.',
  },
  {
    question: 'What\'s included in the development cost?',
    answer: 'Our quotes include discovery, design, development, testing, deployment, and initial support. We provide detailed breakdowns so you know exactly what you\'re paying for—no hidden fees.',
  },
  {
    question: 'Do you work with existing codebases?',
    answer: 'Yes. We have extensive experience modernizing legacy systems, adding features to existing applications, and migrating from older technologies. We can audit your current system and recommend the best approach.',
  },
  {
    question: 'How do you ensure code quality?',
    answer: 'We follow industry best practices: clean code standards, comprehensive testing (unit, integration, e2e), code reviews, and CI/CD pipelines. Every project includes documentation and knowledge transfer.',
  },
  {
    question: 'What happens after the project is complete?',
    answer: 'We offer flexible support plans: from bug fixes and minor updates to dedicated teams for ongoing development. We want to be your long-term technology partner, not a one-time vendor.',
  },
]

export const metadata = {
  title: 'Custom Software Development',
  description: 'Enterprise-grade custom software: web apps, SaaS platforms, mobile apps, and APIs built for scale and reliability.',
  keywords: ['custom software development company', 'enterprise software solutions', 'web application development', 'SaaS platform development'],
}

export default function SoftwareDevelopmentPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
              <Code className="w-4 h-4" />
              <span>Custom Software Development</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Software Built{' '}
              <span className="gradient-text">Around Your Business</span>,{' '}
              <span className="gradient-text">Not the Other Way Around</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Stop forcing your business into off-the-shelf software. We build custom solutions that fit your workflows, scale with your growth, and give you complete control.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/contact" className="btn-primary">
                Discuss Your Project
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="/case-studies?category=software" className="btn-secondary">
                View Portfolio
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
                Tired of Compromising with{' '}
                <span className="gradient-text">Generic Software?</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Off-the-shelf solutions were built for the average user. Your business is not average—you need technology that works exactly the way you do.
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
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 rounded-full text-sm text-mint-400">
                    Why Custom Wins
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-navy-900/50 rounded-lg">
                    <span className="text-slate-300">Development Cost</span>
                    <span className="text-mint-400 font-semibold">One-time</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-navy-900/50 rounded-lg">
                    <span className="text-slate-300">Monthly Fees</span>
                    <span className="text-mint-400 font-semibold">$0</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-navy-900/50 rounded-lg">
                    <span className="text-slate-300">Vendor Lock-in</span>
                    <span className="text-mint-400 font-semibold">None</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-navy-900/50 rounded-lg">
                    <span className="text-slate-300">Customization</span>
                    <span className="text-mint-400 font-semibold">Unlimited</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-navy-900/50 rounded-lg">
                    <span className="text-slate-300">Data Ownership</span>
                    <span className="text-mint-400 font-semibold">100%</span>
                  </div>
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
              What We{' '}
              <span className="gradient-text">Build</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              From startups to enterprises, we deliver software that solves real business problems with modern, scalable technology.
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

      {/* Tech Stack */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Modern Stack,{' '}
              <span className="gradient-text">Future-Proof Solutions</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We use battle-tested technologies that scale with your business and minimize technical debt.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(techStack).map(([category, technologies]) => (
              <div key={category} className="bg-navy-800/50 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-mint-400/10 text-mint-400 text-sm rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our Development{' '}
              <span className="gradient-text">Process</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Transparent, agile, and focused on delivering working software—not just documentation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((item, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-display font-bold text-mint-400/10 absolute -top-2 -left-1">{item.step}</div>
                <div className="relative pt-10">
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Common{' '}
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
            Have a Software{' '}
            <span className="gradient-text">Project in Mind?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Tell us about your requirements. We&apos;ll provide a detailed estimate and roadmap—no commitment required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Get Free Project Estimate
            </a>
            <a href="/case-studies" className="btn-secondary text-lg px-8 py-4">
              See Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}