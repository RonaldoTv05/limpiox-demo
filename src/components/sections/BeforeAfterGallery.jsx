import { useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, MessageCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from '@/components/ui/dialog'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { BEFORE_AFTER_ITEMS } from '@/data/limpiox'
import { buildQuoteMessage, buildWhatsAppUrl } from '@/lib/whatsapp'

export function BeforeAfterGallery() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [zoomOpen, setZoomOpen] = useState(false)

    const currentItem = BEFORE_AFTER_ITEMS[activeIndex]

    const goPrev = () =>
        setActiveIndex((prev) => (prev === 0 ? BEFORE_AFTER_ITEMS.length - 1 : prev - 1))
    const goNext = () =>
        setActiveIndex((prev) => (prev === BEFORE_AFTER_ITEMS.length - 1 ? 0 : prev + 1))

    const whatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: 'Lavado de colchones',
            planOrDetail: 'Lavado Profundo Premium (secado 100%)',
            notes: `Vi el caso real "${currentItem.title}" y quiero cotizar mi colchón.`,
        })
    )

    return (
        <section id="antes-despues" className="relative overflow-hidden bg-white py-12 sm:py-16">
            <BubblesBackdrop variant="cyan" density="balanced" />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div data-bubble-obstacle="true" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div className="max-w-2xl space-y-2.5">
                        <Badge variant="cyan">Resultados reales de colchones</Badge>
                        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#323D4A]">
                            ¡Resultados increíbles en pocas horas!
                        </h2>
                        <p className="text-sm sm:text-base text-[#54595F]">
                            Explora 9 comparativas reales Antes y Después de nuestro lavado profundo de
                            colchones (el tiempo de atención varía según el servicio, tamaño y nivel de suciedad).
                            Haz clic en ampliar para ver el detalle.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Caso anterior"
                            onClick={goPrev}
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <span className="min-w-[68px] text-center text-xs font-extrabold text-[#323D4A]">
                            {activeIndex + 1} / {BEFORE_AFTER_ITEMS.length}
                        </span>
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Siguiente caso"
                            onClick={goNext}
                        >
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Visor principal y miniaturas */}
                <div className="grid gap-6 lg:grid-cols-12 items-start">
                    <div className="lg:col-span-7">
                        <div data-bubble-obstacle="true" className="group relative overflow-hidden rounded-3xl border border-[#E2ECF1] bg-[#F4F9FB] shadow-sm">
                            <div className="p-3">
                                <button
                                    type="button"
                                    onClick={() => setZoomOpen(true)}
                                    className="relative block w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC]"
                                >
                                    <img
                                        src={currentItem.image}
                                        alt={currentItem.alt}
                                        loading="lazy"
                                        className="w-full h-auto max-h-[520px] object-contain mx-auto bg-white transition-transform duration-300 group-hover:scale-[1.01]"
                                    />
                                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#323D4A]/90 px-3.5 py-1.5 text-xs font-bold text-white shadow">
                                        <Expand className="h-3.5 w-3.5" />
                                        Ampliar detalle
                                    </span>
                                </button>

                                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 pb-1">
                                    <div>
                                        <h3 className="text-base font-extrabold text-[#323D4A]">
                                            {currentItem.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[#54595F]">
                                            {currentItem.subtitle}
                                        </p>
                                    </div>
                                    <Button asChild size="sm">
                                        <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                            <MessageCircle className="h-4 w-4" />
                                            Cotizar lavado
                                        </a>
                                    </Button>
                                </div>
                            </div>
                            <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                        </div>
                    </div>

                    {/* Grilla de miniaturas interactivas */}
                    <div className="lg:col-span-5">
                        <div data-bubble-obstacle="true" className="grid grid-cols-3 gap-2.5 sm:gap-3">
                            {BEFORE_AFTER_ITEMS.map((item, idx) => {
                                const isActive = idx === activeIndex
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        aria-label={`Ver ${item.title}`}
                                        className={`overflow-hidden rounded-2xl border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC] ${
                                            isActive
                                                ? 'border-[#FF2776] ring-2 ring-[#FF2776]/25 scale-[0.98]'
                                                : 'border-[#E2ECF1] opacity-80 hover:opacity-100 hover:border-[#32C3DC]'
                                        }`}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            className="aspect-square w-full object-cover"
                                        />
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Modal de vista ampliada con navegación */}
                <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
                    <DialogContent className="max-w-3xl">
                        <DialogTitle>{currentItem.title}</DialogTitle>
                        <DialogDescription>{currentItem.subtitle}</DialogDescription>
                        <div className="overflow-hidden rounded-2xl bg-[#F4F9FB] p-2">
                            <img
                                src={currentItem.image}
                                alt={currentItem.alt}
                                className="max-h-[70vh] w-full object-contain mx-auto rounded-xl"
                            />
                        </div>
                        <div className="flex items-center justify-between gap-3 pt-1">
                            <div className="flex items-center gap-2">
                                <Button type="button" variant="outline" size="sm" onClick={goPrev}>
                                    <ChevronLeft className="h-4 w-4" />
                                    Anterior
                                </Button>
                                <Button type="button" variant="outline" size="sm" onClick={goNext}>
                                    Siguiente
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                            <Button asChild size="sm">
                                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                    <MessageCircle className="h-4 w-4" />
                                    Quiero este resultado
                                </a>
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </section>
    )
}
