import React, { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}

export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => loadJSON('reloop_cart', []))
  const [institution, setInstitution] = useState(() => loadJSON('reloop_institution', null))

  useEffect(() => { localStorage.setItem('reloop_cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (institution) localStorage.setItem('reloop_institution', JSON.stringify(institution))
    else localStorage.removeItem('reloop_institution')
  }, [institution])

  function addToCart(product, qty = 1) {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { ...product, qty }]
    })
  }
  function removeFromCart(id) { setCart(prev => prev.filter(i => i.id !== id)) }
  function updateQty(id, qty) { setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i)) }
  function clearCart() { setCart([]) }
  function loginInstitution(data) { setInstitution(data) }
  function logoutInstitution() { setInstitution(null) }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cart.reduce((s, i) => s + i.qty * i.price, 0)

  return (
    <AppContext.Provider value={{ cart, cartCount, cartTotal, addToCart, removeFromCart, updateQty, clearCart, institution, loginInstitution, logoutInstitution }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
