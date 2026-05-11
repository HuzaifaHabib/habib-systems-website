'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How do you approach a new project?',
    answer: 'We start with a discovery phase to understand your business, challenges, and goals. Then we design a solution tailored to your needs—not a one-size-fits-all approach. Throughout development, we use agile methodologies with regular demos and feedback loops.',
  },
  {
    question: 'What industries do you work with?',
    answer: 'We have experience across healthcare, manufacturing, e-commerce, financial services, logistics, education, and non-profit sectors. Our approach adapts to each industry\'s unique regulatory requirements, workflows, and business models.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Timelines vary by scope: AI prototypes can be ready in 4-6 weeks, full web applications in 3-4 months, and enterprise data warehouses in 4-6 months. We always deliver working software early and iterate.',
  },
  {
    question: 'Do you offer ongoing support after project completion?',
    answer: 'Yes. We offer flexible support plans from bug fixes to dedicated teams. We want to be your long-term technology partner, not a one-time vendor. Most clients maintain ongoing relationships for updates and new features.',
  },
  {
    question: 'How do you handle data security?',
    answer: 'Security is built into every project. We implement encryption, role-based access, compliance frameworks (GDPR, HIPAA, SOC 2 as needed), and follow OWASP guidelines. Enterprise clients often require additional security audits.',
  },
  {
    question: 'What\'s included in your pricing?',
    answer: 'Our quotes include discovery, design, development, testing, deployment, and initial support. We provide detailed breakdowns with no hidden fees. Pricing depends on complexity, timeline, and team composition.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 md:py-32 bg-navy-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-400">
            Everything you need to know about working with us.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-navy-800/50 border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'pb-4 max-h-96' : 'max-h-0'
                }`}
              >
                <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}