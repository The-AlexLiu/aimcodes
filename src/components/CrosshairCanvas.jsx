import { useEffect, useMemo, useRef } from 'react'
import { parseCrosshairCode } from '../utils/crosshairCode.js'
import { crosshairRects } from '../utils/crosshairRects.js'

export default function CrosshairCanvas({ crosshair, scale = 1, className = '', label }) {
  const canvasRef = useRef(null)
  const parsed = useMemo(() => {
    try {
      return parseCrosshairCode(crosshair.code, { fallbackColor: crosshair.color })
    } catch {
      return {
        color: crosshair.color || '#ffffff',
        settings: {
          outline: { enabled: true, opacity: 1, thickness: 1 },
          inner: { enabled: false },
          outer: { enabled: false },
          dot: { enabled: true, opacity: 1, size: 2 },
        },
      }
    }
  }, [crosshair])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, rect.width, rect.height)

      for (const shape of crosshairRects(parsed, scale, rect.width / 2, rect.height / 2)) {
        ctx.fillStyle = shape.fill
        ctx.globalAlpha = shape.opacity
        ctx.fillRect(shape.x, shape.y, shape.width, shape.height)
      }
      ctx.globalAlpha = 1
    }

    const observer = new ResizeObserver(render)
    observer.observe(canvas)
    render()
    return () => observer.disconnect()
  }, [parsed, scale])

  return (
    <canvas ref={canvasRef} className={`crosshair-canvas ${className}`} role="img" aria-label={label || crosshair.name}>
      {label || crosshair.name}
    </canvas>
  )
}
