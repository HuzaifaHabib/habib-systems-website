const testimonials = [
  {
    quote: 'Habib Systems transformed our operations with AI-powered automation. We reduced manual work by 60% and now make data-driven decisions in real-time.',
    author: 'Sarah Mitchell',
    role: 'COO, MedFirst Clinics',
    initials: 'SM',
  },
  {
    quote: 'The data warehouse they built handles 50M+ records flawlessly. Report generation went from 3 days to 2 hours. ROI was evident within the first quarter.',
    author: 'Michael Chen',
    role: 'VP Operations, Precision Manufacturing',
    initials: 'MC',
  },
  {
    quote: 'They don\'t just build software—they solve business problems. Our custom platform increased customer conversion by 35% in the first month.',
    author: 'Amanda Torres',
    role: 'CEO, RetailTech Solutions',
    initials: 'AT',
  },
  {
    quote: 'Cloud migration saved us $2M annually. Zero downtime, better performance, and now we can scale in minutes instead of weeks.',
    author: 'James Rodriguez',
    role: 'CTO, Atlas Industrial',
    initials: 'JR',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            What Our{' '}
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Real results from businesses we&apos;ve helped transform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="bg-navy-800/50 border border-white/10 rounded-2xl p-8"
            >
              <div className="text-mint-400 text-4xl mb-4">&ldquo;</div>
              <p className="text-slate-300 leading-relaxed mb-6">
                {testimonial.quote}
              </p>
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
          ))}
        </div>
      </div>
    </section>
  )
}