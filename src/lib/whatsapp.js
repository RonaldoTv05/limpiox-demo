export const LIMPIOX_WHATSAPP_NUMBER = '51977140555'
export const LIMPIOX_PHONE_DISPLAY = '977 140 555'
export const LIMPIOX_TEL_URI = 'tel:+51977140555'
export const LIMPIOX_INSTAGRAM_URL = 'https://www.instagram.com/limpiox_peru/'

/**
 * Genera un enlace oficial de WhatsApp con un mensaje estructurado listo para enviar.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
    const cleanText = (message || '').trim()
    const base = `https://wa.me/${LIMPIOX_WHATSAPP_NUMBER}`
    return cleanText ? `${base}?text=${encodeURIComponent(cleanText)}` : base
}

/**
 * Construye el mensaje estructurado de cotización para WhatsApp según los campos disponibles.
 */
export function buildQuoteMessage({
    service = 'Lavado de colchones',
    planOrDetail = '',
    quantity = '',
    district = '',
    name = '',
    phone = '',
    email = '',
    contactMethod = 'WhatsApp',
    notes = '',
} = {}) {
    const lines = [
        'Hola LIMPIOX, quisiera solicitar una cotización:',
        `• Servicio: ${service}`,
    ]
    if (planOrDetail) lines.push(`• Modalidad / Tipo: ${planOrDetail}`)
    if (quantity) lines.push(`• Cantidad / Tamaño: ${quantity}`)
    if (district) lines.push(`• Distrito: ${district}`)
    if (name) lines.push(`• Nombre: ${name}`)
    if (phone) lines.push(`• Teléfono: ${phone}`)
    if (email) lines.push(`• Email: ${email}`)
    if (contactMethod) lines.push(`• Medio preferido: ${contactMethod}`)
    if (notes) lines.push(`• Detalle adicional: ${notes}`)
    return lines.join('\n')
}
