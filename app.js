import { renderHome } from './home.js'
import { products, renderShop } from './shop.js'
import { getCart } from './store.js'

const main = document.querySelector('main')
const header = document.querySelector('.site-header')
const bar = document.querySelector('.site-bar')
const menu = document.querySelector('.site-menu')
const count = document.querySelector('.cart-count')
const search = document.querySelector('.search-panel')
const input = search.querySelector('input')
const results = search.querySelector('.search-results')
const newsletter = document.querySelector('.newsletter')
const titles = {
  catalog: 'Каталог', cart: 'Корзина', checkout: 'Оформление заказа', account: 'Личный кабинет',
  declined: 'Оплата отклонена', success: 'Заказ оплачен', blog: 'Блог', article: 'Статья',
  about: 'О бренде', contacts: 'Контакты', help: 'Доставка и оплата', returns: 'Обмен и возврат',
  legal: 'Юридическая информация', '404': 'Страница не найдена',
}
const categories = { perfume: 'Парфюм', bags: 'Сумки', jewelry: 'Украшения', lingerie: 'Бельё' }

function setMenu(open) {
  bar.classList.toggle('is-open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню')
  menu.querySelector('img').src = open ? 'assets/home/c75b91eb442d3f67.svg' : 'assets/home/8cf90ad8915e9afc.svg'
  bar.querySelector('source').srcset = open ? 'assets/home/ee140c509c3a6494.svg' : 'assets/home/36fc70a566016a36.svg'
}
menu.onclick = () => setMenu(!bar.classList.contains('is-open'))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && bar.classList.contains('is-open')) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', event => {
  if (bar.classList.contains('is-open') && !menu.contains(event.target)) setMenu(false)
  const link = event.target.closest('a')
  if (link?.hash === location.hash && link.hash.startsWith('#/')) {
    event.preventDefault()
    search.close()
    window.scrollTo(0, 0)
  }
})
document.querySelector('.skip').onclick = e => {
  e.preventDefault()
  main.focus()
}
function updateCount() {
  const size = getCart().reduce((sum, item) => sum + item.qty, 0)
  count.textContent = size
  count.hidden = !size
  count.parentNode.setAttribute('aria-label', size ? `Корзина, товаров ${size}` : 'Корзина')
}
window.addEventListener('cartchange', updateCount)
updateCount()

const normalize = text => text.toLowerCase().replaceAll('ё', 'е')
function showResults() {
  const terms = normalize(input.value).trim().split(/\s+/)
  const matches = products.filter(p => {
    const label = normalize([p.name, p.type, categories[p.category], 'thousuka тылюбовь', ...p.options].join(' '))
    return terms.every(term => label.includes(term))
  })
  results.innerHTML = matches.map(p => `
    <a href="#/product/${p.id}">
      <img src="${p.image}" alt="">${p.name}<span>${p.price.toLocaleString('ru-RU')} ₽</span>
    </a>`).join('') || '<p>По вашему запросу ничего не найдено.</p>'
}
document.querySelector('.site-search').onclick = () => {
  input.value = ''
  showResults()
  search.showModal()
  input.focus()
}
input.oninput = showResults
search.onclick = event => {
  if (event.target.closest('a')) search.close()
  const b = search.getBoundingClientRect()
  if (event.clientY < b.top || event.clientY > b.bottom || event.clientX < b.left || event.clientX > b.right) search.close()
}
search.querySelector('form').onsubmit = e => {
  e.preventDefault()
  results.querySelector('a')?.click()
}
search.querySelector('button').onclick = () => search.close()
newsletter.onsubmit = event => {
  event.preventDefault()
  newsletter.reset()
  newsletter.querySelector('output').textContent = 'Демонстрационная версия. Адрес не сохранён, рассылка не подключена.'
}

let revision = 0
let disposeView
async function render() {
  const ticket = ++revision
  let [, route = '', slug = ''] = location.hash.split('/')
  if (location.hash && !location.hash.startsWith('#/')) route = '404'
  const product = route === 'product' && products.find(item => item.id === slug)
  if (route && !product && !Object.hasOwn(titles, route)) route = '404'
  const title = product?.name || titles[route]
  document.title = title ? `${title} · ТЫЛЮБОВЬ` : 'ТЫЛЮБОВЬ — THOUSUKA'
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close())
  setMenu(false)
  document.body.dataset.route = route || 'home'
  document.querySelectorAll('.site-nav a').forEach(a => {
    if (a.hash === '#/' + route) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  const view = document.createElement('div')
  let cleanup
  if (!route) cleanup = renderHome(view, header)
  else if (route === 'catalog' || product) renderShop(view, route, slug)
  else if (['cart','checkout','account','success','declined'].includes(route)) {
    const { renderOrders } = await import('./orders.js')
    if (revision !== ticket) return
    renderOrders(view, route, slug)
  } else {
    const { renderPage } = await import('./pages.js')
    if (revision !== ticket) return
    cleanup = renderPage(view, route, slug)
  }
  disposeView?.()
  disposeView = cleanup
  // Keep the same menu, search controls and cart counter across views.
  const pin = view.querySelector('[data-header-slot]')
  if (pin) pin.prepend(header)
  else if (main.contains(header)) main.before(header)
  main.replaceChildren(view)
  if (ticket > 1) main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', render)
render()
