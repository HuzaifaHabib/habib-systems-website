'use client'

import { useEffect, useRef, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale'
  delay?: number
  threshold?: number
  once?: boolean
}

export default function ScrollReveal({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  threshold = 0.1,
  once = true
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('visible')
          if (once) observer.unobserve(element)
        } else if (!once) {
          element.classList.remove('visible')
        }
      },
      { threshold }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, once])

  const animationMap = {
    'fade-up': 'reveal-fade-up',
    'fade-in': 'reveal-fade-in',
    'slide-left': 'reveal-slide-left',
    'slide-right': 'reveal-slide-right',
    'scale': 'reveal-scale'
  }

  return (
    <div
      ref={ref}
      className={`${animationMap[animation]} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

interface StaggerRevealProps {
  children: ReactNode[]
  className?: string
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale'
  staggerDelay?: number
  threshold?: number
}

export function StaggerReveal({
  children,
  className = '',
  animation = 'fade-up',
  staggerDelay = 100,
  threshold = 0.1
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const items = container.querySelectorAll('[data-reveal-item]')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('visible')
            }, index * staggerDelay)
          })
          observer.unobserve(container)
        }
      },
      { threshold }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [staggerDelay, threshold])

  const staggerAnimationMap = {
    'fade-up': 'reveal-fade-up',
    'fade-in': 'reveal-fade-in',
    'slide-left': 'reveal-slide-left',
    'slide-right': 'reveal-slide-right',
    'scale': 'reveal-scale'
  }

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div key={i} data-reveal-item className={staggerAnimationMap[animation]}>
              {child}
            </div>
          ))
        : children}
    </div>
  )
}