import { MessageCircle, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { BENEFITS_LIST } from '@/data/limpiox'
import {
    LIMPIOX_PHONE_DISPLAY,
    LIMPIOX_TEL_URI,
    buildQuoteMessage,
    buildWhatsAppUrl,
} from '@/lib/whatsapp'

const THREE_STEPS = [
    {
        step: '1',
        title: 'Elige tu servicio y escríbenos',
        detail:
            'Indícanos qué deseas lavar (colchón, muebles, alfombras, cortinas, rollers o estores). Atención a domicilio totalmente gratuita en Lima y Callao.',
    },
    {
        step: '2',
        title: 'Recibe cotización y agenda tu visita',
        detail:
            'Te confirmamos el presupuesto claro al instante y coordinamos la fecha y hora exacta de atención en tu hogar u oficina.',
    },
    {
        step: '3',
        title: 'Atención técnica y pago al finalizar',
        detail:
            'Nuestros técnicos realizan el servicio en tu domicilio y pagas recién al terminar (efectivo, Yape, Plin, transferencia o tarjeta sin recargo).',
    },
]

export function BenefitsAndSteps() {
    const whatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: 'Consulta de disponibilidad y cotización',
        })
    )

    return (
        <section id="beneficios" className="relative overflow-hidden bg-[#F4F9FB] py-12 sm:py-16">
            <BubblesBackdrop variant="mixed" density="balanced" />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
                {/* Bloque de Beneficios y Certificaciones reales */}
                <div className="grid gap-8 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-5 order-2 lg:order-1">
                        <div data-bubble-obstacle="true" className="overflow-hidden rounded-3xl border border-[#E2ECF1] bg-white shadow-sm">
                            <div className="p-3">
                                <img
                                    src="/images/servicios/beneficios-colchon-descanso.jpg"
                                    alt="Descanso higiénico y libre de ácaros gracias al servicio de LIMPIOX"
                                    loading="lazy"
                                    className="w-full h-auto rounded-2xl object-cover"
                                />
                                <div className="p-4">
                                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF2776]">
                                        Higiene que se siente al descansar
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-[#54595F]">
                                        Acreditación APEDELI y MINSA, 30 años de respaldo y servicio a domicilio
                                        totalmente gratuito para cuidar la salud de tu familia.
                                    </p>
                                </div>
                            </div>
                            <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                        </div>
                    </div>

                    <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                        <div data-bubble-obstacle="true" className="space-y-3">
                            <Badge variant="default">Respaldo y Beneficios LIMPIOX</Badge>
                            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#323D4A]">
                                Seguridad, respaldo formal y atención gratuita a domicilio
                            </h2>
                        </div>
                        <div className="grid gap-3.5 sm:grid-cols-2">
                            {BENEFITS_LIST.map((item) => (
                                <Card
                                    key={item.title}
                                    data-bubble-obstacle="true"
                                    className="flex items-start gap-3.5 p-4 border-[#E2ECF1] bg-white"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#32C3DC]/12 p-2">
                                        <img
                                            src={item.icon}
                                            alt=""
                                            loading="lazy"
                                            className="h-7 w-7 object-contain"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-extrabold text-[#323D4A]">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-relaxed text-[#54595F]">
                                            {item.description}
                                        </p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Cómo funciona en 3 pasos */}
                <div data-bubble-obstacle="true" className="overflow-hidden rounded-3xl border border-[#32C3DC]/40 bg-white shadow-sm">
                    <div className="p-6 sm:p-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                            <div>
                                <span className="inline-block rounded-full limpiox-pill-gradient px-4 py-1 text-xs font-black uppercase tracking-wider text-white">
                                    Contáctanos en 3 pasos
                                </span>
                                <h3 className="mt-2.5 text-2xl sm:text-3xl font-black text-[#323D4A]">
                                    ¡El pago se realiza al terminar el servicio!
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2.5">
                                <Button asChild variant="cyan">
                                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                        <MessageCircle className="h-4 w-4" />
                                        WhatsApp {LIMPIOX_PHONE_DISPLAY}
                                    </a>
                                </Button>
                                <Button asChild variant="outline">
                                    <a href={LIMPIOX_TEL_URI}>
                                        <Phone className="h-4 w-4 text-[#FF2776]" />
                                        Llamadas {LIMPIOX_PHONE_DISPLAY}
                                    </a>
                                </Button>
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            {THREE_STEPS.map((item) => (
                                <div
                                    key={item.step}
                                    className="rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB]/70 p-5"
                                >
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full limpiox-pill-gradient text-sm font-black text-white">
                                        {item.step}
                                    </span>
                                    <h4 className="mt-3 text-base font-extrabold text-[#323D4A]">
                                        {item.title}
                                    </h4>
                                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#54595F]">
                                        {item.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <PanelFoamFooter accent="magenta" baseColor="#EAF8FB" />
                </div>
            </div>
        </section>
    )
}
