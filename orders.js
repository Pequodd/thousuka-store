import { getCart, setCart } from './store.js'
import { products, recommendations, toggleFavorite } from './shop.js'

// All account and payment actions are local to the demo tab.
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])
const money = value => value.toLocaleString('ru-RU') + ' ₽'
const product = id => products.find(p => p.id === id)
const qtyOf = items => items.reduce((sum, item) => sum + item.qty, 0)
const sumOf = items => items.reduce((sum, item) => sum + item.price * item.qty, 0)
const asset = name => 'assets/orders/' + name + '.svg'
const icon = name => `<img alt="" src="${asset(name)}">`
const btn = (label, action, cls = 'od-link') =>
  `<button type="button" class="${cls}" data-action="${action}">${label}</button>`
const link = (href, label, cls = '') => `<a href="#/${href}" class="${cls}">${label}</a>`
const crumbs = (...links) =>
  `<nav class="od-crumbs" aria-label="Хлебные крошки">${links.join('<span>/</span>')}</nav>`
const catalog = link('catalog', 'Каталог')
const cart = link('cart', 'Корзина')

function itemPhoto(item) {
  const src = item.id === 'queen' ? 'assets/shop/eb5ed45e5411cc10.png' : item.image
  return link('product/' + item.id, `<img src="${src}" alt="${esc(item.name)}">`, 'od-photo od-' + item.id)
}

function optionText(item, compact = false) {
  const value = esc(item.option || item.defaultOption)
  if (!value || compact) return value
  if (item.id === 'queen' || item.id === 'platinum') return 'Туалетная вода, ' + value
  if (item.id === 'ring' || item.id === 'lingerie') return 'Размер: ' + value
  return 'Цвет: ' + value.toLowerCase()
}

function costs(items, delivery, totalLabel = 'Итого') {
  const total = money(sumOf(items))
  const fee = typeof delivery === 'number' ? delivery : 0
  return `
    <div class="od-pair">Товары, ${qtyOf(items)} шт.<span>${total}</span></div>
    <div class="od-pair">Доставка<span data-delivery-price>${typeof delivery === 'number' ? money(fee) : delivery}</span></div>
    <hr>
    <div class="od-pair od-large">${totalLabel}<span>${money(sumOf(items) + fee)}</span></div>`
}

function cartPage(items) {
  return `${crumbs(catalog, 'Корзина')}
    <h1>Корзина</h1>
    <div class="od-columns">
      <section>
        ${items.map((item, index) => `
          <article class="od-item" data-index="${index}">
            ${itemPhoto(item)}
            <div class="od-item-info">
              <div>
                <div class="od-pair od-large">
                  ${link('product/' + item.id, esc(item.name))}
                  <span>${money(item.price * item.qty)}</span>
                </div>
                <p>${optionText(item)}</p>
              </div>
              <div class="od-pair">
                <div class="od-count">
                  <button type="button" data-action="minus" aria-label="Уменьшить количество" ${item.qty <= 1 ? 'disabled' : ''}>−</button>
                  <output>${item.qty}</output>
                  <button type="button" data-action="plus" aria-label="Увеличить количество">+</button>
                </div>
                ${btn('Удалить', 'remove')}
              </div>
            </div>
          </article>`).join('')}
        ${link('catalog', 'Продолжить покупки', 'od-continue od-link')}
      </section>
      <aside class="od-summary">
        <h2>Ваш заказ</h2><hr>
        ${costs(items, 'При оформлении')}
        ${link('checkout', 'Оформить заказ', 'od-button')}
        <small>Стоимость доставки рассчитаем при оформлении заказа</small>
      </aside>
    </div>`
}

function changeQuantity(page, button) {
  const items = getCart()
  const index = Number(button.closest('[data-index]').dataset.index)
  const action = button.dataset.action
  if (action === 'remove') items.splice(index, 1)
  else items[index].qty = Math.max(1, items[index].qty + (action === 'plus' ? 1 : -1))
  setCart(items)
  renderOrders(page.parentNode, 'cart')
  const row = document.querySelector(`.od-item[data-index="${Math.min(index, items.length - 1)}"]`)
  const next = row?.querySelector(`[data-action="${action}"]:enabled`) || row?.querySelector('[data-action="plus"]')
  next?.focus({ preventScroll: true })
}

function emptyCart() {
  return `${crumbs(catalog, 'Корзина')}
    <section class="od-empty">
      <h1>Корзина пуста</h1>
      <p>Добавьте товары из каталога, чтобы оформить заказ</p>
      ${link('catalog', 'Перейти в каталог', 'od-button')}
    </section>
    ${recommendations(['gold','ring'], 'Вам может понравиться')}`
}

