import Link from 'next/link'
import { ArrowRight, Code, Users, Globe, Heart, Zap, Coffee } from 'lucide-react'

const openings = [
  {
    title: 'Senior Full-Stack Developer',
    type: 'Full-time',
    location: 'Remote',
    description: 'Build scalable web applications using React, Next.js, and Node.js. Work with clients across industries to deliver impactful solutions.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'Data Engineer',
    type: 'Full-time',
    location: 'Remote',
    description: 'Design and implement data pipelines, warehouses, and analytics systems. Help clients make data-driven decisions.',
    skills: ['Python', 'SQL', 'Snowflake', 'dbt', 'Airflow'],
  },
  {
    title: 'Machine Learning Engineer',
    type: 'Full-time',
    location: 'Remote',
    description: 'Develop ML models and AI solutions that solve real business problems. From predictive analytics to NLP systems.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'Cloud'],
  },
  {
    title: 'Technical Project Manager',
    type: 'Full-time',
    location: 'Remote',
    description: 'Lead client projects from scoping to delivery. Bridge the gap between technical teams and business objectives.',
    skills: ['Project Management', 'Agile', 'Communication', 'Technical Background'],
  },
]

const benefits = [
  {
    icon: Globe,
    title: 'Remote-First',
    description: 'Work from anywhere. We have team members across 12+ countries.',
  },
  {
    icon: Zap,
    title: 'Growth Opportunities',
    description: 'Clear career paths with mentorship and continuous learning.',
  },
  {
    icon: Heart,
    title: 'Health Benefits',
    description: 'Comprehensive health, dental, and vision coverage.',
  },
  {
    icon: Coffee,
    title: 'Flexible Hours',
    description: 'Async-first culture with flexible working hours.',
  },
  {
    icon: Users,
    title: 'Great Team',
    description: 'Collaborative, supportive environment with smart colleagues.',
  },
  {
    icon: Code,
    title: 'Latest Tech',
    description: 'Work with modern technologies and best practices.',
  },
]

const culture = [
  'We solve real business problems, not just technical puzzles',
  'Client success is our measure of success',
  'Continuous learning is part of the job',
  'Transparent communication at all levels',
  'Work-life balance is non-negotiable',
  'Diversity makes us stronger',
]

export const metadata = {
  title: 'Careers',
  description: 'Join Habib Systems and work on meaningful projects with great clients. We\'re hiring remote engineers, data scientists, and project managers.',
  keywords: ['careers', 'jobs', 'remote work', 'software engineer', 'data scientist'],
}

export default function CareersPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Build Technology That{' '}
              <span className="gradient-text">Makes a Difference</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              We&apos;re a remote-first team solving complex business problems with AI, data, and custom software. If you want work that matters, you&apos;re in the right place.
            </p>

            <a href="#openings" className="btn-primary">
              View Open Positions
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Open{' '}
              <span className="gradient-text">Positions</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              All positions are remote. We hire globally and support async collaboration across time zones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {openings.map((job, i) => (
              <div key={i} className="card group">
                <div className="card-glow" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-mint-400/10 text-mint-400 text-xs rounded-full">
                      {job.type}
                    </span>
                    <span className="text-sm text-slate-400">{job.location}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3">{job.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-navy-700/50 text-slate-300 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <Link href={`/contact?role=${encodeURIComponent(job.title)}`} className="btn-secondary text-sm">
                    Apply for this role
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                How We{' '}
                <span className="gradient-text">Work</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                We&apos;re a team of engineers, scientists, and strategists who believe technology should create measurable business value—not just impressive demos.
              </p>

              <ul className="space-y-4">
                {culture.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-mint-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="bg-navy-800/50 border border-white/10 rounded-xl p-6">
                  <benefit.icon className="w-8 h-8 text-mint-400 mb-3" />
                  <h3 className="text-white font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-slate-400 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other Opportunities */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Don&apos;t See Your Role?
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              We occasionally hire for unique skills. If you think you&apos;d be a great fit for our team, send us your info and we&apos;ll keep you in mind for future opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?type=general" className="btn-primary">
                Send General Application
              </Link>
              <Link href="/contact?type=internship" className="btn-secondary">
                View Internships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Join the{' '}
            <span className="gradient-text">Team?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            We&apos;re growing and always looking for talented people who want to do meaningful work.
          </p>

          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}