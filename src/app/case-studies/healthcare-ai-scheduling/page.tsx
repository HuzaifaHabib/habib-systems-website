import Link from 'next/link'
import { ArrowLeft, ArrowRight, Brain, TrendingUp, Users, Clock, DollarSign } from 'lucide-react'

export const metadata = {
  title: 'Healthcare AI Scheduling | Case Study',
  description: 'How MedFirst Clinics reduced patient wait times by 60% with AI-powered scheduling. A healthcare transformation success story.',
}

const challenge = {
  title: 'The Challenge',
  content: `MedFirst Clinics, a regional healthcare network with 12 facilities and 200,000 annual patients, faced a critical operational bottleneck: their scheduling system was causing 45-minute average wait times and a 30% no-show rate.`,
  points: [
    '45-minute average patient wait times',
    '30% appointment no-show rate',
    'Manual scheduling by 8 FTE staff',
    'Limited visibility into provider availability',
    'Patient satisfaction scores at 3.2/5',
  ],
}

const solution = {
  title: 'Our Solution',
  content: `We developed an AI-powered scheduling system that learned from historical patterns to optimize appointment allocation, predict no-shows, and automatically fill cancellations.`,
  approach: [
    {
      step: '1',
      title: 'Data Analysis',
      description: 'Analyzed 2 years of appointment data to identify patterns in no-shows, cancellations, and optimal appointment durations.',
    },
    {
      step: '2',
      title: 'ML Model Development',
      description: 'Built predictive models for no-show probability, optimal slot allocation, and provider matching based on patient history.',
    },
    {
      step: '3',
      title: 'System Integration',
      description: 'Connected to existing EHR systems via APIs, enabling seamless data flow and real-time updates.',
    },
    {
      step: '4',
      title: 'Smart Waitlist',
      description: 'Implemented automated waitlist management that proactively fills openings from predicted cancellations.',
    },
  ],
}

const techStack = ['Python', 'TensorFlow', 'PostgreSQL', 'React', 'HL7 FHIR APIs', 'AWS']

const results = [
  { icon: Clock, value: '60%', label: 'Wait Time Reduction' },
  { icon: Users, value: '4.2x', label: 'Patient Throughput' },
  { icon: TrendingUp, value: '85%', label: 'No-Show Prediction Accuracy' },
  { icon: DollarSign, value: '$1.2M', label: 'Annual Savings' },
]

const testimonial = {
  quote: 'The AI scheduling system transformed our operations. We reduced wait times dramatically while serving more patients with the same staff. The ROI was evident within the first quarter.',
  author: 'Dr. Sarah Mitchell',
  role: 'Chief Operations Officer, MedFirst Clinics',
  initials: 'SM',
}

export default function HealthcareAISchedulingPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-slate-400 hover:text-mint-400 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
              <Brain className="w-4 h-4" />
              <span>AI & Machine Learning</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Healthcare AI Scheduling
            </h1>
            <p className="text-2xl text-mint-400 mb-6">Reducing Patient Wait Times by 60%</p>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              How MedFirst Clinics transformed their appointment scheduling with AI, eliminating bottlenecks and dramatically improving patient satisfaction.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Healthcare
              </span>
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                AI Solutions
              </span>
              <span className="px-4 py-2 bg-navy-800/50 border border-white/10 rounded-full text-sm text-slate-300">
                Process Automation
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
                  <Clock className="w-6 h-6 text-mint-400" />
                  <span className="text-white font-semibold">Before AI</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Avg Wait Time</span>
                      <span className="text-red-400 font-semibold">45 min</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">No-Show Rate</span>
                      <span className="text-red-400 font-semibold">30%</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[60%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Patient Satisfaction</span>
                      <span className="text-red-400 font-semibold">3.2/5</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[64%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Staff Required</span>
                      <span className="text-red-400 font-semibold">8 FTE</span>
                    </div>
                    <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                      <div className="h-full w-[80%] bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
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
              <div className="text-center">
                <span className="text-sm text-mint-400 font-medium">Wait Time After AI</span>
              </div>
              <div className="mt-6 space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Avg Wait Time</span>
                    <span className="text-mint-400 font-semibold">18 min</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[36%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">No-Show Rate</span>
                    <span className="text-mint-400 font-semibold">12%</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[24%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Patient Satisfaction</span>
                    <span className="text-mint-400 font-semibold">4.7/5</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[94%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">Staff Required</span>
                    <span className="text-mint-400 font-semibold">5 FTE</span>
                  </div>
                  <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full w-[50%] bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full" />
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
            Ready to Transform Your{' '}
            <span className="gradient-text">Operations?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss how AI can solve your specific business challenges.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Get AI Assessment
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