const fields = {
  first: 'Имя', last: 'Фамилия', phone: 'Телефон', email: 'Электронная почта',
  label: 'Название адреса', city: 'Город', street: 'Улица', house: 'Дом',
  apartment: 'Квартира', unit: 'Квартира или офис', entrance: 'Подъезд', floor: 'Этаж'
}
const validation = {
  first: 'Укажите имя', last: 'Укажите фамилию', city: 'Укажите город доставки',
  street: 'Укажите улицу', house: 'Укажите дом',
  email: 'Укажите полный адрес, например anna@example.ru', phone: 'Введите 10 цифр после +7',
  offer: 'Примите условия публичной оферты',
  consent: 'Дайте согласие на обработку персональных данных'
}

function field(name, data = {}, labeled = false) {
  const type = { phone: 'tel', email: 'email' }[name] || 'text'
  return `<label class="od-field">${labeled ? fields[name] : ''}
    <input name="${name}" type="${type}" aria-label="${fields[name]}" maxlength="100"
      ${validation[name] ? 'required' : ''} value="${esc(data[name])}" placeholder="${fields[name]}">
    <span class="od-error" aria-live="polite"></span>
  </label>`
}

function check(name, text, checked = false) {
  return `<div>
    <label class="od-check">
      <input type="checkbox" name="${name}" ${validation[name] ? 'required' : ''} ${checked ? 'checked' : ''}>
      <span>${text}</span>
    </label><span class="od-error" aria-live="polite"></span>
  </div>`
}

function validate(form) {
  let first
  for (const input of form.querySelectorAll('input[required]:enabled')) {
    const name = input.name
    let valid = input.validity.valid && input.value.trim().length > 0
    if (name === 'phone') valid = /^[+\d ()-]+$/.test(input.value) && /^(?:7|8)?\d{10}$/.test(input.value.replace(/\D/g, ''))
    if (name === 'email') valid = valid && /@.+\..+/.test(input.value)
    const container = input.type === 'checkbox' ? input.parentElement.parentElement : input.parentElement
    container.querySelector('.od-error').textContent = valid ? '' : validation[name]
    input.setAttribute('aria-invalid', String(!valid))
    if (!valid) first ??= input
  }
  first?.focus()
  return !first
}

const profile = { first: 'Анна', last: 'Смирнова', phone: '+7 (999) 123-45-67', email: 'anna.s@example.com' }
const addresses = [
  { label: 'Дом', city: 'Москва', street: 'Лесная', house: '8', unit: '12', entrance: '2', floor: '3' },
  { label: 'Работа', city: 'Москва', street: 'Большая Никитская', house: '12', unit: '24', entrance: '1', floor: '2' }
]
const cards = [
  { type: 'МИР', code: '4821', expires: '08/29' },
  { type: 'Visa', code: '4242', expires: '11/28' }
]
const orders = []
let checkout = null
let lastAttempt

function addressText(item) {
  const unit = item.unit || item.apartment
  const prefix = item.label === 'Работа' ? 'офис' : 'кв.'
  return `${item.city}, ул. ${item.street}, д. ${item.house}${unit ? ', ' + prefix + ' ' + unit : ''}`
}

function summary(items, result = false) {
  return `<div class="od-pair"><h2>Ваш заказ</h2>${result ? '' : link('cart', 'Изменить', 'od-link')}</div>
    ${items.map(item => `<div class="od-summary-product">
      ${itemPhoto(item)}
      <div>${item.id === 'medium' ? 'Сумка Medium' : esc(item.name)}
        <p>${optionText(item, true)}  ·  ${item.qty} шт.  ·  ${money(item.price * item.qty)}</p>
      </div>
    </div>`).join('')}
    <hr>
    ${costs(items, result ? 450 : 'Укажите адрес')}`
}

function paymentFields() {
  return `<div class="od-stack">
    <label class="od-field"><input disabled aria-label="Номер карты" value="Тестовая карта •••• 0000"></label>
    <div class="od-fields">
      <label class="od-field"><input disabled aria-label="Срок действия" value="12 / 30"></label>
      <label class="od-field"><input disabled aria-label="Код безопасности" value="•••"></label>
    </div>
  </div>`
}

