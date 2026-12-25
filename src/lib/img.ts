/** Product images are exported in two sizes: a full-size file and a 440 px copy beside it. */
import { imgWidths } from '../data/imgWidths'

/** URL of the 440 px copy (used in small slots: cards, thumbnails, cart, search, admin rows). */
export const small = (src?: string) => (src ? src.replace(/\.webp$/, '-sm.webp') : undefined)

/** Width in pixels of the full-size file, so the srcset descriptor stays truthful. */
export const bigWidth = (src: string) => imgWidths[src] ?? 1100

/** srcset for a large slot: the 440 px copy plus the full-size file. */
export const imgSrcSet = (src?: string) => (src ? `${small(src)} 440w, ${src} ${bigWidth(src)}w` : undefined)
