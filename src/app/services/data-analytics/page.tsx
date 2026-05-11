import { BarChart3, Database, FileText, LineChart, PieChart, Settings } from 'lucide-react'

const services = [
  {
    icon: LineChart,
    title: 'Interactive Dashboards',
    description: 'Real-time dashboards that visualize KPIs, trends, and anomalies. Built with Tableau, Power BI, or custom solutions.',
    href: '/services/data-analytics/dashboards',
  },
  {
    icon: Database,
    title: 'ETL & Data Pipelines',
    description: 'Automated data extraction, transformation, and loading from multiple sources into unified data stores.',
    href: '/services/data-analytics/etl',
  },
  {
    icon: PieChart,
    title: 'Data Warehouse',
    description: 'Scalable cloud data warehouses (Snowflake, BigQuery, Redshift) that handle billions of records.',
    href: '/services/data-analytics/warehouse',
  },
  {
    icon: FileText,
    title: 'Automated Reporting',
    description: 'Scheduled reports delivered to stakeholders. No more manual data compilation and spreadsheet chaos.',
    href: '/services/data-analytics/reporting',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Comprehensive BI solutions that turn raw data into actionable strategic insights.',
    href: '/services/data-analytics/bi',
  },
  {
    icon: Settings,
    title: 'Data Governance',
    description: 'Data quality management, lineage tracking, and governance frameworks that ensure trust.',
    href: '/services/data-analytics/governance',
  },
]

const problems = [
  'Spreadsheets and manual reports consuming hours of analyst time',
  'Decisions made on outdated or incomplete data',
  'Inability to combine data from multiple departments or systems',
  'No visibility into key business metrics until end of month',
  'Inconsistent data definitions leading to conflicting reports',
  'Growing data volumes exceeding current system capabilities',
]

const metrics = [
  { label: 'Report Generation Time', before: '3 days', after: '2 hours' },
  { label: 'Data Accuracy', before: '78%', after: '99%' },
  { label: 'Analyst Productivity', before: 'Base', after: '+180%' },
  { label: 'Decision Speed', before: 'Weeks', after: 'Real-time' },
]

const process = [
  {
    step: '01',
    title: 'Data Audit',
    description: 'Inventory your data sources, assess quality, and identify gaps. We map out your complete data landscape.',
  },
  {
    step: '02',
    title: 'Architecture Design',
    description: 'Design the data model, pipeline architecture, and BI layer that fits your needs and budget.',
  },
  {
    step: '03',
    title: 'Implementation',
    description: 'Build data pipelines, warehouse, and dashboards. Automated testing ensures reliability.',
  },
  {
    step: '04',
    title: 'Training & Handoff',
    description: 'Comprehensive training for your team. Documentation and knowledge transfer for independence.',
  },
]

const faqs = [
  {
    question: 'What\'s the difference between dashboards and a full data warehouse?',
    answer: 'Dashboards are visualization layers—you still need underlying data infrastructure. A data warehouse centralizes all your data, making dashboards faster, more reliable, and capable of cross-functional analysis. We typically recommend both for enterprises.',
  },
  {
    question: 'How long does a data analytics project take?',
    answer: 'Quick wins like a single dashboard can be delivered in 2-4 weeks. Full data warehouse implementations typically take 3-6 months. We prioritize delivering value early while building toward comprehensive solutions.',
  },
  {
    question: 'Can you work with our existing BI tools?',
    answer: 'Yes. We support Tableau, Power BI, Looker, Metabase, and custom solutions. If you\'re already invested in a platform, we\'ll work within it rather than forcing migration.',
  },
  {
    question: 'How do you handle data security?',
    answer: 'We implement role-based access controls, encryption at rest and in transit, and compliance with GDPR, HIPAA, SOC 2 as needed. Data stays within your infrastructure unless you choose cloud services.',
  },
  {
    question: 'What if we have messy, inconsistent data?',
    answer: 'That\'s common—and our specialty. We build data cleaning pipelines, establish data quality rules, and create validation frameworks. Over time, your data becomes trustworthy and consistent.',
  },
]