function checkoutPage(items) {
  checkout ??= { info: {}, delivery: 'courier', payment: 'demo' }
  const { info } = checkout
  return `${crumbs(catalog, cart, 'Оформление заказа')}
    <h1>Оформление заказа</h1>
    <form class="od-columns" data-form="checkout" novalidate autocomplete="off">
      <section class="od-form">
        <h2 class="od-pair">Получатель${btn('Из личного кабинета', 'fill')}</h2>
        <div class="od-fields">${['first','last','phone','email'].map(name => field(name, info)).join('')}</div>
        <div class="od-note">Для оформления и доставки заказа используем данные получателя.
          ${link('legal/privacy', 'Политика обработки персональных данных', 'od-link')}
        </div><hr>
        <h2 class="od-pair">Доставка${addresses.length ? btn('Мои адреса', 'saved') : ''}</h2>
        <div class="od-stack">
          <div class="od-tabs">
            <button type="button" data-action="courier" aria-pressed="${checkout.delivery !== 'pickup'}">Курьером</button>
            <button type="button" data-action="pickup" aria-pressed="${checkout.delivery === 'pickup'}">В пункт выдачи</button>
          </div>
          ${shipping()}
        </div><hr>
        <h2 class="od-pair">Оплата${cards.length ? btn('Мои карты', 'card-options') : ''}</h2>
        ${paymentOptions()}
      </section>
      <aside class="od-summary">
        ${summary(items)}
        <div class="od-consents">
          ${check('offer', 'Принимаю условия ' + link('legal/offer', 'публичной оферты'), info.offer)}
          ${check('consent', 'Даю согласие на ' + link('legal/consent', 'обработку персональных данных') + ' для оформления и доставки заказа', info.consent)}
          ${check('ads', 'Хочу получать ' + link('legal/newsletter', 'рекламную рассылку') + ' по электронной почте (необязательно)', info.ads)}
        </div>
        <button class="od-button" type="submit">Оплатить</button>
        <small>Демо-магазин. Деньги не списываются, заказ не отправляется. Используйте вымышленные данные.</small>
      </aside>
    </form>`
}

function updateTotal(form, items) {
  const address = form.elements.city?.value.trim() && form.elements.street?.value.trim() && form.elements.house?.value.trim()
  const ready = address || checkout.delivery !== 'courier'
  form.querySelector('[data-delivery-price]').textContent = ready ? money(450) : 'Укажите адрес'
  form.querySelector('.od-summary .od-large span').textContent = money(sumOf(items) + (ready ? 450 : 0))
}

function resultPage(success) {
  const sample = ['queen','medium'].map(id => ({ ...product(id), qty: 1 }))
  const attempt = success ? orders[0] : lastAttempt
  const { items, id, address, recipient, pickup } = attempt || {
    items: sample, id: '10482', address: 'Москва, ул. Большая Никитская, д. 12, кв. 24', recipient: 'Анна Орлова  ·  +7 (999) •••-45-67'
  }
  const retry = getCart().length ? 'checkout' : 'catalog'
  return `${crumbs(catalog, cart, 'Оплата')}
    <h1>${success ? 'Заказ оплачен' : 'Оплата отклонена'}</h1>
    <div class="od-columns">
      <section class="od-stack od-result">
        <div class="od-stack">
          <h2>${success ? 'Спасибо за покупку!' : 'Банк отклонил платёж'}</h2>
          <p>${success ? 'Заказ № ' + id + ' принят. Следить за его статусом можно в личном кабинете.' :
            'Проверьте баланс и лимит на покупки в интернете. Попробуйте ещё раз или оплатите другой картой.'}</p>
          <small>Демонстрационный режим. Платёж не проводился.</small>
        </div>
        <div class="od-actions">
          ${success ? link('account/' + id, 'Отследить заказ', 'od-button') : link(retry, 'Повторить оплату', 'od-button')}
          ${success ? link('catalog', 'Вернуться в каталог', 'od-link') : link(retry + '/cards', 'Оплатить другой картой', 'od-link')}
        </div>
        ${success ? `<hr><div class="od-stack"><h2>${pickup ? 'Пункт выдачи' : 'Доставка курьером'}</h2>
          <p>${esc(address)}</p><p>${esc(recipient)}</p></div>` : ''}
      </section>
      <aside class="od-summary">${summary(items, true)}</aside>
    </div>`
}

const pickups = [
  ['ул. Лесная, д. 5', '09:00–21:00'],
  ['ул. Новослободская, д. 16', '10:00–22:00'],
  ['ул. Долгоруковская, д. 29', '09:00–20:00']
]

function pickupMap() {
  const { point = 0, selected } = checkout
  const [address, hours] = pickups[point]
  if (selected) {
    return `<div class="od-choice">
      <div>Москва, ${address}<small>Ежедневно, ${hours}  ·  Доставка 450 ₽</small></div>
      ${btn('Изменить пункт', 'pickup')}
    </div>`
  }
  return `<p>Пункты выдачи в Москве</p>
    <div class="od-pickup">
      <div class="od-map">
        <img src="assets/orders/map.png" alt="Схема пунктов выдачи в Москве">
        ${pickups.map(([addr], i) => `<button type="button" class="od-pin" data-action="point:${i}" aria-label="${addr}" aria-pressed="${i === point}">${i + 1}</button>`).join('')}
      </div>
      <div class="od-points">
        ${pickups.map(([addr, hours], i) => `<button type="button" class="od-choice" aria-pressed="${i === point}" data-action="point:${i}">
          <span class="od-pin">${i + 1}</span>
          <span>${addr}<small>Ежедневно, ${hours}</small></span>
        </button>`).join('')}
        ${btn('Выбрать пункт выдачи', 'select-point', 'od-button')}
      </div>
    </div>`
}

