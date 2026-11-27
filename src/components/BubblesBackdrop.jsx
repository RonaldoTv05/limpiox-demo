import { useEffect, useMemo, useRef } from 'react'

const DESKTOP_BUBBLES = [
    { xPct: 0.04, yPct: 0.12, size: 62, vx: 22, vy: 17, color: 'cyan', opacity: 0.82 },
    { xPct: 0.92, yPct: 0.1, size: 74, vx: -20, vy: 19, color: 'magenta', opacity: 0.72 },
    { xPct: 0.16, yPct: 0.86, size: 48, vx: 25, vy: -18, color: 'magenta', opacity: 0.75 },
    { xPct: 0.84, yPct: 0.85, size: 64, vx: -23, vy: -16, color: 'cyan', opacity: 0.8 },
    { xPct: 0.49, yPct: 0.06, size: 38, vx: 19, vy: 24, color: 'cyan', opacity: 0.76 },
    { xPct: 0.95, yPct: 0.48, size: 52, vx: -21, vy: -20, color: 'cyan', opacity: 0.78 },
    { xPct: 0.03, yPct: 0.5, size: 46, vx: 24, vy: -21, color: 'magenta', opacity: 0.7 },
    { xPct: 0.56, yPct: 0.93, size: 34, vx: -18, vy: -23, color: 'magenta', opacity: 0.74 },
    { xPct: 0.31, yPct: 0.08, size: 28, vx: 27, vy: 20, color: 'cyan', opacity: 0.75 },
    { xPct: 0.71, yPct: 0.08, size: 32, vx: -25, vy: 22, color: 'magenta', opacity: 0.7 },
    { xPct: 0.09, yPct: 0.34, size: 24, vx: 28, vy: 16, color: 'cyan', opacity: 0.72 },
    { xPct: 0.91, yPct: 0.7, size: 26, vx: -24, vy: -19, color: 'magenta', opacity: 0.72 },
    { xPct: 0.37, yPct: 0.92, size: 44, vx: 20, vy: -22, color: 'cyan', opacity: 0.76 },
    { xPct: 0.65, yPct: 0.52, size: 22, vx: -26, vy: 21, color: 'cyan', opacity: 0.68 },
]

function getBubbleVisualStyle(color, variant) {
    const isCyan = variant === 'cyan' || (variant !== 'magenta' && color === 'cyan')

    if (isCyan) {
        return {
            background:
                'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.45) 26%, rgba(50,195,220,0.22) 64%, rgba(50,195,220,0.46) 92%, rgba(255,39,118,0.26) 100%)',
            border: '1.5px solid rgba(50, 195, 220, 0.58)',
            boxShadow:
                'inset 0 3px 10px rgba(255,255,255,0.9), inset -3px -4px 10px rgba(50,195,220,0.28), 0 4px 14px rgba(50,195,220,0.16)',
        }
    }

    return {
        background:
            'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.42) 26%, rgba(255,39,118,0.16) 64%, rgba(255,39,118,0.38) 92%, rgba(50,195,220,0.28) 100%)',
        border: '1.5px solid rgba(255, 39, 118, 0.45)',
        boxShadow:
            'inset 0 3px 10px rgba(255,255,255,0.9), inset -3px -4px 10px rgba(255,39,118,0.22), 0 4px 14px rgba(255,39,118,0.13)',
    }
}

