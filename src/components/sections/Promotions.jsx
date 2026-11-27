import { Calendar, MessageCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { PROMOTIONS_DATA } from '@/data/limpiox'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export function Promotions() {
    return (
        <section id="promociones" className="relative overflow-hidden bg-white py-12 sm:py-16">
            <BubblesBackdrop variant="magenta" density="balanced" />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div data-bubble-obstacle="true" className="mx-auto max-w-2xl text-center space-y-2.5 mb-8">
                    <Badge variant="solidMagenta">Promociones exclusivas en Colchones</Badge>
                    <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#323D4A]">
                        Aprovecha nuestras promociones vigentes
                    </h2>
                    <p className="text-sm sm:text-base text-[#54595F]">
                        Descuentos y beneficios aplicables únicamente a servicios de lavado de colchones
                        (vigencia indicada en cada promoción).
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {PROMOTIONS_DATA.map((promo) => (
                        <Card
                            key={promo.id}
                            data-bubble-obstacle="true"
                            className="flex flex-col overflow-hidden border-[#E2ECF1] bg-white transition-shadow hover:shadow-lg"
                        >
                            <div className="relative bg-[#F4F9FB] p-4 border-b border-[#E2ECF1]">
                                <div className="flex items-center justify-between gap-2 mb-3">
                                    <Badge variant="default">{promo.badge}</Badge>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#54595F]">
                                        <Calendar className="h-3.5 w-3.5 text-[#32C3DC]" />
                                        {promo.validity}
                                    </span>
                                </div>
                                <img
                                    src={promo.image}
                                    alt={promo.alt}
                                    loading="lazy"
                                    className="w-full h-44 object-contain rounded-xl bg-white"
                                />
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                                <div>
                                    <h3 className="text-xl font-black text-[#FF2776]">
                                        {promo.title}
                                    </h3>
                                    <p className="text-xs font-extrabold uppercase tracking-wide text-[#323D4A] mt-0.5">
                                        {promo.subtitle}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-[#54595F]">
                                        {promo.description}
                                    </p>
                                </div>

                                <Button asChild className="w-full">
                                    <a
                                        href={buildWhatsAppUrl(promo.whatsappText)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        Separar esta promoción
                                    </a>
                                </Button>
                            </div>
                            <PanelFoamFooter accent="magenta" baseColor="#EAF8FB" />
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
