import { useState } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import {
    AlertCircle,
    CheckCircle2,
    Info,
    Layers,
    MessageCircle,
    Shield,
    Sparkles,
} from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { SERVICES_DATA } from '@/data/services'
import { buildQuoteMessage, buildWhatsAppUrl } from '@/lib/whatsapp'

export function ServicesCatalog({ onRequestQuote }) {
    const [activeId, setActiveId] = useState(SERVICES_DATA[0].id)
    const [panelRef] = useAutoAnimate({ duration: 250 })

    const activeService =
        SERVICES_DATA.find((service) => service.id === activeId) || SERVICES_DATA[0]

    const whatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: activeService.name,
            notes: `Quisiera cotizar ${activeService.name.toLowerCase()} con servicio a domicilio gratuito.`,
        })
    )

    return (
        <section id="servicios" className="relative overflow-hidden bg-[#F4F9FB] py-12 sm:py-16">
            <BubblesBackdrop variant="mixed" density="subtle" />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div data-bubble-obstacle="true" className="mx-auto max-w-3xl text-center space-y-2.5 mb-8">
                    <Badge variant="default">6 líneas especializadas de lavado</Badge>
                    <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#323D4A]">
                        Soluciones técnicas para cada espacio de tu hogar u oficina
                    </h2>
                    <p className="text-sm sm:text-base text-[#54595F]">
                        Selecciona cada servicio para conocer sus características técnicas, materiales atendidos,
                        etapas de limpieza y detalles clave antes de cotizar con atención a domicilio gratuita.
                    </p>
                </div>

                <Tabs value={activeId} onValueChange={setActiveId} className="w-full">
                    <TabsList data-bubble-obstacle="true" className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 h-auto bg-white p-2 border border-[#E2ECF1] shadow-sm">
                        {SERVICES_DATA.map((service, index) => (
                            <TabsTrigger
                                key={service.id}
                                value={service.id}
                                className="flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs sm:text-sm font-bold text-[#54595F] data-[state=active]:bg-[#323D4A] data-[state=active]:text-white"
                            >
                                <span
                                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-black ${
                                        activeId === service.id
                                            ? 'bg-[#FF2776] text-white'
                                            : 'bg-[#F4F9FB] text-[#323D4A]'
                                    }`}
                                >
                                    {index + 1}
                                </span>
                                <span>{service.shortName}</span>
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <div ref={panelRef} className="mt-6">
                        <Card
                            key={activeService.id}
                            data-bubble-obstacle="true"
                            className="overflow-hidden border-[#E2ECF1] bg-white p-5 sm:p-8 shadow-md"
                        >
                            {/* Encabezado del servicio */}
                            <div className="grid gap-8 lg:grid-cols-12 items-start">
                                <div className="lg:col-span-7 space-y-5">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#32C3DC]/12 p-2.5 border border-[#32C3DC]/25">
                                            <img
                                                src={activeService.icon}
                                                alt=""
                                                loading="lazy"
                                                className="h-8 w-8 object-contain"
                                            />
                                        </div>
                                        <div>
                                            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D7D92]">
                                                {activeService.tagline}
                                            </span>
                                            <h3 className="text-2xl sm:text-3xl font-black text-[#323D4A]">
                                                {activeService.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-sm sm:text-base leading-relaxed text-[#54595F]">
                                        {activeService.summary}
                                    </p>

                                    {/* Tipos de servicio en Colchones (sin precios) */}
                                    {activeService.serviceTypes && (
                                        <div className="space-y-2.5">
                                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#323D4A]">
                                                {activeService.serviceTypesTitle}
                                            </p>
                                            <div className="grid gap-3 sm:grid-cols-2">
                                                {activeService.serviceTypes.map((typeItem) => (
                                                    <div
                                                        key={typeItem.name}
                                                        className="rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB] p-4"
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <h4 className="text-sm font-extrabold text-[#323D4A]">
                                                                {typeItem.name}
                                                            </h4>
                                                            <Badge variant="cyan" className="shrink-0 text-[10px]">
                                                                {typeItem.badge}
                                                            </Badge>
                                                        </div>
                                                        <p className="mt-1.5 text-xs leading-relaxed text-[#54595F]">
                                                            {typeItem.description}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Caja informativa de presupuesto y traslado gratuito (sin botón duplicado) */}
                                    <div className="rounded-2xl border border-[#32C3DC]/35 bg-[#F4F9FB] p-4">
                                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D7D92]">
                                            {activeService.quoteBoxTitle}
                                        </p>
                                        <p className="text-xs sm:text-sm leading-relaxed text-[#54595F] mt-1">
                                            {activeService.quoteBoxText}
                                        </p>
                                    </div>

                                    {/* Problemas de suciedad que trata */}
                                    <div>
                                        <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#323D4A] mb-2.5">
                                            <AlertCircle className="h-4 w-4 text-[#FF2776]" />
                                            Problemas de suciedad que trata
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {activeService.dirtProblems.map((problem) => (
                                                <Badge key={problem} variant="outline" className="font-semibold">
                                                    {problem}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Columna derecha: Imagen real y CTAs únicos */}
                                <div className="lg:col-span-5 space-y-4">
                                    <div className="overflow-hidden rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB] p-3">
                                        <img
                                            src={activeService.visualAsset}
                                            alt={activeService.visualAlt}
                                            loading="lazy"
                                            className="w-full h-52 sm:h-60 rounded-xl object-cover bg-white"
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                                        <Button asChild size="lg" className="w-full">
                                            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                                <MessageCircle className="h-4 w-4" />
                                                Cotizar {activeService.shortName} por WhatsApp
                                            </a>
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="lg"
                                            className="w-full"
                                            onClick={() => onRequestQuote?.(activeService.name)}
                                        >
                                            Completar formulario guiado
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Etapas del procedimiento */}
                            <div className="mt-8 border-t border-[#E2ECF1] pt-7">
                                <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#323D4A] mb-4">
                                    <Sparkles className="h-4 w-4 text-[#FF2776]" />
                                    Procedimiento y etapas de limpieza ({activeService.steps.length} pasos)
                                </h4>
                                <div
                                    className={`grid gap-3 ${
                                        activeService.steps.length === 4
                                            ? 'sm:grid-cols-2 lg:grid-cols-4'
                                            : 'sm:grid-cols-2 lg:grid-cols-5'
                                    }`}
                                >
                                    {activeService.steps.map((step, idx) => (
                                        <div
                                            key={step.title}
                                            className="rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB]/60 p-4"
                                        >
                                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#323D4A] text-xs font-black text-white">
                                                {idx + 1}
                                            </span>
                                            <h5 className="mt-2.5 text-sm font-extrabold text-[#323D4A]">
                                                {step.title}
                                            </h5>
                                            <p className="mt-1 text-xs leading-relaxed text-[#54595F]">
                                                {step.detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Materiales, Beneficios, Cuidados y Qué debes saber */}
                            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                <div className="rounded-2xl border border-[#E2ECF1] p-4">
                                    <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#323D4A] mb-2.5">
                                        <Layers className="h-4 w-4 text-[#32C3DC]" />
                                        Materiales y piezas
                                    </h4>
                                    <ul className="space-y-2 text-xs leading-relaxed text-[#54595F]">
                                        {activeService.materials.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#32C3DC]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="rounded-2xl border border-[#E2ECF1] p-4">
                                    <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#323D4A] mb-2.5">
                                        <CheckCircle2 className="h-4 w-4 text-[#FF2776]" />
                                        Beneficios clave
                                    </h4>
                                    <ul className="space-y-2 text-xs leading-relaxed text-[#54595F]">
                                        {activeService.benefits.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2776]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="rounded-2xl border border-[#E2ECF1] p-4">
                                    <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#323D4A] mb-2.5">
                                        <Shield className="h-4 w-4 text-[#323D4A]" />
                                        Cuidados especiales
                                    </h4>
                                    <ul className="space-y-2 text-xs leading-relaxed text-[#54595F]">
                                        {activeService.specialCare.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#323D4A]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="rounded-2xl border border-[#E2ECF1] bg-[#F4F9FB]/70 p-4">
                                    <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#323D4A] mb-2.5">
                                        <Info className="h-4 w-4 text-[#0D7D92]" />
                                        Lo que debes saber
                                    </h4>
                                    <ul className="space-y-2 text-xs leading-relaxed text-[#54595F]">
                                        {activeService.clientNotes.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D7D92]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="-mx-5 sm:-mx-8 -mb-5 sm:-mb-8 mt-6">
                                <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                            </div>
                        </Card>
                    </div>
                </Tabs>
            </div>
        </section>
    )
}
