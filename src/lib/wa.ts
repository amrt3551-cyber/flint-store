import type { CartLine } from './store'
import { config } from '../config'

export function orderMessage(
  lines: CartLine[],
  customer: { name: string; phone: string; city: string; address: string; notes: string },
  subtotal: number,
  shipping: number,
) {
  const cur = config.currency
  const rows = lines.map(
    (l, i) =>
      `${i + 1}. ${l.name}\n   Colour: ${l.colourName}  |  Size: ${l.size}  |  Qty: ${l.qty}\n   ${l.price * l.qty} ${cur}`,
  )
  const total = subtotal + shipping
  return [
    `New order - ${config.brand}`,
    '',
    ...rows,
    '',
    `Subtotal: ${subtotal} ${cur}`,
    `Shipping: ${shipping === 0 ? 'Free' : shipping + ' ' + cur}`,
    `Total: ${total} ${cur}`,
    '',
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `City: ${customer.city}`,
    `Address: ${customer.address}`,
    customer.notes ? `Notes: ${customer.notes}` : '',
    '',
    'Sent from the FLINT store.',
  ]
    .filter(Boolean)
    .join('\n')
}

export function waLink(text: string, phone = config.whatsapp) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
