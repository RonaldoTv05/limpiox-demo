import { useState } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import { HelpCircle } from 'lucide-react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { FAQ_ITEMS } from '@/data/limpiox'

export function FaqSection() {
    const [openId, setOpenId] = useState('faq-1')
    const [gridRef] = useAutoAnimate({ duration: 240 })

    return (
        <section id="faq" className="relative overflow-hidden bg-[#F4F9FB] py-10 sm:py-14">
            <BubblesBackdrop variant="cyan" density="balanced" />

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div
                    data-bubble-obstacle="true"
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
                >
                    <div className="space-y-1.5">
                        <Badge variant="cyan" className="inline-flex items-center gap-1.5">
                            <HelpCircle className="h-3.5 w-3.5" />
                            Dudas rápidas
                        </Badge>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#323D4A]">
                            Preguntas Frecuentes
                        </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#54595F] max-w-md">
                        Información clara sobre modalidades, secado, traslado gratuito, técnicos y medios de pago.
                    </p>
                </div>

                <div
                    data-bubble-obstacle="true"
                    className="overflow-hidden rounded-3xl border border-[#E2ECF1] bg-white shadow-sm"
                >
                    <div className="p-4 sm:p-6">
                        <Accordion
                            type="single"
                            collapsible
                            value={openId}
                            onValueChange={setOpenId}
                        >
                            <div ref={gridRef} className="grid gap-3 md:grid-cols-2 items-start">
                                {FAQ_ITEMS.map((faq, index) => {
                                    const isOpen = openId === faq.id
                                    return (
                                        <AccordionItem
                                            key={faq.id}
                                            value={faq.id}
                                            className={`rounded-2xl border px-4 sm:px-5 transition-all duration-200 ${
                                                isOpen
                                                    ? 'border-[#FF2776]/45 bg-[#F4F9FB]/60 shadow-sm'
                                                    : 'border-[#E2ECF1] bg-white hover:border-[#32C3DC]'
                                            }`}
                                        >
                                            <AccordionTrigger className="py-3 text-xs sm:text-sm font-bold leading-snug">
                                                <span className="flex items-center gap-3 text-left">
                                                    <span
                                                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black transition-colors ${
                                                            isOpen
                                                                ? 'bg-[#FF2776] text-white'
                                                                : 'bg-[#F4F9FB] text-[#323D4A]'
                                                        }`}
                                                    >
                                                        {index + 1}
                                                    </span>
                                                    <span>{faq.question}</span>
                                                </span>
                                            </AccordionTrigger>
                                            <AccordionContent className="text-xs sm:text-sm leading-relaxed text-[#54595F] pl-9 pb-3">
                                                {faq.answer}
                                            </AccordionContent>
                                        </AccordionItem>
                                    )
                                })}
                            </div>
                        </Accordion>
                    </div>
                    <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                </div>
            </div>
        </section>
    )
}
