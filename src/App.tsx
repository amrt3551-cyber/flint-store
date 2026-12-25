import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { StoreProvider } from './lib/store'
import { CartDrawer, Footer, Header, Toast } from './components/chrome'
import { Home } from './pages/Home'
import { Lookbook, ProductPage, Shop, Wishlist } from './pages/Shop'
import { CartPage, Checkout, OrderDone } from './pages/Checkout'
import { Admin, ContactPage, FaqPage, NotFound, PrivacyPage, ShippingPage, SizeGuidePage, TermsPage } from './pages/Admin'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }, [pathname])
  return null
}

export default function App() {
  return (
    <StoreProvider>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:id" element={<OrderDone />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/shipping-returns" element={<ShippingPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/size-guide" element={<SizeGuidePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CartDrawer />
      <Toast />
    </StoreProvider>
  )
}