function FoamCornerCluster({ positionClass, flip = false }) {
    const dots = [
        { size: 22, x: 10, y: 12, cyan: true },
        { size: 15, x: 30, y: 8, cyan: false },
        { size: 18, x: 24, y: 26, cyan: true },
        { size: 12, x: 44, y: 18, cyan: true },
        { size: 14, x: 8, y: 34, cyan: false },
        { size: 10, x: 42, y: 34, cyan: false },
        { size: 11, x: 56, y: 10, cyan: true },
    ]
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute ${positionClass} h-24 w-28 opacity-80 ${
                flip ? '-scale-x-100 -scale-y-100' : ''
            }`}
        >
            {dots.map((d, idx) => (
                <span
                    key={idx}
                    className="absolute rounded-full"
                    style={{
                        width: d.size,
                        height: d.size,
                        left: d.x,
                        top: d.y,
                        background: d.cyan
                            ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(50,195,220,0.28))'
                            : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,39,118,0.22))',
                        border: d.cyan
                            ? '1px solid rgba(50,195,220,0.45)'
                            : '1px solid rgba(255,39,118,0.35)',
                    }}
                />
            ))}
        </div>
    )
}

function resolveCircleRectCollision(b, rect) {
    const r = b.size / 2
    const cx = b.x + r
    const cy = b.y + r

    const closestX = Math.max(rect.left, Math.min(cx, rect.right))
    const closestY = Math.max(rect.top, Math.min(cy, rect.bottom))

    const dx = cx - closestX
    const dy = cy - closestY
    const distSq = dx * dx + dy * dy

    if (distSq >= r * r) return false

    let nx = 0
    let ny = 0
    let penetration = 0

    if (distSq > 0.0001) {
        const dist = Math.sqrt(distSq)
        nx = dx / dist
        ny = dy / dist
        penetration = r - dist
    } else {
        const distLeft = Math.abs(cx - rect.left)
        const distRight = Math.abs(rect.right - cx)
        const distTop = Math.abs(cy - rect.top)
        const distBottom = Math.abs(rect.bottom - cy)
        const minDist = Math.min(distLeft, distRight, distTop, distBottom)

        if (minDist === distLeft) {
            nx = -1
            penetration = distLeft + r
        } else if (minDist === distRight) {
            nx = 1
            penetration = distRight + r
        } else if (minDist === distTop) {
            ny = -1
            penetration = distTop + r
        } else {
            ny = 1
            penetration = distBottom + r
        }
    }

    b.x += nx * penetration
    b.y += ny * penetration

    const dot = b.vx * nx + b.vy * ny
    if (dot < 0) {
        b.vx -= 2 * dot * nx
        b.vy -= 2 * dot * ny
        b.pulse = 1
    }
    return true
}

/**
 * Fondo didáctico de burbujas de jabón y espuma que flotan y rebotan
 * contra los bordes de la sección y contra tarjetas/paneles (`[data-bubble-obstacle]`).
 */
export function BubblesBackdrop({ variant = 'mixed', density = 'balanced' }) {
    const containerRef = useRef(null)
    const bubbleRefs = useRef([])

    const bubbles = useMemo(() => {
        const count = density === 'subtle' ? 10 : 14
        return DESKTOP_BUBBLES.slice(0, count)
    }, [density])

    useEffect(() => {
        const container = containerRef.current
        const sectionEl = container?.parentElement
        if (!container || !sectionEl) return undefined

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

        let isMobile = container.clientWidth < 640
        let cachedObstacles = []

        const measureObstacles = () => {
            const cRect = container.getBoundingClientRect()
            const nodes = sectionEl.querySelectorAll('[data-bubble-obstacle]')
            const next = []
            nodes.forEach((node) => {
                const r = node.getBoundingClientRect()
                if (r.width === 0 || r.height === 0) return
                next.push({
                    left: r.left - cRect.left,
                    top: r.top - cRect.top,
                    right: r.right - cRect.left,
                    bottom: r.bottom - cRect.top,
                })
            })
            cachedObstacles = next
        }

        const getScale = () => (isMobile ? 0.64 : 1)

        measureObstacles()

        const bodies = bubbles.map((cfg) => {
            const diameter = cfg.size * getScale()
            const maxW = Math.max(container.clientWidth - diameter, 16)
            const maxH = Math.max(container.clientHeight - diameter, 16)
            const body = {
                x: cfg.xPct * maxW,
                y: cfg.yPct * maxH,
                vx: cfg.vx * (isMobile ? 0.82 : 1),
                vy: cfg.vy * (isMobile ? 0.82 : 1),
                baseSize: cfg.size,
                size: diameter,
                pulse: 0,
            }
            for (let j = 0; j < cachedObstacles.length; j += 1) {
                resolveCircleRectCollision(body, cachedObstacles[j])
            }
            return body
        })

        const applyTransforms = () => {
            for (let i = 0; i < bodies.length; i += 1) {
                const el = bubbleRefs.current[i]
                if (!el) continue
                const b = bodies[i]
                const squish = b.pulse > 0 ? 1 + Math.sin(b.pulse * Math.PI) * 0.14 : 1
                const invSquish = b.pulse > 0 ? 1 - Math.sin(b.pulse * Math.PI) * 0.1 : 1
                el.style.width = `${b.size}px`
                el.style.height = `${b.size}px`
                el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) scale(${squish.toFixed(3)}, ${invSquish.toFixed(3)})`
            }
        }

        applyTransforms()
        if (prefersReduced) return undefined

        let isVisible = true
        let frameId = 0
        let lastTime = performance.now()

        const handleLayoutUpdate = () => {
            isMobile = container.clientWidth < 640
            const factor = getScale()
            measureObstacles()
            for (let i = 0; i < bodies.length; i += 1) {
                const b = bodies[i]
                b.size = b.baseSize * factor
                const maxX = Math.max(container.clientWidth - b.size, 0)
                const maxY = Math.max(container.clientHeight - b.size, 0)
                b.x = Math.min(Math.max(b.x, 0), maxX)
                b.y = Math.min(Math.max(b.y, 0), maxY)
            }
            applyTransforms()
        }

        const tick = (now) => {
            if (!isVisible) return
            const dt = Math.min((now - lastTime) / 1000, 0.045)
            lastTime = now

            const width = container.clientWidth
            const height = container.clientHeight

            for (let i = 0; i < bodies.length; i += 1) {
                if (isMobile && i >= 9) continue

                const b = bodies[i]
                b.x += b.vx * dt
                b.y += b.vy * dt
                if (b.pulse > 0) {
                    b.pulse = Math.max(0, b.pulse - dt * 4.5)
                }

                // Rebote contra los 4 bordes de la sección
                const maxX = Math.max(width - b.size, 0)
                const maxY = Math.max(height - b.size, 0)

                if (b.x <= 0) {
                    b.x = 0
                    b.vx = Math.abs(b.vx)
                    b.pulse = 1
                } else if (b.x >= maxX) {
                    b.x = maxX
                    b.vx = -Math.abs(b.vx)
                    b.pulse = 1
                }

                if (b.y <= 0) {
                    b.y = 0
                    b.vy = Math.abs(b.vy)
                    b.pulse = 1
                } else if (b.y >= maxY) {
                    b.y = maxY
                    b.vy = -Math.abs(b.vy)
                    b.pulse = 1
                }

                // Colisión círculo-rectángulo contra cuadros y paneles internos
                for (let j = 0; j < cachedObstacles.length; j += 1) {
                    resolveCircleRectCollision(b, cachedObstacles[j])
                }

                // Asegurar contención final dentro de los límites tras colisiones
                b.x = Math.min(Math.max(b.x, 0), maxX)
                b.y = Math.min(Math.max(b.y, 0), maxY)
            }

            applyTransforms()
            frameId = window.requestAnimationFrame(tick)
        }

        const intersectionObs = new IntersectionObserver(
            ([entry]) => {
                isVisible = Boolean(entry?.isIntersecting)
                window.cancelAnimationFrame(frameId)
                if (isVisible) {
                    measureObstacles()
                    lastTime = performance.now()
                    frameId = window.requestAnimationFrame(tick)
                }
            },
            { rootMargin: '220px' }
        )

        const resizeObs = new ResizeObserver(() => {
            handleLayoutUpdate()
        })

        let mutationRaf = 0
        const mutationObs = new MutationObserver(() => {
            window.cancelAnimationFrame(mutationRaf)
            mutationRaf = window.requestAnimationFrame(() => {
                measureObstacles()
            })
        })

        intersectionObs.observe(container)
        resizeObs.observe(sectionEl)
        mutationObs.observe(sectionEl, { childList: true, subtree: true })
        window.addEventListener('resize', handleLayoutUpdate, { passive: true })

        return () => {
            intersectionObs.disconnect()
            resizeObs.disconnect()
            mutationObs.disconnect()
            window.cancelAnimationFrame(mutationRaf)
            window.removeEventListener('resize', handleLayoutUpdate)
            window.cancelAnimationFrame(frameId)
        }
    }, [bubbles])

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
            {/* Halo ambiental limpio tipo espuma */}
            <div
                className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl opacity-65"
                style={{
                    background:
                        variant === 'magenta'
                            ? 'radial-gradient(circle, rgba(255,39,118,0.14), transparent 70%)'
                            : 'radial-gradient(circle, rgba(50,195,220,0.18), transparent 70%)',
                }}
            />
            <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-65"
                style={{
                    background:
                        variant === 'cyan'
                            ? 'radial-gradient(circle, rgba(50,195,220,0.18), transparent 70%)'
                            : 'radial-gradient(circle, rgba(255,39,118,0.14), transparent 70%)',
                }}
            />

            {/* Cúmulos decorativos de microburbujas/espuma en esquinas */}
            <FoamCornerCluster positionClass="top-3 left-3" />
            <FoamCornerCluster positionClass="bottom-3 right-3" flip />

            {/* Burbujas activas con colisión y rebote */}
            {bubbles.map((cfg, idx) => (
                <div
                    key={`${cfg.xPct}-${cfg.yPct}-${idx}`}
                    ref={(el) => {
                        bubbleRefs.current[idx] = el
                    }}
                    className={`absolute left-0 top-0 rounded-full will-change-transform ${
                        idx >= 9 ? 'hidden sm:block' : 'block'
                    }`}
                    style={{
                        opacity: cfg.opacity,
                        ...getBubbleVisualStyle(cfg.color, variant),
                    }}
                >
                    <span className="block h-[26%] w-[26%] translate-x-[46%] translate-y-[40%] rounded-full bg-white/95" />
                    <span className="block h-[11%] w-[11%] translate-x-[155%] translate-y-[150%] rounded-full bg-white/80" />
                </div>
            ))}
        </div>
    )
}
