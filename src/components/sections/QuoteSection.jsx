import { useEffect, useState } from 'react'
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input, Select, Textarea } from '@/components/ui/input'
import { BubblesBackdrop } from '@/components/BubblesBackdrop'
import { PanelFoamFooter } from '@/components/PanelFoamFooter'
import { SERVICES_DATA } from '@/data/services'
import {
    LIMPIOX_PHONE_DISPLAY,
    LIMPIOX_TEL_URI,
    buildQuoteMessage,
    buildWhatsAppUrl,
} from '@/lib/whatsapp'

const INITIAL_FORM = {
    service: SERVICES_DATA[0].name,
    quantity: '',
    name: '',
    email: '',
    phone: '',
    district: '',
    contactMethod: 'WhatsApp',
    notes: '',
}

export function QuoteSection({ preselectedService }) {
    const [form, setForm] = useState(INITIAL_FORM)
    const [status, setStatus] = useState({ state: 'idle', message: '' })

    useEffect(() => {
        if (preselectedService) {
            setForm((prev) => ({ ...prev, service: preselectedService }))
        }
    }, [preselectedService])

    const selectedServiceObj =
        SERVICES_DATA.find((s) => s.name === form.service) || SERVICES_DATA[0]

    const whatsappHref = buildWhatsAppUrl(
        buildQuoteMessage({
            service: form.service,
            quantity: form.quantity,
            district: form.district,
            name: form.name,
            phone: form.phone,
            email: form.email,
            contactMethod: form.contactMethod,
            notes: form.notes,
        })
    )

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        if (!form.name.trim() || !form.phone.trim() || !form.district.trim()) {
            setStatus({
                state: 'error',
                message: 'Por favor completa tu nombre, teléfono y distrito de visita para continuar.',
            })
            return
        }

        const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim()

        if (endpoint) {
            setStatus({ state: 'submitting', message: '' })
            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        ...form,
                        source: 'limpiox-demo',
                    }),
                })

                if (!response.ok) {
                    throw new Error('Error en el envío del formulario')
                }

                setStatus({
                    state: 'success',
                    message:
                        '¡Solicitud registrada! También puedes enviarla por WhatsApp para atención inmediata.',
                })
                return
            } catch {
                setStatus({
                    state: 'fallback',
                    message:
                        'No se pudo contactar al servidor externo. Abre WhatsApp abajo con tu cotización lista para enviar sin perder tus datos.',
                })
                return
            }
        }

        setStatus({
            state: 'success',
            message:
                'Cotización preparada con tus datos. Se abrió WhatsApp o puedes usar el botón directo debajo.',
        })
        window.open(whatsappHref, '_blank', 'noopener,noreferrer')
    }

    return (
        <section id="cotizar" className="relative overflow-hidden bg-white py-12 sm:py-18">
            <BubblesBackdrop variant="mixed" density="balanced" />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-12 items-start">
                    {/* Columna informativa izquierda */}
                    <div className="lg:col-span-5 space-y-6">
                        <div data-bubble-obstacle="true" className="space-y-4">
                            <Badge variant="default">Cotización rápida · Domicilio gratuito</Badge>
                            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#323D4A]">
                                Contáctanos y agenda tu servicio hoy
                            </h2>
                            <p className="text-sm sm:text-base leading-relaxed text-[#54595F]">
                                Completa tu solicitud para recibir una cotización clara y coordinar tu visita.{' '}
                                <strong className="font-bold text-[#323D4A]">
                                    El servicio a domicilio es totalmente gratuito
                                </strong>{' '}
                                en todos los distritos de Lima Metropolitana, Callao y Playas del Sur.
                            </p>
                        </div>

                        <Card data-bubble-obstacle="true" className="overflow-hidden border-[#E2ECF1] bg-[#F4F9FB] shadow-sm">
                            <div className="p-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <img
                                        src="/images/iconos/contacto-telefono.png"
                                        alt=""
                                        loading="lazy"
                                        className="mt-0.5 h-5 w-5 object-contain"
                                    />
                                    <div>
                                        <p className="text-xs font-extrabold uppercase text-[#323D4A]">
                                            Teléfono y WhatsApp oficial
                                        </p>
                                        <a
                                            href={LIMPIOX_TEL_URI}
                                            className="text-lg font-black text-[#FF2776] hover:underline"
                                        >
                                            {LIMPIOX_PHONE_DISPLAY}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <img
                                        src="/images/iconos/contacto-ubicacion.png"
                                        alt=""
                                        loading="lazy"
                                        className="mt-0.5 h-5 w-5 object-contain"
                                    />
                                    <div>
                                        <p className="text-xs font-extrabold uppercase text-[#323D4A]">
                                            Oficina administrativa y cobertura
                                        </p>
                                        <p className="text-sm font-semibold text-[#54595F]">
                                            Av. Guardia Civil 890, San Isidro – Lima
                                        </p>
                                        <p className="text-xs text-[#54595F] mt-0.5">
                                            Cobertura gratuita en Lima Metropolitana, Callao y Playas del Sur.
                                        </p>
                                    </div>
                                </div>

                                <div className="pt-2 flex flex-wrap gap-2.5">
                                    <Button asChild size="default" variant="cyan">
                                        <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                            <MessageCircle className="h-4 w-4" />
                                            Abrir WhatsApp ahora
                                        </a>
                                    </Button>
                                    <Button asChild size="default" variant="outline">
                                        <a href={LIMPIOX_TEL_URI}>
                                            <Phone className="h-4 w-4 text-[#FF2776]" />
                                            Llamar
                                        </a>
                                    </Button>
                                </div>
                            </div>
                            <PanelFoamFooter accent="cyan" baseColor="#EAF8FB" />
                        </Card>

                        <div className="flex items-center gap-2.5 text-xs font-semibold text-[#54595F]">
                            <MapPin className="h-4 w-4 text-[#32C3DC]" />
                            <span>Pagas al terminar el servicio · Boleta de Venta y Factura electrónica.</span>
                        </div>
                    </div>

                    {/* Formulario guiado derecha con mayor presencia */}
                    <div className="lg:col-span-7">
                        <Card data-bubble-obstacle="true" className="overflow-hidden border-[#E2ECF1] bg-[#F4F9FB]/80 shadow-md">
                            <form onSubmit={handleSubmit} className="p-6 sm:p-9 space-y-4" noValidate>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="quote-service"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Tipo de servicio *
                                        </label>
                                        <Select
                                            id="quote-service"
                                            value={form.service}
                                            onChange={handleChange('service')}
                                        >
                                            {SERVICES_DATA.map((service) => (
                                                <option key={service.id} value={service.name}>
                                                    {service.name}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="quote-quantity"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Cantidad / Variedad / Tamaño
                                        </label>
                                        <Input
                                            id="quote-quantity"
                                            placeholder={selectedServiceObj.quotePlaceholder}
                                            value={form.quantity}
                                            onChange={handleChange('quantity')}
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="quote-name"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Nombres y Apellidos *
                                        </label>
                                        <Input
                                            id="quote-name"
                                            required
                                            placeholder="Tu nombre completo"
                                            value={form.name}
                                            onChange={handleChange('name')}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="quote-phone"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Teléfono / WhatsApp *
                                        </label>
                                        <Input
                                            id="quote-phone"
                                            type="tel"
                                            required
                                            placeholder="Ej: 999 888 777"
                                            value={form.phone}
                                            onChange={handleChange('phone')}
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-3">
                                    <div>
                                        <label
                                            htmlFor="quote-district"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Distrito para la visita *
                                        </label>
                                        <Input
                                            id="quote-district"
                                            required
                                            placeholder="Ej: Surco, Miraflores, Callao"
                                            value={form.district}
                                            onChange={handleChange('district')}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="quote-email"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Email (opcional)
                                        </label>
                                        <Input
                                            id="quote-email"
                                            type="email"
                                            placeholder="correo@ejemplo.com"
                                            value={form.email}
                                            onChange={handleChange('email')}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="quote-method"
                                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                        >
                                            Forma de contacto
                                        </label>
                                        <Select
                                            id="quote-method"
                                            value={form.contactMethod}
                                            onChange={handleChange('contactMethod')}
                                        >
                                            <option value="WhatsApp">WhatsApp</option>
                                            <option value="Llamada">Llamada telefónica</option>
                                        </Select>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="quote-notes"
                                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#323D4A]"
                                    >
                                        Mensaje o consulta adicional
                                    </label>
                                    <Textarea
                                        id="quote-notes"
                                        placeholder="Cuéntanos si hay manchas específicas, olores de mascota, fecha deseada o si requieres boleta/factura."
                                        value={form.notes}
                                        onChange={handleChange('notes')}
                                    />
                                </div>

                                {status.message && (
                                    <div
                                        role="status"
                                        className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm font-semibold flex items-start gap-2.5 ${
                                            status.state === 'error'
                                                ? 'border-[#E20019]/30 bg-[#E20019]/10 text-[#E20019]'
                                                : 'border-[#32C3DC]/40 bg-white text-[#323D4A]'
                                        }`}
                                    >
                                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#32C3DC]" />
                                        <span>{status.message}</span>
                                    </div>
                                )}

                                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={status.state === 'submitting'}
                                        className="flex-1"
                                    >
                                        <Send className="h-4 w-4" />
                                        {status.state === 'submitting'
                                            ? 'Enviando solicitud...'
                                            : 'Enviar cotización'}
                                    </Button>

                                    <Button asChild type="button" size="lg" variant="cyan" className="flex-1">
                                        <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                            <MessageCircle className="h-4 w-4" />
                                            Enviar directo por WhatsApp
                                        </a>
                                    </Button>
                                </div>
                            </form>
                            <PanelFoamFooter accent="magenta" baseColor="#EAF8FB" />
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}
