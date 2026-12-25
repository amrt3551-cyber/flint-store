import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { products as seedProducts, type Product } from '../data/products'
import { config } from '../config'

export type CartLine = {
  key: string
  productId: string
  slug: string
  name: string
  colour: string
  colourName: string
  size: string
  price: number
  image: string
  qty: number
}

export type Order = {
  id: string
  at: string
  lines: CartLine[]
  subtotal: number
  shipping: number
  total: number
  customer: { name: string; phone: string; city: string; address: string; notes: string }
  status: 'new' | 'confirmed' | 'shipped' | 'done'
}

export type Settings = typeof config

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

type Ctx = {
  cart: CartLine[]
  add: (line: Omit<CartLine, 'key'>) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  cartCount: number
  subtotal: number
  shipping: number
  total: number
  drawerOpen: boolean
  setDrawerOpen: (v: boolean) => void
  wishlist: string[]
  toggleWish: (id: string) => void
  products: Product[]
  setProducts: (p: Product[]) => void
  orders: Order[]
  addOrder: (o: Order) => void
  setOrders: (o: Order[]) => void
  settings: Settings
  setSettings: (s: Settings) => void
  toast: string | null
  notify: (msg: string) => void
}

const StoreContext = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => read('flint.cart', [] as CartLine[]))
  const [wishlist, setWishlist] = useState<string[]>(() => read('flint.wish', [] as string[]))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [products, setProductsState] = useState<Product[]>(() => read('flint.products', seedProducts))
  const [orders, setOrdersState] = useState<Order[]>(() => read('flint.orders', [] as Order[]))
  const [settings, setSettingsState] = useState<Settings>(() => ({ ...config, ...read('flint.settings', {}) }))
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => write('flint.cart', cart), [cart])
  useEffect(() => write('flint.wish', wishlist), [wishlist])
  useEffect(() => write('flint.products', products), [products])
  useEffect(() => write('flint.orders', orders), [orders])
  useEffect(() => write('flint.settings', settings), [settings])

  const notify = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2600)
  }

  const add = (line: Omit<CartLine, 'key'>) => {
    const key = `${line.productId}:${line.colour}:${line.size}`
    setCart((prev) => {
      const found = prev.find((l) => l.key === key)
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + line.qty) } : l))
      return [...prev, { ...line, key }]
    })
    setDrawerOpen(true)
  }

  const remove = (key: string) => setCart((prev) => prev.filter((l) => l.key !== key))
  const setQty = (key: string, qty: number) =>
    setCart((prev) => prev.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(9, qty)) } : l)))
  const clear = () => setCart([])

  const subtotal = useMemo(() => cart.reduce((s, l) => s + l.price * l.qty, 0), [cart])
  const shipping = useMemo(() => {
    if (cart.length === 0) return 0
    return subtotal >= settings.shipping.freeOver ? 0 : settings.shipping.flatRate
  }, [cart.length, subtotal, settings.shipping])

  const toggleWish = (id: string) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const addOrder = (o: Order) => setOrdersState((prev) => [o, ...prev])

  return (
    <StoreContext.Provider
      value={{
        cart, add, remove, setQty, clear,
        cartCount: cart.reduce((s, l) => s + l.qty, 0),
        subtotal, shipping, total: subtotal + shipping,
        drawerOpen, setDrawerOpen,
        wishlist, toggleWish,
        products, setProducts: setProductsState,
        orders, addOrder, setOrders: setOrdersState,
        settings, setSettings: setSettingsState,
        toast, notify,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore outside provider')
  return ctx
}