function bankCard(card) {
  return `<span class="od-bank ${card.type === 'Visa' ? 'od-visa' : ''}">${card.type}</span>`
}

function savedChoices(kind) {
  const payment = kind === 'payment'
  const entries = payment ? cards : addresses
  const index = checkout[kind + 'Index'] || 0
  const open = checkout[kind + 'Open']
  const change = payment ? 'card-options' : 'saved'
  const title = payment ? 'Карты' : 'Адреса'
  const tag = open ? 'button' : 'div'
  return `<div class="od-stack">
    ${open ? `<div class="od-pair">${title} из личного кабинета
      ${link('account/' + (payment ? 'cards' : 'addresses'), payment ? 'Управлять картами' : 'Управлять адресами', 'od-link')}
    </div>` : ''}
    <div class="${open ? 'od-fields' : ''}">
      ${entries.map((item, i) => {
        if (!open && i !== index) return ''
        const title = payment ? item.type + '  ••••  ' + item.code : esc(item.label)
        return `<${tag} class="od-choice" ${open ? 'type="button" data-action="' + kind + ':' + i + '" aria-pressed="' + (index === i) + '"' : ''}>
          ${open ? (i === index ? icon('radio') : '<span class="od-radio"></span>') : ''}
          ${payment ? bankCard(item) : ''}
          <span>${title}${!i ? (payment ? '  ·  Основная' : '  ·  Основной') : ''}
            ${payment ? '<small>Действует до ' + item.expires + '</small>' :
              '<br>' + esc(addressText(item)) + '<small>' + esc(floorText(item)) + '</small>'}
          </span>
          ${open ? '' : btn('Изменить', change)}
        </${tag}>`
      }).join('')}
    </div>
    ${open ? `<div class="od-actions">
      ${btn(payment ? 'Выбрать карту' : 'Выбрать адрес', payment ? 'use-card' : 'use-address', 'od-button')}
      ${btn(payment ? 'Другая карта' : 'Другой адрес', payment ? 'demo' : 'courier')}
    </div>` : ''}
  </div>`
}

function shipping() {
  const { delivery, info } = checkout
  if (delivery === 'pickup') return pickupMap()
  if (delivery === 'saved') return savedChoices('delivery')
  return `<div class="od-fields">${field('city',info)}${field('street',info)}</div>
          <div class="od-fields od-thirds">${field('house',info)}${field('apartment',info)}${field('entrance',info)}</div>`
}

function paymentOptions() {
  const { payment } = checkout
  return `<div class="od-stack">
    ${payment === 'saved' ? savedChoices('payment') : '<p>Банковской картой онлайн</p>' + paymentFields()}
    ${check('decline', 'Смоделировать отказ банка', checkout.info.decline)}
  </div>`
}

function checkoutAction(action, index) {
  switch (action) {
    case 'fill':
      Object.assign(checkout.info, profile)
      if (addresses.length && checkout.delivery === 'courier') checkout.delivery = 'saved'
      if (cards.length) checkout.payment = 'saved'
      break
    case 'pickup':
    case 'courier': checkout.delivery = action; checkout.selected = false; break
    case 'saved': checkout.delivery = 'saved'; checkout.deliveryOpen = true; break
    case 'card-options': checkout.payment = 'saved'; checkout.paymentOpen = true; break
    case 'demo': checkout.payment = 'demo'; break
    case 'use-card': checkout.paymentOpen = false; break
    case 'use-address': checkout.deliveryOpen = false; break
    case 'point': checkout.point = index; break
    case 'select-point': checkout.selected = true; break
    case 'payment':
    case 'delivery': checkout[action + 'Index'] = index; break
    default: return false
  }
  return true
}

function placeOrder(items) {
  const { info, delivery, deliveryIndex, point, payment, paymentIndex } = checkout
  const pickup = delivery === 'pickup'
  const address = pickup ? 'Москва, ' + pickups[point || 0][0]
    : addressText(delivery === 'saved' ? addresses[deliveryIndex || 0] : info)
  const card = payment === 'saved' ? cards[paymentIndex || 0] : { type: 'Демо', code: '0000' }
  const attempt = {
    id: String(10483 + orders.length), items, address, pickup, card,
    recipient: info.first + ' ' + info.last + '  ·  ••• ' + info.phone.replace(/\D/g,'').slice(-4)
  }
  if (info.decline) {
    lastAttempt = attempt
    info.decline = false
    location.hash = '#/declined'
    return
  }
  orders.unshift(attempt)
  checkout = null
  setCart([])
  location.hash = '#/success'
}

