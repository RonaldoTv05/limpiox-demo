import { useEffect, useMemo, useRef, useState } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    MessageCircle,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { InstagramIcon } from '@/components/ui/instagram-icon'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { INSTAGRAM_GALLERY } from '@/data/limpiox'
import {
    LIMPIOX_INSTAGRAM_URL,
    buildQuoteMessage,
    buildWhatsAppUrl,
} from '@/lib/whatsapp'

const GALLERY_FILTERS = [
    { id: 'all', label: 'Todas (12)' },
    { id: 'clientes', label: 'Clientes' },
    { id: 'equipo', label: 'Equipo en acción' },
    { id: 'marca', label: 'Marca y tips' },
]

export function InstagramGallery() {
    const [filter, setFilter] = useState('all')
    const [activePage, setActivePage] = useState(0)
    const [isDesktop, setIsDesktop] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth >= 640 : true
    )
    const [dragOffset, setDragOffset] = useState(0)
    const [isDragging, setIsDragging] = useState(false)

    const [filterAnimateRef] = useAutoAnimate({ duration: 220 })
    const viewportRef = useRef(null)
    const dragRef = useRef({
        active: false,
        startX: 0,
        lastOffset: 0,
        didDrag: false,
    })

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 640px)')
        const update = () => setIsDesktop(mq.matches)
        update()
        mq.addEventListener('change', update)
        return () => mq.removeEventListener('change', update)
    }, [])

    const visibleItems = useMemo(
        () =>
            filter === 'all'
                ? INSTAGRAM_GALLERY
                : INSTAGRAM_GALLERY.filter((item) => item.category === filter),
        [filter]
    )

    // 2x3 (6 tarjetas) en escritorio/tablet y 2x2 (4 tarjetas) en móvil
    const pageSize = isDesktop ? 6 : 4

    const pages = useMemo(() => {
        const chunks = []
        for (let i = 0; i < visibleItems.length; i += pageSize) {
            chunks.push(visibleItems.slice(i, i + pageSize))
        }
        return chunks
    }, [visibleItems, pageSize])

    useEffect(() => {
        if (activePage >= pages.length) {
            setActivePage(0)
        }
    }, [activePage, pages.length])

    const handleFilterChange = (nextFilter) => {
        setFilter(nextFilter)
        setActivePage(0)
        setDragOffset(0)
    }

    const totalPages = pages.length
    const prevPage = () => setActivePage((p) => (p === 0 ? totalPages - 1 : p - 1))
    const nextPage = () => setActivePage((p) => (p + 1) % totalPages)

    const handlePointerDown = (event) => {
        if (totalPages <= 1) return
        if (event.pointerType === 'mouse' && event.button !== 0) return
        dragRef.current = {
            active: true,
            startX: event.clientX,
            lastOffset: 0,
            didDrag: false,
        }
        setIsDragging(true)
    }

    useEffect(() => {
        const handlePointerMove = (event) => {
            const state = dragRef.current
            if (!state.active) return
            const deltaX = event.clientX - state.startX
            if (Math.abs(deltaX) > 6) {
                state.didDrag = true
            }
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
                setActivePage((p) => (p + 1) % Math.max(pages.length, 1))
            } else if (delta > threshold) {
                setActivePage((p) => (p === 0 ? Math.max(pages.length - 1, 0) : p - 1))
            }

            state.active = false
            setIsDragging(false)
            setDragOffset(0)
            window.setTimeout(() => {
                dragRef.current.didDrag = false
            }, 100)
        }

        window.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerup', handlePointerUp)
        window.addEventListener('pointercancel', handlePointerUp)
        return () => {
            window.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerup', handlePointerUp)
            window.removeEventListener('pointercancel', handlePointerUp)
        }
    }, [pages.length])

    const handleClickCapture = (event) => {
        if (dragRef.current.didDrag) {
            event.preventDefault()
            event.stopPropagation()
        }
    }

    const reserveWhatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: 'Promociones y reservas LIMPIOX',
            notes: 'Quisiera información sobre promociones vigentes y reservas a domicilio.',
        })
    )

    return (
        <section id="galeria" className="relative overflow-hidden bg-white py-8 sm:py-10">
            <BubblesBackdrop variant="magenta" density="balanced" />

            <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-5">
                    <div data-bubble-obstacle="true" className="max-w-xl space-y-1.5">
                        <Badge variant="default">Comunidad real @limpiox_peru</Badge>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#323D4A]">
                            Visítanos en Instagram
                        </h2>
                        <p className="text-xs sm:text-sm text-[#54595F]">
                            Visitas reales a domicilio, técnicos con EPP y certificación APEDELI.
                        </p>
                    </div>

                    <div
                        data-bubble-obstacle="true"
                        className="flex flex-wrap items-center justify-between lg:justify-end gap-2"
                    >
                        <div className="flex flex-wrap items-center gap-1.5">
                            {GALLERY_FILTERS.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleFilterChange(item.id)}
                                    className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all ${
                                        filter === item.id
                                            ? 'bg-[#323D4A] text-white shadow-sm'
                                            : 'bg-[#F4F9FB] text-[#54595F] hover:bg-[#E2ECF1]'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="flex items-center gap-1.5 pl-1">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    aria-label="Grupo anterior de fotos"
                                    onClick={prevPage}
                                    className="h-8 w-8"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <span className="min-w-[42px] text-center text-xs font-extrabold text-[#323D4A]">
                                    {activePage + 1}/{totalPages}
                                </span>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    aria-label="Siguiente grupo de fotos"
                                    onClick={nextPage}
                                    className="h-8 w-8"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Viewport 2x3 compacto arrastrable sin tarjetas cortadas en los bordes */}
                <div ref={filterAnimateRef} data-bubble-obstacle="true">
                    <div
                        ref={viewportRef}
                        onPointerDown={handlePointerDown}
                        onClickCapture={handleClickCapture}
                        style={{ touchAction: 'pan-y' }}
                        className={`w-full overflow-hidden select-none ${
                            totalPages > 1
                                ? isDragging
                                    ? 'cursor-grabbing'
                                    : 'cursor-grab'
                                : ''
                        }`}
                        aria-label="Galería de Instagram 2 por 3 arrastrable"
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
                                    key={`${filter}-page-${pageIdx}`}
                                    aria-hidden={pageIdx !== activePage}
                                    className="w-full shrink-0 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3"
                                >
                                    {pageItems.map((post) => (
                                        <a
                                            key={post.id}
                                            href={post.url}
                                            draggable={false}
                                            tabIndex={pageIdx === activePage ? 0 : -1}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB] shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                                        >
                                            <div className="h-36 sm:h-44 overflow-hidden">
                                                <img
                                                    src={post.image}
                                                    alt={post.alt}
                                                    draggable={false}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover object-[50%_18%] pointer-events-none transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>
                                            <div className="flex items-center justify-between gap-2 bg-white px-2.5 sm:px-3 py-2 border-t border-[#E2ECF1]">
                                                <div className="min-w-0">
                                                    <p className="truncate text-[11px] sm:text-xs font-extrabold text-[#323D4A]">
                                                        {post.title}
                                                    </p>
                                                    <p className="text-[10px] sm:text-[11px] font-semibold text-[#0D7D92]">
                                                        {post.categoryLabel}
                                                    </p>
                                                </div>
                                                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#54595F] group-hover:text-[#FF2776]" />
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Control claro para ver el resto de publicaciones cuando hay más de 1 página */}
                {totalPages > 1 && (
                    <div className="mt-3 flex items-center justify-center gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={nextPage}
                            className="h-8 text-xs font-bold"
                        >
                            {activePage + 1 < totalPages
                                ? `Ver más publicaciones (${activePage + 2}/${totalPages})`
                                : 'Volver al inicio de la galería'}
                            <ArrowRight className="h-3.5 w-3.5 text-[#FF2776]" />
                        </Button>
                    </div>
                )}

                {/* Franja inferior compacta conservada tal cual */}
                <div
                    data-bubble-obstacle="true"
                    className="mt-3.5 rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB] px-4 sm:px-5 py-3 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm"
                >
                    <p className="text-xs sm:text-sm font-bold text-[#323D4A] text-center md:text-left">
                        Más información de promociones y reservas aquí
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                        <Button asChild size="sm" variant="default">
                            <a href="#promociones">
                                Ver promociones
                                <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                        </Button>
                        <Button asChild size="sm" variant="cyan">
                            <a href={reserveWhatsappHref} target="_blank" rel="noopener noreferrer">
                                <MessageCircle className="h-3.5 w-3.5" />
                                Reservar
                            </a>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                            <a href={LIMPIOX_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                                <InstagramIcon className="h-3.5 w-3.5 text-[#FF2776]" />
                                @limpiox_peru
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
