import { useEffect, useState } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    LIMPIOX_PHONE_DISPLAY,
    LIMPIOX_TEL_URI,
    buildQuoteMessage,
    buildWhatsAppUrl,
} from '@/lib/whatsapp'

const NAV_LINKS = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Antes y Después', href: '#antes-despues' },
    { label: 'Promociones', href: '#promociones' },
    { label: 'Opiniones', href: '#testimonios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Cotizar', href: '#cotizar' },
]

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileDrawerRef] = useAutoAnimate({ duration: 220 })

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 36)
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const quickWhatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: 'Cotización general LIMPIOX',
            notes: 'Quisiera información sobre disponibilidad a domicilio.',
        })
    )

    return (
        <header
            className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
                scrolled
                    ? 'bg-[#323D4A]/95 shadow-lg backdrop-blur-md border-b border-white/10'
                    : 'bg-transparent'
            }`}
        >
            <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <a
                    href="#inicio"
                    aria-label="Ir al inicio de LIMPIOX"
                    className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
                >
                    <img
                        src="/images/brand/logo-limpiox-header-blanco.png"
                        alt="LIMPIOX — Lavandería del Colchón"
                        className="h-9 sm:h-11 w-auto object-contain"
                    />
                </a>

                <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
                    {NAV_LINKS.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-full px-3.5 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-2.5">
                    <a
                        href={LIMPIOX_TEL_URI}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                    >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{LIMPIOX_PHONE_DISPLAY}</span>
                    </a>
                    <Button asChild variant="white" size="sm" className="text-[#E20019] font-bold">
                        <a href={quickWhatsappHref} target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="h-4 w-4 text-[#FF2776]" />
                            WhatsApp
                        </a>
                    </Button>
                </div>

                <button
                    type="button"
                    aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white lg:hidden hover:bg-white/20"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            <div ref={mobileDrawerRef} className="lg:hidden">
                {mobileOpen && (
                    <div className="border-t border-white/10 bg-[#323D4A] px-4 pb-6 pt-3 shadow-xl">
                        <nav aria-label="Menú móvil" className="flex flex-col gap-1">
                            {NAV_LINKS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>
                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                            <Button asChild variant="outlineWhite" size="sm">
                                <a href={LIMPIOX_TEL_URI}>
                                    <Phone className="h-4 w-4" />
                                    Llamar
                                </a>
                            </Button>
                            <Button asChild variant="default" size="sm">
                                <a href={quickWhatsappHref} target="_blank" rel="noopener noreferrer">
                                    <MessageCircle className="h-4 w-4" />
                                    WhatsApp
                                </a>
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}
