import { useState } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import { MapPin, MessageCircle, Phone, X } from 'lucide-react'
import { InstagramIcon } from '@/components/ui/instagram-icon'
import {
    LIMPIOX_INSTAGRAM_URL,
    LIMPIOX_PHONE_DISPLAY,
    LIMPIOX_TEL_URI,
    buildQuoteMessage,
    buildWhatsAppUrl,
} from '@/lib/whatsapp'

export function Footer() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [floatingRef] = useAutoAnimate({ duration: 200 })

    const whatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: 'Cotización LIMPIOX',
            notes: 'Quisiera agendar servicio a domicilio gratuito.',
        })
    )

    return (
        <footer className="bg-[#323D4A] text-white/85">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid gap-10 md:grid-cols-3">
                    <div className="space-y-4">
                        <img
                            src="/images/brand/logo-limpiox-footer.png"
                            alt="LIMPIOX — Lavandería del Colchón"
                            loading="lazy"
                            className="h-14 w-auto object-contain"
                        />
                        <p className="text-sm leading-relaxed text-white/75 max-w-sm">
                            Especialistas en lavado y desinfección a domicilio totalmente gratuito de
                            colchones, muebles, alfombras, cortinas, rollers y estores en Lima Metropolitana,
                            Callao y Playas del Sur.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                            Navegación
                        </h3>
                        <ul className="grid grid-cols-2 gap-2 text-sm">
                            <li>
                                <a href="#servicios" className="hover:text-[#32C3DC] transition-colors">
                                    Los 6 Servicios
                                </a>
                            </li>
                            <li>
                                <a href="#antes-despues" className="hover:text-[#32C3DC] transition-colors">
                                    Antes y Después
                                </a>
                            </li>
                            <li>
                                <a href="#promociones" className="hover:text-[#32C3DC] transition-colors">
                                    Promociones
                                </a>
                            </li>
                            <li>
                                <a href="#testimonios" className="hover:text-[#32C3DC] transition-colors">
                                    Opiniones
                                </a>
                            </li>
                            <li>
                                <a href="#galeria" className="hover:text-[#32C3DC] transition-colors">
                                    Galería Instagram
                                </a>
                            </li>
                            <li>
                                <a href="#cotizar" className="hover:text-[#32C3DC] transition-colors">
                                    Cotizar ahora
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                            Contacto oficial
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#32C3DC]" />
                                <span>Av. Guardia Civil 890, San Isidro – Lima</span>
                            </li>
                            <li>
                                <a
                                    href={LIMPIOX_TEL_URI}
                                    className="inline-flex items-center gap-2.5 hover:text-[#32C3DC] transition-colors"
                                >
                                    <Phone className="h-4 w-4 shrink-0 text-[#32C3DC]" />
                                    <span>{LIMPIOX_PHONE_DISPLAY}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 hover:text-[#32C3DC] transition-colors"
                                >
                                    <MessageCircle className="h-4 w-4 shrink-0 text-[#FF2776]" />
                                    <span>WhatsApp directo: {LIMPIOX_PHONE_DISPLAY}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={LIMPIOX_INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 hover:text-[#32C3DC] transition-colors"
                                >
                                    <InstagramIcon className="h-4 w-4 shrink-0 text-[#FF2776]" />
                                    <span>@limpiox_peru</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#919CAA]/30 pt-6 text-xs text-white/65">
                    <p>LIMPIOX © 2026 — Todos los derechos reservados.</p>
                    <p>Servicio a domicilio gratuito en Lima Metropolitana, Callao y Playas del Sur.</p>
                </div>
            </div>

            {/* Menú flotante desplegable hacia arriba (WhatsApp + Instagram) */}
            <div
                onMouseEnter={() => setMenuOpen(true)}
                onMouseLeave={() => setMenuOpen(false)}
                onFocusCapture={() => setMenuOpen(true)}
                onBlurCapture={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                        setMenuOpen(false)
                    }
                }}
                className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
            >
                <div ref={floatingRef} className="flex flex-col items-end gap-2.5">
                    {menuOpen && (
                        <>
                            <a
                                href={LIMPIOX_INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visitar Instagram oficial de LIMPIOX"
                                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF2776] to-[#E20019] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC]"
                            >
                                <span>Instagram</span>
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                                    <InstagramIcon className="h-4 w-4 text-white" />
                                </span>
                            </a>

                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Cotizar con LIMPIOX por WhatsApp"
                                className="inline-flex items-center gap-2.5 rounded-full bg-[#32C3DC] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#25ACC4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2776]"
                            >
                                <span>WhatsApp</span>
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                                    <MessageCircle className="h-4 w-4 text-white" />
                                </span>
                            </a>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    aria-label={menuOpen ? 'Cerrar accesos de contacto' : 'Abrir WhatsApp e Instagram'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="inline-flex h-14 items-center gap-2 rounded-full bg-[#FF2776] px-4 text-sm font-extrabold text-white shadow-xl transition-all duration-200 hover:bg-[#E20019] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC]"
                >
                    {menuOpen ? (
                        <X className="h-5 w-5" />
                    ) : (
                        <>
                            <MessageCircle className="h-5 w-5" />
                            <span className="hidden sm:inline">Escríbenos</span>
                        </>
                    )}
                </button>
            </div>
        </footer>
    )
}
