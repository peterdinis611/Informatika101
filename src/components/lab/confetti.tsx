"use client"

import { useEffect, useRef, useState } from "react"

type Bit = {
  id: number
  left: number
  delay: number
  dur: number
  rot: number
  color: string
  label: string
  w: number
}

const COLORS = ["#ff5c45", "#2dd4bf", "#ffb4a8", "#0f1a16", "#0ea5e9", "#fff7f5"]
const LABELS = ["0", "1", "101", "bit"]

let uid = 0

function makeBits(count: number): Bit[] {
  return Array.from({ length: count }, () => ({
    id: uid++,
    left: Math.random() * 100,
    delay: Math.random() * 0.35,
    dur: 1.6 + Math.random() * 1.4,
    rot: Math.random() * 720 - 360,
    color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? "#ff5c45",
    label: LABELS[Math.floor(Math.random() * LABELS.length)] ?? "1",
    w: 14 + Math.round(Math.random() * 16),
  }))
}

export function burstConfetti(count = 90) {
  window.dispatchEvent(new CustomEvent("lab-confetti", { detail: { count } }))
}

export function ConfettiLayer() {
  const [bits, setBits] = useState<Bit[]>([])
  const clear = useRef<number>(0)

  useEffect(() => {
    const onBurst = (e: Event) => {
      const count = (e as CustomEvent<{ count?: number }>).detail?.count ?? 90
      setBits(makeBits(count))
      window.clearTimeout(clear.current)
      clear.current = window.setTimeout(() => setBits([]), 3200)
    }
    window.addEventListener("lab-confetti", onBurst)
    return () => {
      window.removeEventListener("lab-confetti", onBurst)
      window.clearTimeout(clear.current)
    }
  }, [])

  return (
    <div
      aria-hidden
      data-confetti-root
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {bits.map((bit) => (
        <span
          key={bit.id}
          className="lab-confetti-bit"
          style={{
            left: `${bit.left}%`,
            width: bit.w,
            height: Math.round(bit.w * 0.7),
            background: bit.color,
            color:
              bit.color === "#0f1a16" || bit.color === "#ff5c45" || bit.color === "#0ea5e9"
                ? "#fff7f5"
                : "#0f1a16",
            animationDuration: `${bit.dur}s`,
            animationDelay: `${bit.delay}s`,
            ["--spin" as string]: `${bit.rot}deg`,
          }}
        >
          {bit.label}
        </span>
      ))}
    </div>
  )
}

export function ConfettiOnView() {
  const sent = useRef(false)

  useEffect(() => {
    const el = document.getElementById("koniec")
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !sent.current) {
          sent.current = true
          window.setTimeout(() => burstConfetti(110), 120)
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return null
}
