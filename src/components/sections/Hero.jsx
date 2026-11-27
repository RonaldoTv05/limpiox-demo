import { useCallback, useEffect, useRef, useState } from 'react'
import {
    ArrowDown,
    Award,
    Calendar,
    CheckCircle2,
    MapPin,
    MessageCircle,
    Phone,
    ShieldCheck,
    Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { HERO_SLIDES } from '@/data/limpiox'
import {
    LIMPIOX_PHONE_DISPLAY,
    LIMPIOX_TEL_URI,
    buildQuoteMessage,
    buildWhatsAppUrl,
} from '@/lib/whatsapp'

export function Hero() {
    const [activeSlide, setActiveSlide] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const [dragOffset, setDragOffset] = useState(0)
    const [isDragging, setIsDragging] = useState(false)

    const viewportRef = useRef(null)
    const dragStateRef = useRef({
        active: false,
        startX: 0,
        lastOffset: 0,
        didDrag: false,
    })

    useEffect(() => {
        if (isPaused || isDragging) return undefined
        const timer = window.setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
        }, 6200)
        return () => window.clearInterval(timer)
    }, [isPaused, isDragging])

    const goToSlide = useCallback((nextIndex) => {
        const total = HERO_SLIDES.length
        setActiveSlide(((nextIndex % total) + total) % total)
    }, [])

    const handlePointerDown = (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        dragStateRef.current = {
            active: true,
            startX: event.clientX,
            lastOffset: 0,
            didDrag: false,
        }
        setIsDragging(true)
        setIsPaused(true)
    }

    useEffect(() => {
        const handlePointerMove = (event) => {
            const state = dragStateRef.current
            if (!state.active) return
            const deltaX = event.clientX - state.startX
            if (Math.abs(deltaX) > 6) {
                state.didDrag = true
            }
            state.lastOffset = deltaX
            setDragOffset(deltaX)
        }

        const handlePointerUp = () => {
            const state = dragStateRef.current
            if (!state.active) return

            const viewportWidth = viewportRef.current?.clientWidth || 600
            const threshold = Math.min(90, viewportWidth * 0.14)
            const delta = state.lastOffset

            if (delta < -threshold) {
                setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
            } else if (delta > threshold) {
                setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
            }

            state.active = false
            setIsDragging(false)
            setDragOffset(0)
            window.setTimeout(() => {
                dragStateRef.current.didDrag = false
                setIsPaused(false)
            }, 120)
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

    const handleClickCapture = (event) => {
        if (dragStateRef.current.didDrag) {
            event.preventDefault()
            event.stopPropagation()
        }
    }

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowRight') {
            goToSlide(activeSlide + 1)
        } else if (event.key === 'ArrowLeft') {
            goToSlide(activeSlide - 1)
        }
    }

    return (
        <section
            id="inicio"
            tabIndex={0}
            aria-label="Carrusel principal de LIMPIOX (arrastra a izquierda o derecha para cambiar)"
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
                if (!dragStateRef.current.active) setIsPaused(false)
            }}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            className="relative overflow-hidden limpiox-hero-gradient pt-24 pb-20 sm:pt-28 sm:pb-28 text-white focus:outline-none"
        >
            {/* Textura sutil real de burbujas de LIMPIOX */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20 mix-blend-lighten"
                style={{ backgroundImage: "url('/images/brand/burbujas-fondo.jpg')" }}
            />

            {/* Viewport estricto sin padding interno para que nunca asomen bordes de slides adyacentes */}
            <div className="relative z-10 mx-auto max-w-7xl">
                <div
                    ref={viewportRef}
                    onPointerDown={handlePointerDown}
                    onClickCapture={handleClickCapture}
                    style={{ touchAction: 'pan-y' }}
                    className={`w-full overflow-hidden select-none ${
                        isDragging ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                >
                    <div
                        className={`flex ${
                            isDragging
                                ? 'transition-none'
                                : 'transition-transform duration-500 ease-out'
                        }`}
                        style={{
                            transform: `translate3d(calc(-${activeSlide * 100}% + ${dragOffset}px), 0, 0)`,
                        }}
                    >
                        {HERO_SLIDES.map((slide, idx) => {
                            const isActive = idx === activeSlide
                            const HeadingTag = isActive ? 'h1' : 'h2'
                            const whatsappHref = buildWhatsAppUrl(
                                buildQuoteMessage({
                                    service: slide.whatsappService,
                                    notes: slide.whatsappNotes,
                                })
                            )

                            return (
                                <div
                                    key={slide.id}
                                    aria-hidden={!isActive}
                                    className="w-full shrink-0 overflow-hidden px-4 sm:px-6 lg:px-8 py-2"
                                >
                                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                                        {/* Columna izquierda sincronizada */}
                                        <div className="lg:col-span-7 space-y-5">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge className="bg-white/15 text-white border-white/30 backdrop-blur-sm">
                                                    <ShieldCheck className="h-3.5 w-3.5" />
                                                    {slide.eyebrow}
                                                </Badge>
                                                <Badge className="bg-white/15 text-white border-white/30 backdrop-blur-sm">
                                                    <MapPin className="h-3.5 w-3.5" />
                                                    {slide.secondaryEyebrow}
                                                </Badge>
                                            </div>

                                            <HeadingTag className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black leading-[1.08] tracking-tight">
                                                {slide.title}
                                            </HeadingTag>

                                            <p className="max-w-2xl text-sm sm:text-lg font-medium leading-relaxed text-white/95">
                                                {slide.description}
                                            </p>

                                            <ul className="grid gap-2 sm:grid-cols-2 text-xs sm:text-sm font-semibold text-white/95">
                                                {slide.bullets.map((bullet) => (
                                                    <li key={bullet} className="flex items-center gap-2">
                                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#32C3DC] fill-white" />
                                                        <span>{bullet}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                                <Button
                                                    asChild
                                                    size="lg"
                                                    variant="white"
                                                    className="text-[#E20019] font-extrabold shadow-lg"
                                                >
                                                    <a
                                                        href={whatsappHref}
                                                        draggable={false}
                                                        tabIndex={isActive ? 0 : -1}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <MessageCircle className="h-5 w-5 text-[#FF2776]" />
                                                        {slide.ctaLabel}
                                                    </a>
                                                </Button>

                                                <Button asChild size="lg" variant="outlineWhite">
                                                    <a
                                                        href={slide.secondaryCtaHref}
                                                        draggable={false}
                                                        tabIndex={isActive ? 0 : -1}
                                                    >
                                                        {slide.secondaryCtaLabel}
                                                        <ArrowDown className="h-4 w-4" />
                                                    </a>
                                                </Button>

                                                <a
                                                    href={LIMPIOX_TEL_URI}
                                                    draggable={false}
                                                    tabIndex={isActive ? 0 : -1}
                                                    className="inline-flex items-center gap-2 px-3 py-2 text-sm font-bold text-white/95 hover:text-white underline-offset-4 hover:underline"
                                                >
                                                    <Phone className="h-4 w-4" />
                                                    {LIMPIOX_PHONE_DISPLAY}
                                                </a>
                                            </div>
                                        </div>

                                        {/* Columna derecha sincronizada */}
                                        <div className="lg:col-span-5">
                                            {slide.type === 'colchones' && (
                                                <div className="rounded-3xl bg-white p-4 sm:p-5 text-[#323D4A] shadow-xl">
                                                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2ECF1]">
                                                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                                            Antes y Ahora
                                                        </span>
                                                        <Badge variant="cyan">{slide.visualBadge}</Badge>
                                                    </div>
                                                    <div className="my-3 overflow-hidden rounded-2xl bg-[#F4F9FB]">
                                                        <img
                                                            src={slide.image}
                                                            alt={slide.imageAlt}
                                                            draggable={false}
                                                            loading="eager"
                                                            className="w-full h-48 sm:h-52 object-contain bg-white pointer-events-none"
                                                        />
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-2.5 text-left">
                                                        <div className="rounded-xl bg-[#F4F9FB] p-3">
                                                            <p className="text-xs font-extrabold text-[#323D4A]">
                                                                Servicio Desinféx
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                100% en seco · Anti-ácaros
                                                            </p>
                                                        </div>
                                                        <div className="rounded-xl bg-[#FF2776]/8 border border-[#FF2776]/20 p-3">
                                                            <p className="text-xs font-extrabold text-[#E20019]">
                                                                Lavado Profundo Premium
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                Desmanchado + Secado total
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {slide.type === 'muebles' && (
                                                <div className="rounded-3xl bg-white p-4 sm:p-5 text-[#323D4A] shadow-xl">
                                                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2ECF1]">
                                                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                                            Tapicería a domicilio
                                                        </span>
                                                        <Badge variant="cyan">{slide.visualBadge}</Badge>
                                                    </div>
                                                    <div className="my-3 overflow-hidden rounded-2xl bg-[#F4F9FB]">
                                                        <img
                                                            src={slide.image}
                                                            alt={slide.imageAlt}
                                                            draggable={false}
                                                            className="w-full h-48 sm:h-52 object-cover pointer-events-none"
                                                        />
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-2.5 text-left">
                                                        <div className="rounded-xl bg-[#F4F9FB] p-3">
                                                            <p className="text-xs font-extrabold text-[#323D4A]">
                                                                Variedad y cantidad
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                Descuento por conjunto
                                                            </p>
                                                        </div>
                                                        <div className="rounded-xl bg-[#FF2776]/8 border border-[#FF2776]/20 p-3">
                                                            <p className="text-xs font-extrabold text-[#E20019]">
                                                                Domicilio gratuito
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                Sin costo de traslado
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {slide.type === 'certifications' && (
                                                <div className="rounded-3xl bg-white p-4 sm:p-5 text-[#323D4A] shadow-xl space-y-3">
                                                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2ECF1]">
                                                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                                            Respaldo LIMPIOX
                                                        </span>
                                                        <Badge variant="cyan">30 años</Badge>
                                                    </div>
                                                    <div className="rounded-2xl bg-[#F4F9FB] border border-[#E2ECF1] p-3.5 flex items-center gap-3">
                                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF2776]/10 text-[#FF2776]">
                                                            <Award className="h-6 w-6" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-black text-[#323D4A]">
                                                                APEDELI y MINSA
                                                            </p>
                                                            <p className="text-xs text-[#54595F]">
                                                                Certificado APEDELI 00327-2021 y acreditación sanitaria.
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-2.5 text-left">
                                                        <div className="rounded-xl bg-[#F4F9FB] p-3">
                                                            <p className="text-xs font-extrabold text-[#323D4A]">
                                                                Seguro SCTR y EPP
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                Técnicos asegurados y protegidos
                                                            </p>
                                                        </div>
                                                        <div className="rounded-xl bg-[#F4F9FB] p-3">
                                                            <p className="text-xs font-extrabold text-[#323D4A]">
                                                                Personal identificado
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                DNI, fotocheck y polígrafo
                                                            </p>
                                                        </div>
                                                        <div className="rounded-xl bg-[#F4F9FB] p-3">
                                                            <p className="text-xs font-extrabold text-[#323D4A]">
                                                                Boleta y factura
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                Comprobantes electrónicos
                                                            </p>
                                                        </div>
                                                        <div className="rounded-xl bg-[#FF2776]/8 border border-[#FF2776]/20 p-3">
                                                            <p className="text-xs font-extrabold text-[#E20019]">
                                                                Todo tipo de pago
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F] mt-0.5">
                                                                Al finalizar, sin recargo
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {slide.type === 'coverage' && (
                                                <div className="rounded-3xl bg-white p-4 sm:p-5 text-[#323D4A] shadow-xl space-y-3">
                                                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2ECF1]">
                                                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                                            Mapa de cobertura
                                                        </span>
                                                        <Badge variant="cyan">Domicilio GRATIS</Badge>
                                                    </div>
                                                    <div className="overflow-hidden rounded-2xl border border-[#32C3DC]/30 bg-gradient-to-br from-[#F4F9FB] via-white to-[#32C3DC]/12 p-3">
                                                        <svg
                                                            viewBox="0 0 360 135"
                                                            aria-label="Mapa visual de cobertura en Lima y Callao"
                                                            className="w-full h-32 pointer-events-none"
                                                        >
                                                            <rect width="360" height="135" rx="14" fill="#FFFFFF" stroke="#E2ECF1" />
                                                            <path
                                                                d="M25 96 C70 68, 120 52, 180 50 C235 48, 285 32, 338 26"
                                                                stroke="#32C3DC"
                                                                strokeWidth="3"
                                                                strokeDasharray="6 4"
                                                                fill="none"
                                                            />
                                                            <circle cx="56" cy="74" r="8" fill="#32C3DC" />
                                                            <text x="56" y="102" textAnchor="middle" fill="#323D4A" fontSize="11" fontWeight="800">
                                                                Callao
                                                            </text>
                                                            <circle cx="138" cy="57" r="9" fill="#FF2776" />
                                                            <text x="138" y="36" textAnchor="middle" fill="#323D4A" fontSize="11" fontWeight="800">
                                                                Lima Centro
                                                            </text>
                                                            <circle cx="222" cy="49" r="8" fill="#323D4A" />
                                                            <text x="222" y="76" textAnchor="middle" fill="#323D4A" fontSize="11" fontWeight="800">
                                                                Norte y Este
                                                            </text>
                                                            <circle cx="308" cy="31" r="8" fill="#FF2776" />
                                                            <text x="294" y="60" textAnchor="middle" fill="#323D4A" fontSize="11" fontWeight="800">
                                                                Sur y Playas
                                                            </text>
                                                        </svg>
                                                    </div>
                                                    <div className="rounded-xl bg-[#FF2776]/8 border border-[#FF2776]/20 p-3 flex items-center justify-between gap-2">
                                                        <div>
                                                            <p className="text-xs font-black text-[#E20019]">
                                                                Servicio a domicilio totalmente gratuito
                                                            </p>
                                                            <p className="text-[11px] text-[#54595F]">
                                                                Todos los distritos de Lima y Callao sin costo de envío.
                                                            </p>
                                                        </div>
                                                        <Sparkles className="h-5 w-5 shrink-0 text-[#FF2776]" />
                                                    </div>
                                                </div>
                                            )}

                                            {slide.type === 'promo' && (
                                                <div className="rounded-3xl bg-white p-4 sm:p-5 text-[#323D4A] shadow-xl space-y-3">
                                                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2ECF1]">
                                                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                                            Temporada Colchones
                                                        </span>
                                                        <Badge variant="default">{slide.visualBadge}</Badge>
                                                    </div>
                                                    <div className="overflow-hidden rounded-2xl bg-[#F4F9FB]">
                                                        <img
                                                            src={slide.image}
                                                            alt={slide.imageAlt}
                                                            draggable={false}
                                                            className="w-full h-48 object-contain bg-white pointer-events-none"
                                                        />
                                                    </div>
                                                    <div className="rounded-xl bg-[#F4F9FB] p-3">
                                                        <p className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0D7D92]">
                                                            <Calendar className="h-3.5 w-3.5" />
                                                            Válido hasta el 15/12/2026
                                                        </p>
                                                        <p className="text-xs font-extrabold text-[#323D4A] truncate">
                                                            También 3x2 en Lavado Premium y Box Tarima gratis
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Onda orgánica en cascada de agua y espuma hacia la primera sección blanca */}
            <div aria-hidden="true" className="pointer-events-none select-none absolute inset-x-0 bottom-0 leading-none">
                <svg
                    viewBox="0 0 1440 108"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="block h-14 sm:h-20 w-full"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,34 C220,76 470,12 720,44 C980,76 1210,16 1440,42 L1440,108 L0,108 Z"
                        fill="#32C3DC"
                        fillOpacity="0.22"
                    />
                    <path
                        d="M0,50 C240,16 490,82 760,46 C1020,14 1230,68 1440,48 L1440,108 L0,108 Z"
                        fill="#FFFFFF"
                        fillOpacity="0.45"
                    />
                    <circle cx="190" cy="48" r="8" fill="#FFFFFF" fillOpacity="0.6" />
                    <circle cx="215" cy="52" r="5" fill="#FFFFFF" fillOpacity="0.55" />
                    <circle cx="640" cy="54" r="9" fill="#FFFFFF" fillOpacity="0.6" />
                    <circle cx="1060" cy="44" r="8" fill="#FFFFFF" fillOpacity="0.58" />
                    <circle cx="1085" cy="48" r="5" fill="#FFFFFF" fillOpacity="0.5" />
                    <path
                        d="M0,62 C250,98 500,40 750,66 C1010,92 1230,44 1440,64 L1440,108 L0,108 Z"
                        fill="#FFFFFF"
                    />
                </svg>
            </div>
        </section>
    )
}
