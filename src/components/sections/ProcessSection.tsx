import { Lightbulb, Users, Code2, Rocket } from 'lucide-react'

const process = [
  {
    icon: Lightbulb,
    title: 'Discovery',
    description: 'We analyze your business challenges, data landscape, and objectives to identify the highest-impact opportunities.',
  },
  {
    icon: Users,
    title: 'Strategy',
    description: 'Design a solution architecture and roadmap tailored to your constraints, timeline, and budget.',
  },
  {
    icon: Code2,
    title: 'Build',
    description: 'Agile development with continuous feedback. Working software delivered in weeks, not months.',
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Smooth deployment, comprehensive testing, and knowledge transfer. Post-launch support included.',
  },
]

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-32 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            How We{' '}
            <span className="gradient-text">Work</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A proven methodology that delivers results while managing risk and ensuring ROI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center">
                <step.icon className="w-8 h-8 text-mint-400" />
              </div>
              <div className="absolute -top-2 right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 text-mint-400/20 text-4xl font-display font-bold">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}