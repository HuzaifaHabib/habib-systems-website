'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'

interface UseInViewOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useInView(options: UseInViewOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (options.triggerOnce !== false) {
            observer.unobserve(element)
          }
        } else if (!options.triggerOnce) {
          setIsInView(false)
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px',
      }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin, options.triggerOnce])

  return { ref, isInView }
}

interface AnimateOnScrollProps {
  children: ReactNode
  className?: string
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-up'
  delay?: number
  threshold?: number
}

export function AnimateOnScroll({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  threshold = 0.1
}: AnimateOnScrollProps) {
  const { ref, isInView } = useInView({ threshold, triggerOnce: true })

  const animationClasses: Record<string, string> = {
    'fade-up': 'opacity-0 translate-y-8',
    'fade-in': 'opacity-0',
    'slide-left': 'opacity-0 -translate-x-8',
    'slide-right': 'opacity-0 translate-x-8',
    'scale-up': 'opacity-0 scale-95',
  }

  const visibleClasses: Record<string, string> = {
    'fade-up': 'opacity-100 translate-y-0',
    'fade-in': 'opacity-100',
    'slide-left': 'opacity-100 translate-x-0',
    'slide-right': 'opacity-100 translate-x-0',
    'scale-up': 'opacity-100 scale-100',
  }

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transform: animation === 'fade-up' ? 'translateY(2rem)' :
                   animation === 'slide-left' ? 'translateX(-2rem)' :
                   animation === 'slide-right' ? 'translateX(2rem)' :
                   animation === 'scale-up' ? 'scale(0.95)' : undefined,
        opacity: 0,
      }}
    >
      <div
        style={{
          transitionDelay: `${delay}ms`,
        }}
        className={isInView ? visibleClasses[animation] : animationClasses[animation]}
      >
        {children}
      </div>
    </div>
  )
}

export function StaggeredList({
  children,
  className = '',
  itemClassName = '',
  staggerDelay = 100,
}: {
  children: ReactNode
  className?: string
  itemClassName?: string
  staggerDelay?: number
}) {
  const { ref, isInView } = useInView({ triggerOnce: true })
  const childArray = Array.isArray(children) ? children : [children]

  return (
    <div ref={ref} className={className}>
      {childArray.map((child, i) => (
        <div
          key={i}
          className={`transition-all duration-500 ease-out ${itemClassName}`}
          style={{
            transitionDelay: isInView ? `${i * staggerDelay}ms` : '0ms',
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  )
}