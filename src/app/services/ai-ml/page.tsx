import { Brain, TrendingUp, MessageSquare, Eye, Settings2, Sparkles } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'
import TiltCard from '@/components/ui/TiltCard'

const capabilities = [
  {
    icon: Brain,
    title: 'Predictive Analytics',
    description: 'Forecast trends, customer behavior, and business outcomes with machine learning models trained on your data.',
  },
  {
    icon: MessageSquare,
    title: 'NLP & Chatbots',
    description: 'Automate customer interactions, extract insights from unstructured text, and build intelligent document processing systems.',
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    description: 'Image recognition, quality inspection, facial recognition, and visual search capabilities for your products.',
  },
  {
    icon: Settings2,
    title: 'Intelligent Automation',
    description: 'RPA enhanced with AI to handle complex decisions, learn from exceptions, and continuously improve.',
  },
  {
    icon: TrendingUp,
    title: 'Recommendation Systems',
    description: 'Personalized product, content, and service recommendations that increase conversion and engagement.',
  },
  {
    icon: Sparkles,
    title: 'Custom AI Solutions',
    description: 'Tailored machine learning models designed for your specific business challenges and data.',
  },
]

const problems = [
  'Manual processes consuming hours of employee time',
  'Unable to predict demand, churn, or equipment failures',
  'Customer service bottlenecks causing delays and frustration',
  'Quality issues going undetected until products reach customers',
  'Decisions based on gut feel rather than data-driven insights',
  'Competitors moving faster with AI-powered offerings',
]

const process = [
  {
    step: '01',
    title: 'Discovery & Data Assessment',
    description: 'We analyze your data assets, identify opportunities, and define measurable objectives for the AI initiative.',
  },
  {
    step: '02',
    title: 'Model Development',
    description: 'Our data scientists build and train custom models using your data, validated against real business scenarios.',
  },
  {
    step: '03',
    title: 'Integration & Deployment',
    description: 'Seamless integration with your existing systems, APIs, and workflows. Deployed on cloud or on-premise.',
  },
  {
    step: '04',
    title: 'Monitoring & Optimization',
    description: 'Ongoing performance monitoring, model retraining, and continuous improvement to maintain accuracy.',
  },
]

const faqs = [
  {
    question: 'What types of businesses benefit most from AI solutions?',
    answer: 'Any organization with significant data and repetitive decision-making processes can benefit. Healthcare, finance, e-commerce, and manufacturing see the highest ROI, but we\'ve delivered value across industries—from NGOs optimizing donor outreach to enterprises automating financial reporting.',
  },
  {
    question: 'How long does an AI project typically take?',
    answer: 'Simple solutions like chatbots or basic automation can be live in 4-6 weeks. Complex predictive models or computer vision systems typically take 3-4 months. Enterprise-scale implementations may extend to 6+ months. We use rapid prototyping to deliver value early.',
  },
  {
    question: 'Do we need large datasets to implement AI?',
    answer: 'Not necessarily. While more data helps, modern techniques like transfer learning, synthetic data generation, and pre-trained models can deliver results with limited historical data. We\'ll assess your data readiness and recommend the best approach.',
  },
  {
    question: 'Can AI integrate with our existing systems?',
    answer: 'Yes. We build AI solutions that integrate with your ERP, CRM, data warehouse, and operational systems. We support REST APIs, cloud services (AWS, Azure, GCP), and on-premise deployment based on your infrastructure.',
  },
  {
    question: 'How do you measure AI project success?',
    answer: 'We define KPIs upfront—typically tied to efficiency gains, cost reduction, revenue impact, or error reduction. For example: "Reduce customer churn by 15%" or "Automate 40% of support tickets." We provide dashboards tracking these metrics post-deployment.',
  },
]

export const metadata = {
  title: 'AI & Machine Learning Solutions',
  description: 'Custom AI solutions for predictive analytics, NLP automation, computer vision, and intelligent business process automation.',
  keywords: ['AI solutions company', 'machine learning consulting', 'predictive analytics', 'NLP automation', 'AI software development'],
}