export const metadata = {
  title: 'Data Analytics & Business Intelligence',
  description: 'Transform raw data into strategic insights with dashboards, ETL pipelines, data warehouses, and BI solutions.',
  keywords: ['data analytics consulting', 'business intelligence', 'data engineering services', 'ETL pipelines', 'data warehouse'],
}

export default function DataAnalyticsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-400/10 border border-mint-400/20 rounded-full text-sm text-mint-400 mb-6">
              <BarChart3 className="w-4 h-4" />
              <span>Data Analytics & BI</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Turn Raw Data Into{' '}
              <span className="gradient-text">Strategic Insights</span> and{' '}
              <span className="gradient-text">Faster Decisions</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              From scattered spreadsheets to unified data warehouses. We build the infrastructure and visualizations that give you real-time visibility into your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/contact" className="btn-primary">
                Get Data Assessment
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="/case-studies?category=data" className="btn-secondary">
                See Analytics Results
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
                Drowning in Data but{' '}
                <span className="gradient-text">Starving for Insights?</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Most organizations have more data than ever, but less visibility. Siloed systems, manual processes, and inconsistent definitions create confusion, not clarity.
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
                  <span className="text-sm text-mint-400 font-medium">Before vs. After Implementation</span>
                </div>

                <div className="space-y-4">
                  {metrics.map((metric, i) => (
                    <div key={i} className="grid grid-cols-3 gap-4 items-center">
                      <div className="text-right">
                        <span className="text-red-400 text-sm">{metric.before}</span>
                      </div>
                      <div className="text-center text-slate-500 text-sm">{metric.label}</div>
                      <div className="text-left">
                        <span className="text-mint-400 text-sm font-semibold">{metric.after}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="text-center text-slate-400 text-sm">
                    Average improvements across data analytics projects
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
              Complete Data Analytics{' '}
              <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              From data ingestion to executive dashboards, we cover the entire analytics lifecycle.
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

      {/* Case Study Highlight */}
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 rounded-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-mint-400/10 rounded-full text-xs text-mint-400 mb-4">
                  Case Study
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Enterprise Data Warehouse for 50M+ Records
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  A manufacturing client was struggling with fragmented data across 12 systems. We built a unified data warehouse that consolidated all sources, reduced report generation from 3 days to 2 hours, and enabled real-time visibility across operations.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div>
                    <div className="text-3xl font-bold text-mint-400">2 hours</div>
                    <div className="text-sm text-slate-400">Report generation (was 3 days)</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-mint-400">12 → 1</div>
                    <div className="text-sm text-slate-400">Systems consolidated</div>
                  </div>
                </div>

                <a href="/case-studies/enterprise-data-warehouse" className="btn-secondary">
                  Read Full Case Study
                </a>
              </div>

              <div className="bg-navy-900/50 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="text-sm text-slate-400">Live Dashboard Preview</span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-navy-800/50 rounded-lg">
                    <span className="text-slate-400">Revenue YTD</span>
                    <span className="text-xl font-bold text-white">$4.2M</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-navy-800/50 rounded-lg">
                    <span className="text-slate-400">Active Orders</span>
                    <span className="text-xl font-bold text-mint-400">847</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-navy-800/50 rounded-lg">
                    <span className="text-slate-400">Efficiency</span>
                    <span className="text-xl font-bold text-emerald-400">+18%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              How We{' '}
              <span className="gradient-text">Transform Your Data</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A proven methodology that delivers reliable, scalable analytics infrastructure.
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
      <section className="py-20 md:py-32 bg-navy-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Data Analytics{' '}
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
            Ready to Make Data-Driven{' '}
            <span className="gradient-text">Decisions?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Get a free data audit and discover how analytics can transform your business visibility and decision-making.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Request Data Audit
            </a>
            <a href="/case-studies" className="btn-secondary text-lg px-8 py-4">
              See Analytics Results
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}