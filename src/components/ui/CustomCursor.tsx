'use client'

import { useEffect, useState, useRef } from 'react'

interface CustomCursorProps {
  color?: string
  size?: number
  blendMode?: string
}

export default function CustomCursor({
  color = '#22d3a5',
  size = 12,
  blendMode = 'difference'
}: CustomCursorProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[9999] rounded-full mix-blend-difference transition-transform duration-75"
      style={{
        left: position.x,
        top: position.y,
        width: isClicking ? size * 0.8 : size,
        height: isClicking ? size * 0.8 : size,
        backgroundColor: color,
        transform: 'translate(-50%, -50%)',
        opacity: isVisible ? 1 : 0,
      }}
    />
  )
}

interface TrailDot {
  id: number
  x: number
  y: number
  opacity: number
}

interface CursorTrailProps {
  color?: string
  count?: number
  size?: number
}

export function CursorTrail({ color = '#22d3a5', count = 10, size = 6 }: CursorTrailProps) {
  const [dots, setDots] = useState<TrailDot[]>([])
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let id = 0
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })

      setDots((prev) => {
        const newDot = { id: id++, x: e.clientX, y: e.clientY, opacity: 1 }
        const updated = [...prev, newDot].slice(-count)
        return updated.map((dot, i) => ({
          ...dot,
          opacity: (i + 1) / count,
        }))
      })
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [count])

  return (
    <div ref={trailRef} className="fixed inset-0 pointer-events-none z-[9998]">
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full transition-opacity duration-300"
          style={{
            left: dot.x,
            top: dot.y,
            width: size * dot.opacity,
            height: size * dot.opacity,
            backgroundColor: color,
            transform: 'translate(-50%, -50%)',
            opacity: dot.opacity * 0.5,
          }}
        />
      ))}
    </div>
  )
}

export function SpotlightEffect({ color = 'rgba(34, 211, 165, 0.15)' }: { color?: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9997] transition-opacity duration-500"
      style={{
        background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${color}, transparent 40%)`,
      }}
    />
  )
}

export function MagneticCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], input, textarea, select')) {
        setIsHovering(true)
      }
    }

    const handleMouseLeave = () => setIsHovering(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleMouseEnter)
    document.addEventListener('mouseout', handleMouseLeave)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseEnter)
      document.removeEventListener('mouseout', handleMouseLeave)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999] transition-all duration-150"
        style={{
          left: position.x,
          top: position.y,
          width: isHovering ? 48 : isClicking ? 24 : 36,
          height: isHovering ? 48 : isClicking ? 24 : 36,
          backgroundColor: 'transparent',
          border: `2px solid #22d3a5`,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] transition-all duration-75"
        style={{
          left: position.x,
          top: position.y,
          width: isClicking ? 8 : 4,
          height: isClicking ? 8 : 4,
          backgroundColor: '#22d3a5',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </>
  )
}

export function FollowingGlow({ color = '#22d3a5' }: { color?: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      className="fixed pointer-events-none z-[9996] transition-opacity duration-300"
      style={{
        left: position.x,
        top: position.y,
        width: 300,
        height: 300,
        background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        transform: 'translate(-50%, -50%)',
        opacity: isVisible ? 1 : 0,
      }}
    />
  )
}