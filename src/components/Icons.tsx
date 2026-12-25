type P = { size?: number; className?: string }
const s = (n = 18) => ({ width: n, height: n, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })

export const Cart = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
)
export const Search = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
)
export const Heart = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M12 20s-7-4.3-7-9a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 4.7-7 9-7 9Z" /></svg>
)
export const Menu = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M3 7h18M3 12h18M3 17h18" /></svg>
)
export const Close = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const Plus = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>
)
export const Minus = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M5 12h14" /></svg>
)
export const Arrow = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const Chevron = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="m6 9 6 6 6-6" /></svg>
)
export const Check = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="m5 13 4 4L19 7" /></svg>
)
export const Instagram = ({ size = 18, className }: P) => (
  <svg {...s(size)} className={className}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".9" fill="currentColor" stroke="none" /></svg>
)
export const TikTok = ({ size = 18, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M16.5 3h-2.7v11.4a2.4 2.4 0 1 1-1.9-2.3V9.3a5.1 5.1 0 1 0 4.6 5V8.6a6 6 0 0 0 3.5 1.1V7a3.6 3.6 0 0 1-3.5-3.6V3Z" /></svg>
)
export const Facebook = ({ size = 18, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M13.5 21v-7h2.4l.4-2.9h-2.8V9.3c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8v2.9h2.5V21h3Z" /></svg>
)
export const WhatsApp = ({ size = 18, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2Z" /></svg>
)
export const Truck = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></svg>
)
export const Ruler = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M3 15 15 3l6 6L9 21z" /><path d="m7 11 2 2M11 7l2 2" /></svg>
)
export const Spark = ({ size, className }: P) => (
  <svg {...s(size)} className={className}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>
)
