'use client'

import { useEffect, useState } from 'react'

interface ParticleProps {
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

function Particle({ x, y, size, duration, delay }: ParticleProps) {
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setOpacity(1), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: 'linear-gradient(135deg, #22d3a5 0%, #1eb88a 100%)',
        opacity: opacity,
        animation: `float ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    />
  )
}

export function ParticleField({ count = 20 }: { count?: number }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 2,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <Particle key={p.id} {...p} />
      ))}
    </div>
  )
}

export function AnimatedGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 165, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 165, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          animation: 'gridMove 20s linear infinite',
        }}
      />
      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
      `}</style>
    </div>
  )
}

export function GradientOrb({
  size = 400,
  position = 'top-left',
  color = '#22d3a5',
  blur = true
}: {
  size?: number
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'
  color?: string
  blur?: boolean
}) {
  const positions = {
    'top-left': { top: '-10%', left: '-10%' },
    'top-right': { top: '-10%', right: '-10%' },
    'bottom-left': { bottom: '-10%', left: '-10%' },
    'bottom-right': { bottom: '-10%', right: '-10%' },
    'center': { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  }

  return (
    <div
      className={`absolute pointer-events-none ${blur ? 'blur-3xl' : ''}`}
      style={{
        ...positions[position],
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        animation: 'pulse 8s ease-in-out infinite',
      }}
    />
  )
}

export function AnimatedBorder() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, #22d3a5, transparent)',
          animation: 'borderSlide 3s ease-in-out infinite',
        }}
      />
      <style jsx>{`
        @keyframes borderSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  )
}

export function TextReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [isVisible, setIsVisible] = useState(false)
  const [ref, setRef] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!ref) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref])

  return (
    <div
      ref={setRef}
      className={`overflow-hidden ${className}`}
    >
      <div
        className="transition-transform duration-700 ease-out"
        style={{ transform: isVisible ? 'translateY(0)' : 'translateY(100%)' }}
      >
        {children}
      </div>
    </div>
  )
}