const sections = { orders: 'Мои заказы', profile: 'Личные данные', addresses: 'Адреса доставки', cards: 'Способы оплаты' }
let signedIn = true
let listView = false

function account(slug) {
  if (!signedIn) {
    return `<section class="od-empty">
      <h1>Личный кабинет</h1>
      ${btn('Войти в демо-кабинет', 'login', 'od-button')}
    </section>`
  }
  const order = orders.find(item => item.id === slug) || sampleOrders().find(item => item.id === slug)
  const section = Object.hasOwn(sections, slug) ? slug : 'orders'
  const path = [link('', 'Главная'), link('account', 'Личный кабинет')]
  if (order) path.push(link('account', 'Мои заказы'), 'Заказ № ' + order.id)
  else path.push(sections[section])
  const content = {
    orders: () => order ? orderDetails(order) : historyPage(),
    profile: profilePage,
    addresses: () => savedPage(false),
    cards: () => savedPage(true)
  }
  return `${crumbs(...path)}
    <div class="od-account-grid">
      <aside class="od-side">
        <div>
          <h3>${esc(profile.first)} ${esc(profile.last)}</h3>
          <p>${esc(profile.email)}</p>
        </div>
        <nav aria-label="Личный кабинет">
          ${Object.entries(sections).map(([id,name]) =>
            `<a href="#/account${id === 'orders' ? '' : '/' + id}" ${id === section ? 'aria-current="page"' : ''}>${name}</a>`).join('')}
        </nav>
        ${btn('Выйти', 'logout')}
      </aside>
      <section>${content[section]()}</section>
    </div>`
}

function profilePage() {
  return `<form class="od-profile" data-form="profile" novalidate autocomplete="off">
    <div>
      <h1>Личные данные</h1>
      <div class="od-stack">
        <div class="od-fields">${field('first',profile,true)}${field('last',profile,true)}</div>
        ${field('phone',profile,true)}
        ${field('email',profile,true)}
        <button type="submit" class="od-button">Сохранить изменения</button>
      </div>
    </div>
    <div class="od-invitation">
      <p>Закрытые показы</p>
      <p>Приглашения и анонсы коллекций будем отправлять на ${esc(profile.email)}.</p>
      ${check('newsletter', 'Получать письма', profile.newsletter)}
    </div>
  </form>`
}

function savedPage(payment) {
  const entries = payment ? cards : addresses
  return `<div class="od-pair od-heading">
    <h1>${payment ? sections.cards : sections.addresses}</h1>
    ${btn(payment ? 'Добавить карту' : 'Добавить адрес', payment ? 'new-card' : 'new-address', 'od-button')}
  </div>
  <div class="od-saved">${entries.map((item, index) => `<div>
    ${payment ? cardFace(item) : envelope(item, !index)}
    <div class="od-controls">
      ${btn(icon(index ? 'unselected' : 'selected') + (payment
        ? (index ? 'Сделать основной' : 'Основная карта')
        : (index ? 'Сделать основным' : 'Основной адрес')), 'primary:' + index, index ? '' : 'od-primary')}
      ${payment ? '' : btn('Изменить', 'edit:' + index)}
      ${btn(payment ? 'Отвязать карту' : 'Удалить', 'delete:' + index, 'od-remove')}
    </div>
  </div>`).join('')}</div>`
}

function floorText(item) {
  return [item.entrance && 'Подъезд ' + item.entrance, item.floor && 'этаж ' + item.floor].filter(Boolean).join(', ')
}

function envelope(item, primary) {
  return `<div class="od-address">
    <div class="od-stamp"><img src="assets/orders/${item.label === 'Работа' ? 'office' : 'home'}.png" alt="">
      ${primary ? icon('stamp') : ''}</div>
    <h3>${esc(item.label)}</h3>
    <p>${esc(item.city)}</p>
    <p>${esc(addressText(item).slice(item.city.length + 2))}</p>
    <hr><p>${esc(floorText(item))}</p>
  </div>`
}

function cardFace(card) {
  const type = card.type === 'Visa' ? 'visa' : 'mir'
  return `<div class="od-card od-card-${type}">
    <img alt="" src="assets/orders/${type}.png">
    ${icon(type + '-mark')}
    <div>${card.type}</div>
    <div class="od-card-code">••••  ••••  ••••  ${card.code}</div>
    <div class="od-pair"><span>ANNA SMIRNOVA</span><span>${card.expires}</span></div>
  </div>`
}

function modal(page, title, body, kind = 'notice') {
  const dialog = document.createElement('dialog')
  dialog.className = 'od-modal od-modal-' + kind
  dialog.setAttribute('aria-labelledby', 'od-title')
  dialog.innerHTML = `<div class="od-pair">
    <h2 id="od-title">${title}</h2>
    <button class="od-close" aria-label="Закрыть" type="button" data-action="close">×</button>
  </div>${body}`
  page.append(dialog)
  dialog.addEventListener('close', () => dialog.remove(), { once: true })
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
  dialog.showModal()
}

