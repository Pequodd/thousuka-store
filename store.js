const key = 'thousuka-store:cart'
let cart = []
try {
  const saved = JSON.parse(localStorage.getItem(key))
  if (Array.isArray(saved)) cart = saved.filter(validItem)
} catch { /* The cart is still usable in memory if storage is disabled. */ }

function validItem(item) {
  return typeof item?.id === 'string' && typeof item.option === 'string'
    && Number.isSafeInteger(item.qty) && item.qty > 0
}

export function getCart() {
  return cart.map(item => ({ ...item }))
}

export function setCart(items) {
  cart = items.filter(validItem).map(({ id, option, qty }) => ({ id, option, qty }))
  try { localStorage.setItem(key, JSON.stringify(cart)) } catch { /* private browsing */ }
  window.dispatchEvent(new Event('cartchange'))
}

export function addItem(id, option = '', qty = 1) {
  const items = getCart()
  const item = items.find(row => row.id === id && row.option === option)
  if (item) item.qty += qty
  else items.push({ id, option, qty })
  setCart(items)
}
