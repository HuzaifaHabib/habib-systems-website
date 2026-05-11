'use client'

import Link from 'next/link'
import { ArrowRight, Brain, Code, BarChart3, Database } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Brain,
  Code,
  BarChart3,
  Database,
}

interface Service {
  icon: string
  title: string
  description: string
  href: string
}

interface ServicesGridProps {
  services: Service[]
}

export default function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, i) => {
        const IconComponent = iconMap[service.icon] || Brain
        return (
          <Link
            key={i}
            href={service.href}
            className="group card"
          >
            <div className="card-glow" />
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-mint-400/10 border border-mint-400/20 flex items-center justify-center mb-4 group-hover:bg-mint-400/20 transition-colors">
                <IconComponent className="w-6 h-6 text-mint-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-mint-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="text-sm text-mint-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}