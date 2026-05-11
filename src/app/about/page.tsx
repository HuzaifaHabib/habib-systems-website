import { Target, Eye, Heart, Award, Users, Lightbulb, Globe, Zap } from 'lucide-react'

const team = [
  {
    name: 'Huzaifa Habib',
    role: 'Founder & CEO',
    bio: '15+ years in enterprise software and AI. Previously led engineering at Fortune 500 companies. Passionate about using technology to solve real business problems.',
    initials: 'HH',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Data Science',
    bio: 'PhD from Stanford in Machine Learning. Published researcher in NLP and predictive analytics. Leads our AI practice with a focus on measurable business outcomes.',
    initials: 'SC',
  },
  {
    name: 'Marcus Williams',
    role: 'VP of Engineering',
    bio: 'Former tech lead at a major SaaS company. Architect of systems serving millions of users. Expert in scalable architecture and cloud infrastructure.',
    initials: 'MW',
  },
  {
    name: 'Priya Patel',
    role: 'Director of Client Success',
    bio: 'Background in management consulting at a top firm. Bridges technical teams and business stakeholders to ensure projects deliver value.',
    initials: 'PP',
  },
]

const values = [
  {
    icon: Target,
    title: 'Results Over Outputs',
    description: 'We measure success by business outcomes, not deliverables. Every project has clear KPIs and ROI targets.',
  },
  {
    icon: Users,
    title: 'Partnership Mentality',
    description: 'We become an extension of your team, not just a vendor. Your success is our success.',
  },
  {
    icon: Lightbulb,
    title: 'Curiosity & Learning',
    description: 'Technology evolves fast. We stay ahead by continuously learning and experimenting.',
  },
  {
    icon: Globe,
    title: 'Transparency Always',
    description: 'No hidden fees, no surprises. Regular updates, honest assessments, and clear communication.',
  },
]

const milestones = [
  { year: '2018', event: 'Founded with a focus on AI solutions for SMEs' },
  { year: '2019', event: 'First enterprise client; expanded to full-service development' },
  { year: '2020', event: 'Launched data analytics practice; reached 50 projects' },
  { year: '2021', event: 'Opened remote-first operations across 3 continents' },
  { year: '2022', event: 'Reached 100+ clients; launched AI automation platform' },
  { year: '2023', event: 'Expanded to digital transformation consulting' },
  { year: '2024', event: '200+ projects delivered; launching new AI solutions' },
]

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15+', label: 'Countries Served' },
  { value: '40%', label: 'Avg Cost Reduction' },
]

export const metadata = {
  title: 'About Us',
  description: 'Learn about Habib Systems - our mission, team, and commitment to delivering measurable business outcomes through technology.',
  keywords: ['about us', 'IT company', 'technology partners', 'software development team'],
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              We Build Technology That{' '}
              <span className="gradient-text">Solves Business Problems</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Habib Systems exists to help businesses transform challenges into competitive advantages through intelligent technology. Not just software—strategic solutions that deliver measurable outcomes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/contact" className="btn-primary">
                Work With Us
              </a>
              <a href="/case-studies" className="btn-secondary">
                See Our Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-navy-800/50 border border-white/10 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-mint-400" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-3">Our Mission</h2>
              <p className="text-slate-400 leading-relaxed">
                Democratize access to intelligent technology. Every business—from startups to enterprises—should be able to leverage AI, data analytics, and modern software to compete and grow.
              </p>
            </div>

            <div className="bg-navy-800/50 border border-white/10 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-mint-400" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-3">Our Vision</h2>
              <p className="text-slate-400 leading-relaxed">
                A world where technology decisions are driven by business outcomes, not technical complexity. Where every organization has the tools to make data-driven, intelligent decisions.
              </p>
            </div>

            <div className="bg-navy-800/50 border border-white/10 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-mint-400" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-3">Our Values</h2>
              <p className="text-slate-400 leading-relaxed">
                Partnership over vendor relationships. Results over outputs. Transparency over surprises. We succeed only when our clients achieve their goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-mint-400 mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Why We{' '}
                <span className="gradient-text">Exist</span>
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Habib Systems was founded with a simple observation: too many businesses were being sold technology solutions that didn&apos;t solve their actual problems. Expensive enterprise software that gathered dust. AI projects that delivered impressive demos but no business value. Vendors who cared more about their roadmap than their client&apos;s outcomes.
                </p>
                <p>
                  We decided to build something different. A technology partner that starts with business problems, not technology preferences. That measures success by ROI, not by hours billed. That treats client success as the only metric that matters.
                </p>
                <p>
                  Today, we&apos;re a remote-first team of engineers, data scientists, and strategists serving clients across 15+ countries. From healthcare startups to manufacturing enterprises, we&apos;ve helped organizations transform challenges into competitive advantages.
                </p>
                <p>
                  Our approach is simple: understand the business, identify high-impact opportunities, and deliver solutions that create measurable value. No buzzwords, no unnecessary complexity—just results.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-navy-800/80 backdrop-blur border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-6 h-6 text-mint-400" />
                  <span className="text-white font-semibold">Recognition</span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-navy-900/50 rounded-lg">
                    <div className="w-12 h-12 bg-mint-400/10 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-mint-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Top AI Solutions Provider</div>
                      <div className="text-sm text-slate-400">TechReview 2024</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-navy-900/50 rounded-lg">
                    <div className="w-12 h-12 bg-mint-400/10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-mint-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Best Places to Work</div>
                      <div className="text-sm text-slate-400">RemoteTech 2023</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-navy-900/50 rounded-lg">
                    <div className="w-12 h-12 bg-mint-400/10 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-mint-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Global Impact Award</div>
                      <div className="text-sm text-slate-400">Digital Transform Summit 2023</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              What We{' '}
              <span className="gradient-text">Stand For</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div key={i} className="bg-navy-800/50 border border-white/10 rounded-xl p-6">
                <div className="w-12 h-12 rounded-xl bg-mint-400/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-mint-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Meet the{' '}
              <span className="gradient-text">Team</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Experienced professionals united by a commitment to client success and exceptional technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="card group">
                <div className="card-glow" />
                <div className="relative text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-mint-400 to-emerald-500 flex items-center justify-center text-navy-900 text-2xl font-bold">
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                  <p className="text-mint-400 text-sm mb-3">{member.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our{' '}
              <span className="gradient-text">Journey</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-[87px] top-0 bottom-0 w-px bg-white/10" />
              <div className="space-y-8">
                {milestones.map((milestone, i) => (
                  <div key={i} className="relative flex gap-8">
                    <div className="w-20 text-right">
                      <span className="text-mint-400 font-bold">{milestone.year}</span>
                    </div>
                    <div className="relative flex-shrink-0 w-4 h-4 mt-1.5 rounded-full bg-mint-400" />
                    <div className="flex-1 pb-8">
                      <p className="text-slate-300">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-navy-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to{' '}
            <span className="gradient-text">Work Together?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help you achieve your technology and business goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Start a Conversation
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