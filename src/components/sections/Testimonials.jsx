import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { TESTIMONIALS_LITERAL } from '@/data/limpiox'

function GoogleMark() {
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
            <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
                fill="#34A853"
                d="M12 24c3.3 0 6.08-1.09 8.105-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.225 1.16-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.02 21.14 7.19 24 12 24Z"
            />
            <path
                fill="#FBBC05"
                d="M5.02 14.01A7.18 7.18 0 0 1 4.64 12c0-.7.13-1.38.38-2.01V6.85H1.01A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.01 5.15l4.01-3.14Z"
            />
            <path
                fill="#EA4335"
                d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.02 2.86 1.01 6.85l4.01 3.14c.98-2.95 3.73-5.24 6.98-5.24Z"
            />
        </svg>
    )
}

export function Testimonials() {
    const [activePage, setActivePage] = useState(0)
    const [perPage, setPerPage] = useState(() =>
        typeof window !== 'undefined' && window.innerWidth >= 768 ? 2 : 1
    )
    const [dragOffset, setDragOffset] = useState(0)
    const [isDragging, setIsDragging] = useState(false)

    const viewportRef = useRef(null)
    const dragRef = useRef({
        active: false,
        startX: 0,
        lastOffset: 0,
    })

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)')
        const update = () => setPerPage(mq.matches ? 2 : 1)
        update()
        mq.addEventListener('change', update)
        return () => mq.removeEventListener('change', update)
    }, [])

    const pages = useMemo(() => {
        const chunks = []
        for (let i = 0; i < TESTIMONIALS_LITERAL.length; i += perPage) {
            chunks.push(TESTIMONIALS_LITERAL.slice(i, i + perPage))
        }
        return chunks
    }, [perPage])

    const totalPages = pages.length

    useEffect(() => {
        if (activePage >= totalPages) {
            setActivePage(0)
        }
    }, [activePage, totalPages])

    const prevPage = () => setActivePage((p) => (p === 0 ? totalPages - 1 : p - 1))
    const nextPage = () => setActivePage((p) => (p + 1) % totalPages)

    const handlePointerDown = (event) => {
        if (totalPages <= 1) return
        if (event.pointerType === 'mouse' && event.button !== 0) return
        dragRef.current = {
            active: true,
            startX: event.clientX,
            lastOffset: 0,
        }
        setIsDragging(true)
    }

    useEffect(() => {
        const handlePointerMove = (event) => {
            const state = dragRef.current
            if (!state.active) return
            const deltaX = event.clientX - state.startX
            state.lastOffset = deltaX
            setDragOffset(deltaX)
        }

        const handlePointerUp = () => {
            const state = dragRef.current
            if (!state.active) return

            const width = viewportRef.current?.clientWidth || 500
            const threshold = Math.min(80, width * 0.14)
            const delta = state.lastOffset

            if (delta < -threshold) {
                setActivePage((p) => (p + 1) % Math.max(totalPages, 1))
            } else if (delta > threshold) {
                setActivePage((p) => (p === 0 ? Math.max(totalPages - 1, 0) : p - 1))
            }

            state.active = false
            setIsDragging(false)
            setDragOffset(0)
        }

        window.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerup', handlePointerUp)
        window.addEventListener('pointercancel', handlePointerUp)
        return () => {
            window.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerup', handlePointerUp)
            window.removeEventListener('pointercancel', handlePointerUp)
        }
    }, [totalPages])

    return (
        <section id="testimonios" className="relative overflow-hidden bg-[#EAF8FB] py-8 sm:py-12">
            <BubblesBackdrop variant="cyan" density="subtle" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                    data-bubble-obstacle="true"
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5"
                >
                    <div className="space-y-1.5">
                        <Badge variant="cyan" className="inline-flex items-center gap-1.5">
                            <GoogleMark />
                            Reseñas reales verificadas · Google
                        </Badge>
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#323D4A]">
                                Nuestros clientes opinan
                            </h2>
                            <p className="text-xs sm:text-sm text-[#54595F]">
                                Experiencias reales atendidas a domicilio por técnicos de LIMPIOX.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <Button
                            type="button"
                            variant="white"
                            size="icon"
                            aria-label="Opiniones anteriores"
                            onClick={prevPage}
                            className="h-8 w-8 border border-[#E2ECF1]"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="min-w-[40px] text-center text-xs font-extrabold text-[#323D4A]">
                            {activePage + 1}/{totalPages}
                        </span>
                        <Button
                            type="button"
                            variant="white"
                            size="icon"
                            aria-label="Siguientes opiniones"
                            onClick={nextPage}
                            className="h-8 w-8 border border-[#E2ECF1]"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Carrusel ancho y compacto sin cortes en los bordes */}
                <div
                    ref={viewportRef}
                    data-bubble-obstacle="true"
                    onPointerDown={handlePointerDown}
                    style={{ touchAction: 'pan-y' }}
                    className={`w-full overflow-hidden select-none ${
                        isDragging ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                    aria-label="Carrusel arrastrable de opiniones reales de clientes"
                >
                    <div
                        className={`flex ${
                            isDragging
                                ? 'transition-none'
                                : 'transition-transform duration-400 ease-out'
                        }`}
                        style={{
                            transform: `translate3d(calc(-${activePage * 100}% + ${dragOffset}px), 0, 0)`,
                        }}
                    >
                        {pages.map((pageItems, pageIdx) => (
                            <div
                                key={`testimonials-page-${pageIdx}`}
                                aria-hidden={pageIdx !== activePage}
                                className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
                            >
                                {pageItems.map((item) => (
                                    <Card
                                        key={item.id}
                                        className="flex flex-col justify-between overflow-hidden border-[#E2ECF1] bg-white shadow-sm"
                                    >
                                        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                                            <div className="space-y-2.5">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="flex items-center gap-2">
                                                        <GoogleMark />
                                                        <div
                                                            className="flex items-center gap-0.5"
                                                            aria-label={`Calificación de ${item.rating} sobre 5 estrellas`}
                                                        >
                                                            {Array.from({ length: item.rating }).map(
                                                                (_, idx) => (
                                                                    <Star
                                                                        key={idx}
                                                                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                                                    />
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                    <Quote className="h-4 w-4 text-[#32C3DC]" />
                                                </div>

                                                <blockquote className="whitespace-pre-line text-xs sm:text-[13.5px] leading-relaxed font-medium text-[#323D4A]">
                                                    “{item.text}”
                                                </blockquote>
                                            </div>

                                            <div className="mt-3.5 flex items-center gap-3 border-t border-[#E2ECF1] pt-3">
                                                <img
                                                    src={item.avatar}
                                                    alt={`Foto de ${item.author}`}
                                                    draggable={false}
                                                    loading="lazy"
                                                    className="h-10 w-10 rounded-full object-cover border border-[#E2ECF1] pointer-events-none"
                                                />
                                                <div>
                                                    <p className="text-xs sm:text-sm font-extrabold text-[#323D4A]">
                                                        {item.author}
                                                    </p>
                                                    <p className="text-[11px] font-semibold capitalize text-[#54595F]">
                                                        {item.role}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                                    </Card>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