function addressDialog(page, index) {
  const item = addresses[index] || {}
  const editing = Boolean(addresses[index])
  const content = `<div class="od-fields">${field('label', item)}${field('city',item)}</div>
    ${field('street',item)}
    <div class="od-fields">${field('house',item)}${field('unit',item)}${field('entrance',item)}${field('floor',item)}</div>`
  modal(page, editing ? 'Изменить адрес' : 'Новый адрес',
    `<form data-form="address" data-index="${editing ? index : -1}" autocomplete="off" novalidate>
      <div class="od-stack">${content}</div>
      ${editing ? '' : check('primary', 'Сделать основным')}
      ${modalActions(editing ? 'Сохранить изменения' : 'Добавить адрес')}
    </form>`, 'address')
}

function cardDialog(page) {
  modal(page, 'Новая карта', `<form data-form="card">
    ${paymentFields()}
    <small>Демо-режим. Можно добавить только тестовую карту без списаний.</small>
    ${check('primary', 'Сделать основной')}
    ${modalActions('Добавить карту')}
  </form>`, 'card')
}

function modalActions(label) {
  return `<div class="od-actions"><button type="submit" class="od-button">${label}</button>${btn('Отмена', 'close')}</div>`
}

function sampleOrders() {
  const item = (id, price, option, name) => {
    const p = product(id)
    return { ...p, id, name: name || p?.name, qty: 1, price, option }
  }
  const queen = item('queen',21400,'Туалетная вода, 50 мл')
  const medium = item('medium',21400,'Цвет — красный')
  const clutch = item('clutch',21400,'Цвет — чёрный','Сумка-клатч с цепью')
  const ring = item('ring',51400,'Красный камень')
  return [
    { id: '10482', date: '14 декабря', title: 'Доставим 18 декабря', items: [queen,medium,clutch,ring], stage: 1 },
    { id: '10463', date: '12 декабря', title: 'Заберите до 20 декабря', items: [clutch], stage: 1, pickup: true, code: 'G6354211-211' },
    { id: '10451', date: '11 декабря', title: 'Отправим 17 декабря',
      items: [item('gold',21400,'50 мл','THOUSUKA Gold'),medium,item('leather',41400,'Чёрная'),queen,clutch], stage: 0 },
    { id: '10377', date: '30 ноября', title: 'Получен 4 декабря', items: [item('lingerie',21400,'M','Кружевное боди')], stage: 2 },
    { id: '10322', date: '22 ноября', title: 'Деньги возвращены', items: [item('platinum',21400,'50 мл','THOUSUKA Platinum')], stage: 2, refunded: true }
  ]
}

function progress(order, width = '') {
  const step = order.stage || 0
  const labels = order.refunded ? ['Оплачен','Отменён','Возврат'] : order.pickup
    ? ['Собран','Готов к выдаче','Получен'] : [step ? 'Собран' : 'Собираем','В пути','Доставлен']
  const line = width && step === 1 ? icon(width) : `<div class="od-line od-line-${step}">
    ${labels.map((_,i) => icon(i === step ? 'active' : i < step ? 'done' : 'pending')).join('')}</div>`
  return `<div class="od-progress">
    ${line}
    <div>${labels.map((s,i) => i === step ? `<b>${s}</b>` : `<span>${s}</span>`).join('')}</div>
  </div>`
}

const shots = {
  queen: '90c3ade68ca56c72', medium: 'cd01e2314812ae88', clutch: 'eb7e23cc00f98213',
  gold: '4680749a852c6420', ring: 'dfc2e8851f7dc74e', platinum: '445b47b3013f346d',
  lingerie: '2678555c0b1142ba', leather: 'c1968f5e290b95ef'
}

function shot(item) {
  const src = shots[item.id] ? 'assets/shop/' + shots[item.id] + '.png' : item.image
  return `<span class="od-shot od-pic-${item.id}"><img alt="" src="${src}"></span>`
}

function orderNumber(order, latest = false) {
  return `<div class="od-number"><strong>Заказ № ${order.id}</strong>
    <span>${order.date ? 'от ' + order.date + ' 2026' : 'Демо-заказ'}</span>
    ${latest ? '<span class="od-tag">Последний заказ</span>' : ''}
  </div>`
}

function copyButton(code, track = false) {
  return `<button type="button" class="od-copy" data-action="copy" data-copy="${code}">
    <span>${code}</span>${icon(track ? 'copy-track' : 'copy')}</button>`
}