export default function AIMLPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-mint-400/10 rounded-full blur-[120px] animate-pulse-glow" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <ScrollReveal animation="fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
                <Brain className="w-4 h-4" />
                <span>AI & Machine Learning</span>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
                Intelligent Systems That{' '}
                <span className="gradient-animate">Learn, Predict, and Automate</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                Transform your business with custom AI solutions—from predictive models that forecast outcomes to intelligent automation that handles complex decisions. We build technology that works for you.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact" className="btn-primary glow-mint">
                  Get AI Assessment
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a href="/case-studies?category=ai" className="btn-secondary shimmer">
                  View AI Case Studies
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal animation="slide-right">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                  Struggling with Manual Processes and{' '}
                  <span className="gradient-text">Unpredictable Outcomes?</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="fade-up" delay={100}>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Businesses lose competitive advantage when decisions rely on intuition rather than data, and when repetitive tasks consume valuable human resources.
                </p>
              </ScrollReveal>

              <ul className="space-y-4">
                {problems.map((problem, i) => (
                  <ScrollReveal key={i} animation="slide-right" delay={i * 50}>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-slate-300">{problem}</span>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
            </div>

            <ScrollReveal animation="scale" delay={200}>
              <TiltCard className="relative">
                <div className="bg-navy-800/80 backdrop-blur border border-white/10 rounded-2xl p-8 hover-lift">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-mint-400/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-mint-400" />
                    </div>
                    <span className="text-white font-semibold">AI Impact Dashboard</span>
                  </div>

                  <div className="space-y-6">
                    {[
                      { label: 'Cost Reduction', value: '40%', width: '40%' },
                      { label: 'Prediction Accuracy', value: '94%', width: '94%' },
                      { label: 'Tasks Automated', value: '2,400/mo', width: '80%' },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-slate-400">{item.label}</span>
                          <span className="text-sm font-semibold text-mint-400">{item.value}</span>
                        </div>
                        <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-mint-400 to-emerald-400 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: item.width }}
                          />
                        </div>
                      </div>
                    ))}

                    <div className="pt-4 border-t border-white/10">
                      <div className="text-xs text-slate-500">Average results across AI projects</div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                AI Capabilities Built for{' '}
                <span className="gradient-text">Your Business</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                From foundational ML to cutting-edge deep learning, we deliver solutions that create measurable business impact.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <ScrollReveal key={i} animation="scale" delay={i * 50}>
                <TiltCard className="group magnetic-hover">
                  <div className="card hover-lift">
                    <div className="card-glow" />
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center mb-4 group-hover:bg-mint-400/20 group-hover:glow-mint transition-all duration-300">
                        <cap.icon className="w-6 h-6 text-mint-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-mint-400 transition-colors">{cap.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{cap.description}</p>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                How We Build{' '}
                <span className="gradient-text">AI Solutions</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                A proven methodology that delivers results while managing risk and ensuring ROI.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 100}>
                <div className="relative group">
                  <div className="text-6xl font-display font-bold text-mint-400/10 absolute -top-4 -left-2 group-hover:text-mint-400/20 transition-colors">{item.step}</div>
                  <div className="relative pt-10">
                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-mint-400 transition-colors">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute top-16 right-0 translate-x-1/2 w-16">
                      <svg className="w-full" viewBox="0 0 64 24" fill="none">
                        <path d="M0 12h48M48 12l8-8M48 12l8 8" stroke="currentColor" strokeWidth="1" className="text-slate-600 group-hover:text-mint-400 transition-colors" />
                      </svg>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <ScrollReveal animation="scale">
                <TiltCard>
                  <div className="bg-navy-800/50 backdrop-blur border border-white/10 rounded-2xl p-8 hover-lift">
                    <div className="grid grid-cols-2 gap-8">
                      {[
                        { value: '60%', label: 'Faster Decision Making' },
                        { value: '3.2x', label: 'ROI on AI Projects' },
                        { value: '85%', label: 'Process Automation' },
                        { value: '99%', label: 'Model Accuracy' },
                      ].map((item, i) => (
                        <div key={i} className="text-center p-4">
                          <div className="text-4xl font-bold gradient-animate mb-2">{item.value}</div>
                          <div className="text-sm text-slate-400">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>

            <div className="order-1 lg:order-2">
              <ScrollReveal animation="slide-left">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                  Measurable Outcomes,{' '}
                  <span className="gradient-text">Not Just Technology</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="fade-up" delay={100}>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  We focus on business outcomes, not just model accuracy. Every AI solution is designed to deliver measurable impact on your bottom line.
                </p>
              </ScrollReveal>

              <ul className="space-y-4 mb-8">
                {[
                  'Reduce operational costs through intelligent automation',
                  'Predictive insights that prevent problems before they occur',
                  'Personalized experiences that increase customer satisfaction',
                  'Data-driven decisions that replace guesswork',
                ].map((item, i) => (
                  <ScrollReveal key={i} animation="slide-left" delay={i * 50 + 200}>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-mint-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>

              <ScrollReveal animation="fade-up" delay={400}>
                <a href="/contact" className="btn-primary glow-mint">
                  Calculate Your AI ROI
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Frequently Asked{' '}
                <span className="gradient-text">Questions</span>
              </h2>
              <p className="text-slate-400">Everything you need to know about our AI solutions.</p>
            </div>
          </ScrollReveal>

          <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 50}>
                <div className="bg-navy-800/50 border border-white/10 rounded-xl p-6 hover:border-mint-400/20 transition-colors" itemProp="mainEntity" itemScope itemType="https://schema.org/Question">
                  <h3 className="text-lg font-semibold text-white mb-3" itemProp="name">{faq.question}</h3>
                  <div className="text-slate-400 leading-relaxed" itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                    <span itemProp="text">{faq.answer}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-mint-400/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mint-400/5 rounded-full blur-[100px] animate-pulse-glow" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal animation="scale">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              Ready to Leverage{' '}
              <span className="gradient-animate">AI for Your Business?</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              Get a free AI readiness assessment and discover how intelligent automation can transform your operations.
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary text-lg px-8 py-4 glow-mint-strong">
                Get Free AI Assessment
              </a>
              <a href="/case-studies" className="btn-secondary text-lg px-8 py-4 shimmer">
                See AI Success Stories
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}