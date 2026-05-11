import Link from 'next/link'
import { ArrowRight, Brain, Database, Code, RefreshCw } from 'lucide-react'

const posts = [
  {
    slug: '5-signs-your-business-needs-ai-automation',
    title: '5 Signs Your Business Needs AI Automation',
    excerpt: 'Many companies wait too long to adopt AI, missing opportunities for efficiency and competitive advantage. Here\'s how to know when it\'s time.',
    category: 'AI Strategy',
    icon: Brain,
    readTime: '8 min read',
    date: 'March 15, 2024',
    featured: true,
  },
  {
    slug: 'complete-guide-digital-transformation-smes',
    title: 'The Complete Guide to Digital Transformation for SMEs',
    excerpt: 'Digital transformation isn\'t just for enterprises. Small and medium businesses can achieve massive gains with the right approach.',
    category: 'Digital Transformation',
    icon: RefreshCw,
    readTime: '12 min read',
    date: 'February 28, 2024',
    featured: false,
  },
  {
    slug: 'building-scalable-data-pipelines',
    title: 'Building Scalable Data Pipelines: A Practical Guide',
    excerpt: 'Data pipelines are the backbone of modern analytics. Learn the architecture patterns and tools that handle billions of records.',
    category: 'Engineering',
    icon: Database,
    readTime: '10 min read',
    date: 'February 10, 2024',
    featured: false,
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    title: 'Why Custom Software Beats Off-the-Shelf Solutions',
    excerpt: 'The hidden costs of generic software often outweigh the upfront savings. Here\'s when custom development makes financial sense.',
    category: 'Software Architecture',
    icon: Code,
    readTime: '7 min read',
    date: 'January 22, 2024',
    featured: false,
  },
]

const categories = [
  { name: 'AI Strategy', count: 12 },
  { name: 'Software Architecture', count: 8 },
  { name: 'Engineering', count: 15 },
  { name: 'Digital Transformation', count: 10 },
]

export const metadata = {
  title: 'Blog & Insights',
  description: 'Expert insights on AI, software development, data analytics, and digital transformation. Practical guidance for business leaders.',
  keywords: ['blog', 'AI insights', 'technology articles', 'digital transformation guide', 'software development'],
}

export default function BlogPage() {
  const featuredPost = posts.find((post) => post.featured)
  const regularPosts = posts.filter((post) => !post.featured)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-mint-400/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Insights That{' '}
              <span className="gradient-text">Drive Results</span>
            </h1>

            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Practical guidance on AI, software development, data analytics, and digital transformation. Learn what works—and what doesn&apos;t—from practitioners.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 rounded-2xl p-8 md:p-12 hover:border-mint-400/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-mint-400/10 flex items-center justify-center">
                  <featuredPost.icon className="w-5 h-5 text-mint-400" />
                </div>
                <span className="text-sm text-mint-400 font-medium">{featuredPost.category}</span>
                <span className="text-sm text-slate-500">• {featuredPost.readTime}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 group-hover:text-mint-400 transition-colors">
                {featuredPost.title}
              </h2>

              <p className="text-slate-400 mb-6 leading-relaxed max-w-3xl">
                {featuredPost.excerpt}
              </p>

              <div className="flex items-center gap-3">
                <span className="text-mint-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Content Grid */}
      <section className="py-16 md:py-24 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Posts */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-8">
                {regularPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group card"
                  >
                    <div className="card-glow" />
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-mint-400/10 flex items-center justify-center">
                          <post.icon className="w-5 h-5 text-mint-400" />
                        </div>
                        <span className="text-xs text-mint-400 font-medium">{post.category}</span>
                      </div>

                      <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-mint-400 transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-navy-800/50 border border-white/10 rounded-xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-white mb-4">Categories</h3>
                <ul className="space-y-3">
                  {categories.map((category) => (
                    <li key={category.name}>
                      <Link
                        href={`/blog?category=${category.name.toLowerCase().replace(' ', '-')}`}
                        className="flex items-center justify-between text-slate-400 hover:text-mint-400 transition-colors"
                      >
                        <span>{category.name}</span>
                        <span className="text-sm text-slate-500">({category.count})</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Get insights delivered to your inbox. No spam, unsubscribe anytime.
                  </p>
                  <form className="space-y-3">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="input-field text-sm"
                    />
                    <button type="submit" className="btn-primary w-full justify-center text-sm">
                      Subscribe
                    </button>
                  </form>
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
            Ready to Put These Insights{' '}
            <span className="gradient-text">Into Action?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help you implement the strategies that drive results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary text-lg px-8 py-4">
              Schedule Consultation
            </a>
            <a href="/services" className="btn-secondary text-lg px-8 py-4">
              Explore Services
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}