function featured(order) {
  return `<a class="od-feature" href="#/account/${order.id}">
    <div>
      ${orderNumber(order, !orders.length)}
      <h3>${order.title}</h3>
      ${progress(order, 'stage')}
    </div>
    <div class="od-composition">
      <div>${['bag','handle','scent','bottle'].map(key => icon('shadow-' + key)).join('')}
        ${shot(order.items[1])}${shot(order.items[0])}
      </div>
      <b>+2</b>
    </div>
    <div class="od-stack">
      <div class="od-pair">4 товара<span>${money(sumOf(order.items))}</span></div>
      <span class="od-button">Детали заказа</span>
    </div>
  </a>`
}

function historyRow(order) {
  const items = order.items
  const multi = items.length > 1
  const total = money(sumOf(items) + (order.date ? 0 : 450))
  const heading = order.title || 'Заказ принят'
  const code = order.code
  return `<article class="od-row">
    <a class="od-row-name" href="#/account/${order.id}">
      <div class="${multi ? 'od-mosaic' : 'od-thumbnail'}">${multi
        ? items.slice(0,3).map(shot).join('') + (items.length > 3 ? '<b>+' + (items.length-3) + '</b>' : '') : shot(items[0])}
      </div>
      <div>${orderNumber(order)}
        <p>${esc(items[0].name)} ${multi ? 'и ещё ' + (items.length - 1) : '  ' + items[0].qty + ' шт.'}</p>
      </div>
    </a>
    <div>${heading}${progress(order)}</div>
    <strong>${total}</strong>
    ${code ? `<div class="od-pick-code"><small>Код получения</small>${copyButton(code)}</div>` :
      btn((order.refunded ? 'Детали возврата' : 'Детали заказа') + ' <span>+</span>', 'expand', 'od-expand')}
    <div hidden class="od-extra">
      ${items.map(item => `<p>${esc(item.name)}  ·  ${item.qty} шт.  ·  ${money(item.price * item.qty)}</p>`).join('')}
      ${link('account/' + order.id, 'Открыть заказ', 'od-link')}
    </div>
  </article>`
}

function historyPage() {
  const [main, ...rest] = sampleOrders()
  return `<div class="od-history">
    <h3>Активные заказы <span>${orders.length + 3}</span></h3>
    ${orders.map(historyRow).join('')}
    ${featured(main)}
    ${rest.slice(0,2).map(historyRow).join('')}
    <h3>История заказов <span>2</span></h3>
    ${rest.slice(2).map(historyRow).join('')}
  </div>`
}

function orderDetails(order) {
  const { items, id } = order
  const method = order.card || { type: 'МИР', code: '4821' }
  const track = order.code || (id === '10482' ? '1048 2063 5801' : id)
  const title = id === '10482' ? 'Курьер приедет 18 декабря' : order.title || 'Заказ принят'
  return `<div class="od-stack od-details">
    <div class="od-pair od-detail-title">
      <h1>Заказ № ${id}</h1><span>${order.date ? 'от ' + order.date + ' 2026' : 'Демо-заказ'}</span>
      ${link('contacts', 'Помощь с заказом', 'od-link')}
    </div>
    <div class="od-tracking">
      <div><h3>${title}</h3><p>${esc(order.address || (order.pickup ? 'Москва, ул. Лесная, д. 5' : 'Москва, ул. Лесная, д. 8, кв. 12'))}</p>
        ${progress(order,'stage-large')}
      </div>
      <div class="od-stack">
        <div class="od-pair">${order.code ? 'Код получения' : 'Трек-номер'}${copyButton(track,true)}</div>
        ${btn('Отследить заказ','track','od-button')}
      </div>
    </div>
    <div class="od-detail-grid">
      <div>
        <div class="od-pair">
          <h3>Состав заказа <span>${qtyOf(items)}</span></h3>
          <div class="od-views">
            <button type="button" aria-label="Плитка" data-action="grid">${icon(listView ? 'grid' : 'grid-active')}</button>
            <button type="button" aria-label="Список" data-action="list">${icon(listView ? 'list-active' : 'list')}</button>
          </div>
        </div>
        <div class="od-composition-items ${listView ? 'od-list' : ''}">
          ${items.map(item => `<a href="#/product/${item.id}">
            <div class="od-thumbnail">${shot(item)}</div>
            <div>${esc(item.name)}<p>${esc(item.option)}</p></div>
            <div class="od-pair">${item.qty} шт.<strong>${money(item.price * item.qty)}</strong></div>
          </a>`).join('')}
        </div>
      </div>
      <aside class="od-stack od-paid">
        <h3>Стоимость заказа</h3>
        ${costs(items,order.date ? 0 : 450,order.refunded ? 'Возврат' : 'Оплачено')}
        <p>Карта ${method.type}  ••••  ${method.code}</p>
      </aside>
    </div>
  </div>`
}

