import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { B2B_CLIENTS, BRAND_TRUST_PILLARS } from '@/data/limpiox'

const MARQUEE_CLIENTS = [...B2B_CLIENTS, ...B2B_CLIENTS, ...B2B_CLIENTS]

export function TrustAndClients() {
    const trackRef = useRef(null)
    const [isPaused, setIsPaused] = useState(false)
    const [isDragging, setIsDragging] = useState(false)

    const dragRef = useRef({
        active: false,
        startX: 0,
        startScrollLeft: 0,
    })

    useEffect(() => {
        const el = trackRef.current
        if (!el) return undefined

        // Posicionar inicialmente en el bloque central para permitir arrastre fluido hacia ambos lados
        if (el.scrollLeft === 0 && el.scrollWidth > el.clientWidth) {
            el.scrollLeft = el.scrollWidth / 3
        }

        let frameId
        const speedPxPerFrame = 0.55

        const step = () => {
            if (!isPaused && !dragRef.current.active && el.scrollWidth > el.clientWidth) {
                el.scrollLeft += speedPxPerFrame
                const singleLoopWidth = el.scrollWidth / 3
                if (el.scrollLeft >= singleLoopWidth * 2) {
                    el.scrollLeft -= singleLoopWidth
                }
            }
            frameId = window.requestAnimationFrame(step)
        }

        frameId = window.requestAnimationFrame(step)
        return () => window.cancelAnimationFrame(frameId)
    }, [isPaused])

    const handlePointerDown = (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        const el = trackRef.current
        if (!el) return

        dragRef.current = {
            active: true,
            startX: event.clientX,
            startScrollLeft: el.scrollLeft,
        }
        setIsDragging(true)
        setIsPaused(true)
    }

    useEffect(() => {
        const handlePointerMove = (event) => {
            const state = dragRef.current
            const el = trackRef.current
            if (!state.active || !el) return

            const deltaX = event.clientX - state.startX
            el.scrollLeft = state.startScrollLeft - deltaX

            const singleLoopWidth = el.scrollWidth / 3
            if (singleLoopWidth > 0) {
                if (el.scrollLeft <= singleLoopWidth * 0.25) {
                    el.scrollLeft += singleLoopWidth
                    state.startScrollLeft += singleLoopWidth
                } else if (el.scrollLeft >= singleLoopWidth * 2.25) {
                    el.scrollLeft -= singleLoopWidth
                    state.startScrollLeft -= singleLoopWidth
                }
            }
        }

        const handlePointerUp = () => {
            if (!dragRef.current.active) return
            dragRef.current.active = false
            setIsDragging(false)
            window.setTimeout(() => setIsPaused(false), 1200)
        }

        window.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerup', handlePointerUp)
        window.addEventListener('pointercancel', handlePointerUp)
        return () => {
            window.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerup', handlePointerUp)
            window.removeEventListener('pointercancel', handlePointerUp)
        }
    }, [])

    return (
        <section id="nosotros" className="relative overflow-hidden bg-white py-12 sm:py-16">
            <BubblesBackdrop variant="cyan" density="balanced" />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
                {/* Bloque de respaldo y unidad móvil real */}
                <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7 space-y-4">
                        <div data-bubble-obstacle="true" className="inline-block rounded-2xl">
                            <Badge variant="cyan">Respaldo comprobado en Perú</Badge>
                        </div>
                        <h2 data-bubble-obstacle="true" className="text-2xl sm:text-4xl font-black tracking-tight text-[#323D4A]">
                            Confianza real antes de abrir las puertas de tu hogar
                        </h2>
                        <p data-bubble-obstacle="true" className="text-sm sm:text-base leading-relaxed text-[#54595F]">
                            En LIMPIOX combinamos tres décadas de experiencia con protocolos formales de
                            seguridad, acreditación sanitaria y{' '}
                            <strong className="font-bold text-[#323D4A]">
                                servicio a domicilio totalmente gratuito
                            </strong>{' '}
                            en todos los distritos de Lima y Callao y Playas del Sur.
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2 pt-2">
                            {BRAND_TRUST_PILLARS.map((pillar) => (
                                <Card
                                    key={pillar.title}
                                    data-bubble-obstacle="true"
                                    className="flex items-start gap-3.5 p-4 border-[#E2ECF1] bg-white/90 shadow-sm"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E2ECF1] p-2">
                                        <img
                                            src={pillar.icon}
                                            alt=""
                                            loading="lazy"
                                            className="h-7 w-7 object-contain"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-extrabold text-[#323D4A]">
                                            {pillar.title}
                                        </h3>
                                        <p className="mt-0.5 text-xs leading-relaxed text-[#54595F]">
                                            {pillar.description}
                                        </p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div data-bubble-obstacle="true" className="overflow-hidden rounded-3xl border border-[#E2ECF1] bg-[#F4F9FB] shadow-sm">
                            <div className="p-4">
                                <img
                                    src="/images/servicios/movilidad-limpiox.avif"
                                    alt="Unidad móvil oficial de LIMPIOX equipada para servicio a domicilio gratuito"
                                    loading="lazy"
                                    className="w-full h-auto rounded-2xl object-contain"
                                />
                                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                                    <span className="text-xs font-bold text-[#323D4A]">
                                        Atención a domicilio sin costo de traslado
                                    </span>
                                    <span className="text-xs font-semibold text-[#0D7D92]">
                                        Boleta y Factura electrónica
                                    </span>
                                </div>
                            </div>
                            <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                        </div>
                    </div>
                </div>

                {/* Principales clientes B2B reales: carrusel continuo sin bordes cortados y con arrastre manual */}
                <div
                    id="clientes"
                    data-bubble-obstacle="true"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => {
                        if (!dragRef.current.active) setIsPaused(false)
                    }}
                    onFocusCapture={() => setIsPaused(true)}
                    onBlurCapture={() => setIsPaused(false)}
                    className="overflow-hidden rounded-3xl border border-[#E2ECF1] bg-[#F4F9FB]/60"
                >
                    <div className="p-6 sm:p-8">
                        <div className="text-center max-w-2xl mx-auto mb-6">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                Trayectoria institucional
                            </span>
                            <h3 className="mt-1 text-xl sm:text-2xl font-black text-[#323D4A]">
                                Principales clientes que confían en LIMPIOX
                            </h3>
                        </div>

                        <div className="overflow-hidden">
                            <div
                                ref={trackRef}
                                onPointerDown={handlePointerDown}
                                onTouchStart={() => setIsPaused(true)}
                                onTouchEnd={() => window.setTimeout(() => setIsPaused(false), 1200)}
                                style={{ touchAction: 'pan-y' }}
                                className={`no-scrollbar flex gap-4 overflow-x-auto select-none ${
                                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                                }`}
                                aria-label="Carrusel arrastrable de logos de principales clientes de LIMPIOX"
                            >
                                {MARQUEE_CLIENTS.map((client, idx) => (
                                    <div
                                        key={`${client.name}-${idx}`}
                                        className="flex h-20 w-[calc((100%-16px)/2)] sm:w-[calc((100%-48px)/4)] lg:w-[calc((100%-80px)/6)] shrink-0 items-center justify-center rounded-2xl border border-[#E2ECF1] bg-white p-3.5"
                                    >
                                        <img
                                            src={client.logo}
                                            alt={`Logo de ${client.name}`}
                                            draggable={false}
                                            loading="lazy"
                                            className="max-h-12 w-auto object-contain pointer-events-none"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <PanelFoamFooter accent="magenta" baseColor="#EAF8FB" />
                </div>
            </div>
        </section>
    )
}
