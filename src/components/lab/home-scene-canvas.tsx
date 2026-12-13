"use client"

import { useEffect, useRef, useState } from "react"
import { Canvas3D } from "@/components/three/canvas-3d"
import { HardwareScene } from "@/components/scenes/hardware-scene"
import { HARDWARE_LAB_PARTS } from "@/data/lab-parts"
import { cn } from "@/lib/utils"

type HomeSceneCanvasProps = {
  /** Delay mount until near viewport (below-fold). */
  lazy?: boolean
  className?: string
  /** Studio hero uses a near-black clear color. */
  background?: string
  cameraPosition?: [number, number, number]
  exploded?: boolean
  onReady?: () => void
  onPartInfo?: (text: string) => void
}

/**
 * Landing / studio hero — React Three Fiber scene (HardwareScene).
 */
export function HomeSceneCanvas({
  lazy = false,
  className,
  background = "#0a0c0e",
  cameraPosition = [5.6, 3.9, 5.4],
  exploded = true,
  onReady,
  onPartInfo,
}: HomeSceneCanvasProps) {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(!lazy)

  useEffect(() => {
    if (!lazy || ready) return
    const el = host.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReady(true)
          io.disconnect()
        }
      },
      { rootMargin: "160px 0px", threshold: 0.01 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [lazy, ready])

  return (
    <div ref={host} className={cn("absolute inset-0", className)}>
      {ready && (
        <Canvas3D
          plain
          studio
          autoRotate
          background={background}
          className="!absolute inset-0 h-full w-full min-h-0"
          cameraPosition={cameraPosition}
          onReady={onReady}
        >
          <group position={[1.15, 0.05, 0]}>
            <HardwareScene
              placedIds={HARDWARE_LAB_PARTS.map((p) => p.id)}
              exploded={exploded}
              onInfo={(text) => onPartInfo?.(text)}
              onTaskProgress={() => {}}
            />
          </group>
        </Canvas3D>
      )}
    </div>
  )
}