function submitForm(event, page, slug, items) {
  event.preventDefault()
  const form = event.target
  if (!validate(form)) return
  const data = Object.fromEntries(new FormData(form))
  const root = page.parentNode
  const kind = form.dataset.form
  if (kind === 'checkout') {
    Object.assign(checkout.info, data)
    placeOrder(items)
    return
  }
  if (kind === 'profile') {
    Object.assign(profile, data, { newsletter: !!data.newsletter })
    renderOrders(root, 'account', slug)
    modal(root.firstElementChild, 'Данные сохранены', btn('Готово','close','od-button'))
    return
  }
  if (kind === 'card') {
    const card = { type: 'Демо', code: '0000', expires: '12/30' }
    if (!cards.some(c => c.code === card.code)) cards[data.primary ? 'unshift' : 'push'](card)
  }
  if (kind === 'address') {
    if (!data.label.trim()) data.label = 'Мой адрес'
    const index = Number(form.dataset.index)
    if (index >= 0) addresses[index] = data
    else addresses[data.primary ? 'unshift' : 'push'](data)
  }
  resetSavedSelection()
  renderOrders(root, 'account', slug)
}

function resetSavedSelection() {
  if (!checkout) return
  checkout.paymentIndex = checkout.deliveryIndex = 0
  if (!cards.length) checkout.payment = 'demo'
  if (!addresses.length && checkout.delivery === 'saved') checkout.delivery = 'courier'
}

async function copyCode(button) {
  const span = button.querySelector('span')
  try {
    await navigator.clipboard.writeText(button.dataset.copy)
    span.textContent = 'Скопировано'
    setTimeout(() => { span.textContent = button.dataset.copy }, 1400)
  } catch {
    const range = document.createRange()
    range.selectNodeContents(span)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
  }
}

function handleClick(event, page, route, slug) {
  const favorite = event.target.closest('[data-favorite]')
  if (favorite) {
    favorite.setAttribute('aria-pressed', String(toggleFavorite(favorite.dataset.favorite)))
    return
  }
  const button = event.target.closest('[data-action]')
  if (!button) return
  const [action, value] = button.dataset.action.split(':')
  const index = Number(value)
  const root = page.parentNode
  if (route === 'checkout' && checkoutAction(action,index)) {
    const position = window.scrollY
    renderOrders(root,route)
    root.querySelector(`[data-action="${button.dataset.action}"]`)?.focus({ preventScroll: true })
    window.scrollTo({ top: position, behavior: 'instant' })
    return
  }
  const entries = slug === 'cards' ? cards : addresses
  switch (action) {
    case 'remove':
    case 'plus':
    case 'minus': return changeQuantity(page, button)
    case 'new-card': return cardDialog(page)
    case 'new-address':
    case 'edit': return addressDialog(page, index)
    case 'close': return button.closest('dialog').close()
    case 'copy': return copyCode(button)
    case 'track': {
      const order = orders.find(item => item.id === slug) || sampleOrders().find(item => item.id === slug)
      return modal(page, 'Заказ № ' + order.id, `<p>${order.title || 'Заказ принят'}</p>${progress(order)}${btn('Готово','close','od-button')}`)
    }
    case 'expand': {
      const extra = button.parentElement.querySelector('.od-extra')
      extra.hidden = !extra.hidden
      button.setAttribute('aria-expanded', String(!extra.hidden))
      button.querySelector('span').textContent = extra.hidden ? '+' : '−'
      return
    }
    case 'primary':
      entries.unshift(...entries.splice(index,1))
      resetSavedSelection()
      break
    case 'delete':
      entries.splice(index,1)
      resetSavedSelection()
      break
    case 'grid':
    case 'list': listView = action === 'list'; break
    case 'logout':
    case 'login': signedIn = action === 'login'; break
    default: return
  }
  renderOrders(root,route,slug)
}

export function renderOrders(root, route, slug = '') {
  const items = getCart().filter(item => product(item.id)).map(item => ({ ...product(item.id), ...item }))
  const page = document.createElement('div')
  page.className = 'od od-' + route
  switch (route) {
    case 'cart':
      page.innerHTML = items.length ? cartPage(items) : emptyCart()
      break
    case 'checkout':
      if (checkout && slug === 'cards' && cards.length) checkoutAction('card-options')
      page.innerHTML = items.length ? checkoutPage(items) : emptyCart()
      if (items.length) {
        const form = page.querySelector('form')
        updateTotal(form,items)
        form.addEventListener('input', ({ target }) => {
          checkout.info[target.name] = target.type === 'checkbox' ? target.checked : target.value
          updateTotal(form,items)
        })
      }
      break
    case 'account': page.innerHTML = account(slug); break
    case 'success':
    case 'declined': page.innerHTML = resultPage(route === 'success'); break
  }
  page.addEventListener('click', event => handleClick(event,page,route,slug))
  page.addEventListener('submit', event => submitForm(event,page,slug,items))
  root.replaceChildren(page)
}
