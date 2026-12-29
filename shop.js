import { addItem } from './store.js'

const picture = hash => `assets/shop/${hash}.png`
const icon = hash => `assets/shop/${hash}.svg`
const price = amount => amount.toLocaleString('ru-RU') + ' ₽'
const groups = {
  perfume: 'Парфюм', bags: 'Сумки', jewelry: 'Украшения', lingerie: 'Бельё',
}
const perfume = {
  category: 'perfume', type: 'Туалетная вода', options: ['50 мл'], defaultOption: '50 мл',
  specs: { 'Тип': 'Туалетная вода', 'Объём': '50 мл' }, related: ['queen', 'ring'],
}
const bag = {
  category: 'bags', options: ['Чёрный', 'Красный'], defaultOption: 'Чёрный',
  related: ['queen', 'ring'],
}

export const products = [
  {
    ...perfume, id: 'gold', name: 'Gold', image: picture('4680749a852c6420'), preorder: true,
    photos: [picture('533dd17ce96319f5')],
    tagline: 'Тёплый свет на чёрном стекле.',
    description: 'Gold — аромат для вечера, который хочется продлить. Золотой блеск крышки и матовый чёрный флакон передают его настроение: тёплое, чувственное и чуть загадочное.',
  },
  {
    ...perfume, id: 'queen', name: 'Queen of Obsession', image: picture('90c3ade68ca56c72'),
    photos: ['eb5ed45e5411cc10', 'b1153fb353b081fe', '377a34b353900b3b'].map(picture),
    tagline: 'Алая вспышка на чёрном стекле.',
    description: 'Queen of Obsession — аромат с дерзким, театральным настроением. Алый акцент на строгом чёрном флаконе напоминает красную помаду в вечернем образе: одного штриха достаточно.',
    related: ['gold', 'ring'],
  },
  {
    ...perfume, id: 'platinum', name: 'Platinum', image: picture('445b47b3013f346d'),
    tagline: 'Серебристый акцент на чёрном стекле.',
    description: 'Флакон Platinum сочетает матовое чёрное стекло и серебристую отделку. Туалетная вода из парфюмерной коллекции THOUSUKA.',
  },
  {
    ...bag, id: 'medium', name: 'Сумка через плечо с цепью Medium', image: picture('cd01e2314812ae88'),
    options: ['Красный', 'Чёрный'], defaultOption: 'Красный',
    tagline: 'Рельефная фактура и широкая цепь.',
    description: 'У сумки Medium объёмная лицевая панель с крупной стёжкой. Цепь добавляет блеска и подчёркивает геометрию сумки. Красный вариант особенно выразителен с однотонным пальто или жакетом.',
    specs: { 'Модель': 'Medium', 'Цвет': 'Красный' },
  },
  {
    ...bag, id: 'mini', name: 'Лакированная мини-сумка', image: picture('e84e9a28ae769067'),
    tagline: 'Мягкий силуэт и глянцевая поверхность.',
    description: 'Мини-сумка с широкой ручкой и контрастной застёжкой. Лакированная поверхность отражает свет.',
  },
  {
    ...bag, id: 'clutch', name: 'Сумка-клатч с цепью', image: picture('eb7e23cc00f98213'),
    tagline: 'Лаконичная форма и крупные звенья.',
    description: 'Компактный клатч с закруглёнными углами. Золотистая цепь проходит по верхнему краю клапана.',
  },
  {
    ...bag, id: 'leather', name: 'Кожаная мини-сумка', image: picture('c1968f5e290b95ef'),
    tagline: 'Строгий силуэт и тонкие ручки.',
    description: 'Кожаная мини-сумка с длинными ручками и круглой застёжкой. Трапециевидная форма подчёркивает линию клапана.',
  },
  {
    ...bag, id: 'leather-red', name: 'Кожаная мини-сумка', image: picture('c8d60bd8678c3897'),
    price: 11400, options: ['Красный', 'Чёрный'], defaultOption: 'Красный',
    tagline: 'Яркий акцент и тонкие ручки.',
    description: 'Кожаная мини-сумка с длинными ручками и круглой застёжкой. Трапециевидная форма подчёркивает линию клапана.',
  },
  {
    id: 'ring', category: 'jewelry', name: 'Кольцо с красным камнем', image: picture('dfc2e8851f7dc74e'),
    price: 51400, options: ['16', '16,5', '17', '17,5', '18'], defaultOption: '17', unavailable: '18',
    tagline: 'Красный камень в сияющей оправе.',
    description: 'Крупный красный камень в центре окружён прозрачными вставками. Оправа подчёркивает глубину цвета. Кольцо выразительно смотрится само по себе, особенно с лаконичным вечерним образом.',
    specs: { 'Тип': 'Кольцо', 'Цвет вставки': 'Красный' }, related: ['queen', 'medium'],
  },
  {
    id: 'lingerie', category: 'lingerie', name: 'Комплект белья', image: picture('2678555c0b1142ba'),
    options: ['XS', 'S', 'M', 'L'], defaultOption: 'M', unavailable: 'L',
    tagline: 'Цветочное кружево и тонкие бретели.',
    description: 'Комплект из красного кружева с цветочным рисунком. Тонкие бретели и фигурные края подчёркивают линию плеч и силуэт. Кружево можно оставить заметным под свободным жакетом.',
    specs: { 'Цвет': 'Красный', 'Категория': 'Комплект белья' }, related: ['medium', 'ring'],
  },
].map(item => ({ price: 21400, type: groups[item.category], photos: [item.image], ...item }))

const findProduct = id => products.find(p => p.id === id)
const isPerfume = p => p.category === 'perfume'
function tileName(p) {
  if (!isPerfume(p)) return p.name
  const wrap = p.preorder ? ' ' : ' <br class="shop-mobile-break">'
  const name = p.id === 'queen' ? 'Queen of <br class="shop-wide-break">Obsession' : p.name
  return `Туалетная вода THOUSUKA${wrap}${name}`
}
const favoritesKey = 'thousuka.favorites'
let favorites = new Set()
try {
  favorites = new Set(JSON.parse(localStorage.getItem(favoritesKey)))
} catch { /* Избранное остаётся доступным в текущей вкладке. */ }

export const isFavorite = id => favorites.has(id)

export function toggleFavorite(id) {
  if (isFavorite(id)) favorites.delete(id)
  else favorites.add(id)
  try { localStorage.setItem(favoritesKey, JSON.stringify([...favorites])) } catch {}
  return isFavorite(id)
}

function favorite(p, variant = 'tile') {
  const active = isFavorite(p.id)
  let desktop = 'f558a5404db18466'
  let mobile = p.id === 'medium' ? 'd7cbab590e1b5616' : '5713ee22582f97c1'
  if (variant === 'buy') {
    desktop = 'e08c98e6b4e78ff5'
    mobile = '8206c9df745c5fb0'
  } else if (variant === 'related') {
    desktop = '4dad35546d2fc123'
    mobile = p.id === 'gold' ? 'e519776f8648e0fe' : desktop
  } else if (isPerfume(p)) {
    if (p.id !== 'platinum') desktop = '1e96db29c88d7d47'
    mobile = 'c441baabd9077ac4'
  }
  return `<button class="shop-fav shop-fav-${variant}" data-favorite="${p.id}" aria-pressed="${active}"
      aria-label="Избранное, ${p.name}">
    <picture><source media="(max-width: 760px)" srcset="${icon(mobile)}"><img alt="" src="${icon(desktop)}"></picture>
    ${variant === 'buy' ? `<span>${active ? 'В избранном' : 'В избранное'}</span>` : ''}
  </button>`
}

function tile(p) {
  const scent = isPerfume(p)
  return `<article class="shop-card shop-${p.id}">
    <a href="#/product/${p.id}">
      <div class="shop-card-info">
        <h3>${tileName(p)}</h3>
        <div><strong>${price(p.price)}</strong>${p.preorder ? '<span class="shop-badge">Под заказ</span>' : ''}</div>
        <small>${scent ? '50 мл' : p.id === 'ring' ? '1 цвет' : '2 цвета'}${p.preorder ? '<span class="shop-mobile"> · Под заказ</span>' : ''}</small>
      </div>
      <div class="shop-card-image">
        ${p.id === 'platinum' ? `<img class="shop-underlay" src="${findProduct('queen').image}" alt="">` : ''}
        <img src="${p.image}" alt="">
      </div>
    </a>
    ${favorite(p)}
    <button class="shop-quick" data-add="${p.id}">${p.preorder ? 'Оформить предзаказ' : scent ? 'Добавить в корзину' : 'В корзину'}</button>
  </article>`
}

function productGrid(list, showLines, latest) {
  if (!list.length) return '<p class="shop-empty">Здесь пока нет товаров. <a href="#/catalog">Все товары</a></p>'
  if (!showLines) return `<div class="shop-compact">${list.map(tile).join('')}</div>`
  const scents = list.filter(isPerfume)
  const rest = list.filter(p => !isPerfume(p))
  return `<section class="shop-scents${latest ? ' shop-latest' : ''}" aria-label="Парфюм">
    ${scents.map(tile).join('')}
    <a class="shop-campaign" href="#/product/queen" aria-label="Queen of Obsession">
      <img class="shop-mobile" src="${picture('a3054694aa044e02')}" alt="">
      <img src="${picture('1b0f4a1b0c6c2cf8')}" alt="">
    </a>
  </section>
  <section class="shop-compact" aria-labelledby="shop-lines">
    <h2 id="shop-lines">Другие <br>линейки товаров</h2>
    ${rest.map(tile).join('')}
  </section>`
}

const categories = { all: 'Все товары', ...groups, favorites: 'Избранное' }
const sorts = { latest: 'Новинки', low: 'Сначала дешевле', high: 'Сначала дороже', name: 'По названию' }
const sorters = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name, 'ru'),
}

function catalog(root, slug) {
  const group = Object.hasOwn(categories, slug) ? slug : 'all'
  const showLines = group === 'all' || group === 'perfume'
  root.innerHTML = `<section class="shop-catalog">
    <div class="shop-top">
      <h1>${categories[group]}</h1>
      <div class="shop-tools">
        <details>
          <summary>Фильтры <picture><source media="(max-width: 760px)" srcset="${icon('3b16c9ddf1ea0f47')}"><img alt="" src="${icon('78060bd2d00dbcc5')}"></picture></summary>
          <nav>${Object.entries(categories).map(([key, label]) => `<a href="#/catalog${key === 'all' ? '' : '/' + key}" ${key === group ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
        </details>
        <label>Сортировка: <span>Новинки</span>
          <picture><source media="(max-width: 760px)" srcset="${icon('a3d6c35eefa34ae7')}"><img src="${icon('f70162782db89d68')}" alt=""></picture>
          <select aria-label="Сортировка">${Object.entries(sorts).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}</select>
        </label>
      </div>
    </div>
    <div class="shop-grid"></div>
  </section>`
  const tools = root.querySelector('.shop-tools')
  const dropdown = tools.querySelector('details')
  const sort = tools.querySelector('select')
  const refresh = () => {
    const list = products.filter(p => showLines || group === p.category || (group === 'favorites' && isFavorite(p.id)))
    if (sorters[sort.value]) list.sort(sorters[sort.value])
    tools.querySelector('span').textContent = sorts[sort.value]
    root.querySelector('.shop-grid').innerHTML = productGrid(list, showLines, sort.value === 'latest')
  }
  refresh()
  sort.onchange = refresh
  dropdown.onkeydown = e => {
    if (e.key === 'Escape') {
      dropdown.open = false
      dropdown.querySelector('summary').focus()
    }
  }
  dropdown.onfocusout = e => {
    if (e.relatedTarget && !dropdown.contains(e.relatedTarget)) dropdown.open = false
  }
  root.querySelector('.shop-catalog').onclick = e => {
    if (!e.target.closest('summary')) dropdown.open = false
    const fav = e.target.closest('[data-favorite]')
    const add = e.target.closest('[data-add]')
    if (fav) {
      fav.setAttribute('aria-pressed', toggleFavorite(fav.dataset.favorite))
      if (group === 'favorites') refresh()
    }
    if (add) openProductDialog(add.dataset.add)
  }
}

export function recommendations(ids = ['gold', 'ring'], heading = 'Вам также понравится') {
  return `<section class="shop-related">
    ${heading ? `<div class="shop-row"><h2>${heading}</h2><a href="#/catalog" class="shop-link">Все товары</a></div>` : ''}
    <div class="shop-related-grid">
      ${ids.map(findProduct).map(p => `<article class="shop-${p.id}">
        <a href="#/product/${p.id}">
          <div class="shop-preview"><span><img src="${p.image}" alt=""></span></div>
          <h3>${p.name}</h3>
          <strong>${price(p.price)}</strong>
        </a>
        ${favorite(p, 'related')}
      </article>`).join('')}
    </div>
  </section>`
}

function badge(p) {
  return `<span class="shop-badge ${p.preorder ? 'shop-preorder' : ''}">${p.preorder ? 'Под заказ' : 'В наличии'}</span>`
}

const captions = ['Флакон', 'Обратная сторона', 'Образ']
// Original camera frames for the gallery. The small exports stay in the grid and cart.
const originals = {
  queen: ['queen-front', 'queen-back', 'queen-look'],
  gold: ['gold-front'],
  mini: ['mini'],
  leather: ['leather'],
  'leather-red': ['leather-red'],
}

function gallerySource(p, index) {
  const frame = originals[p.id]?.[index]
  return frame ? `assets/gallery/${frame}.jpg` : p.photos[index]
}

function galleryImage(p, index) {
  const alt = p.photos.length > 1 ? `${p.name} · ${captions[index]}` : p.name
  // These original shots and the transparent bag thumbnails have identical framing.
  const mask = originals[p.id] && p.category === 'bags'
    ? `class="shop-masked" style="--cutout:url('${p.image}')"` : ''
  return `<img ${mask} src="${gallerySource(p, index)}" alt="${alt}" fetchpriority="high">`
}

function gallery(p) {
  const many = p.photos.length > 1
  const campaign = p.photos[0] !== p.image
  return `<div class="shop-gallery">
    ${badge(p)}
    <button class="shop-hero ${campaign ? 'shop-studio' : ''}" data-zoom aria-label="Увеличить фотографию">
      <span>${galleryImage(p, 0)}</span>
    </button>
    ${many ? `<div class="shop-thumbs">
      ${p.photos.map((src, i) => `<button data-index="${i}" aria-pressed="${i === 0}">
        <img src="${src}" alt="${captions[i]}">
      </button>`).join('')}
      <button data-dir="-1" aria-label="Предыдущий кадр">←</button>
      <button data-dir="1" aria-label="Следующий кадр">→</button>
    </div>` : ''}
    <div class="shop-caption shop-row">
      <span aria-live="polite">${many ? '1 / 3 · Флакон' : '<span class="shop-mobile">Фото товара</span>'}</span>
      <button class="shop-link shop-mobile" data-zoom>Увеличить</button>
    </div>
  </div>`
}

function options(p) {
  if (isPerfume(p)) return '<div class="shop-row shop-volume"><span>Объём</span>50 мл</div>'
  const colors = p.category === 'bags' ? p.options : p.id === 'lingerie' ? ['Красный'] : []
  return `${colors.length ? `<div class="shop-colors">
    <span>Цвет: <span data-color-name>${colors[0]}</span></span>
    <div class="shop-values">${colors.map((color, i) => `<button data-color="${color}" aria-label="${color}" aria-pressed="${i === 0}">
      <img alt="" src="${icon(color === 'Красный' ? '0b38fd67b47caaee' : 'b1ce517d44f339ae')}">
    </button>`).join('')}</div>
  </div>` : ''}
  ${p.unavailable ? `<div class="shop-sizes">
    <div class="shop-row">Размер <button class="shop-link" data-sizing>${p.id === 'ring' ? 'Как узнать размер' : 'Таблица размеров'}</button></div>
    <div class="shop-values">${p.options.map(value => `<button data-size="${value}" ${value === p.unavailable ? 'disabled' : ''} aria-pressed="${value === p.defaultOption}">${value}</button>`).join('')}</div>
    <small>Зачёркнутые размеры недоступны</small>
  </div>` : ''}`
}

function purchase(p) {
  return `<div class="shop-purchase">
    <div class="shop-price">${badge(p)}${price(p.price)}</div>
    <div class="shop-options">
      ${options(p)}
      ${p.preorder ? '' : `<div class="shop-quantity shop-row">
        <span>Количество</span>
        <div><button data-delta="-1" aria-label="Уменьшить количество" disabled>−</button>
          <output>1</output><button data-delta="1" aria-label="Увеличить количество">+</button>
        </div>
      </div>`}
    </div>
    <div class="shop-actions">
      <button class="shop-button ${p.preorder ? 'shop-red' : ''}" data-buy>${p.preorder ? 'Оформить предзаказ' : 'Добавить в корзину'}</button>
      ${favorite(p, 'buy')}
    </div>
    ${p.preorder ? '<p>Заявка по email · без оплаты</p>' : ''}
  </div>`
}

function delivery(p) {
  return `<div class="shop-delivery">
    <h2>Доставка</h2>
    <p>${p.preorder ? 'Срок отправки уточним при подтверждении предзаказа.' : 'Рассчитайте стоимость и срок для вашего города.'}</p>
    <label>Город доставки
      <select>
        <option value="">Выберите город</option>
        <option>Москва</option><option>Санкт-Петербург</option><option>Другой город</option>
      </select>
    </label>
    <p aria-live="polite" hidden></p>
  </div>`
}

function details(p) {
  const specs = p.specs || { 'Категория': p.type, 'Цвет': p.defaultOption }
  const accordion = (heading, body, open = false) => `<details ${open ? 'open' : ''}>
    <summary>${heading}</summary>${body}
  </details>`
  const contact = '<a href="#/contacts">Написать нам</a>'
  return `<div class="shop-details">
    ${accordion(isPerfume(p) ? 'Описание аромата' : 'Описание', `<p>${p.description}</p>`, true)}
    ${accordion('Характеристики', `<dl>${Object.entries(specs).map(([label, value]) => `<div class="shop-row">
      <dt>${label}</dt><dd ${label === 'Цвет' ? 'data-color-name' : ''}>${value}</dd>
    </div>`).join('')}</dl>`, true)}
    ${isPerfume(p)
      ? accordion('Парфюмерные ноты', `<p>Уточните ноты аромата у консультанта. ${contact}</p>`) +
        accordion('Состав', '<p>Полный перечень ингредиентов указан на упаковке аромата.</p>')
      : accordion('Материал и уход', `<p>${p.id === 'lingerie' ? 'Рекомендации по стирке и сушке смотрите на ярлыке изделия.' : 'Храните изделие в чехле. Для чистки используйте мягкую сухую ткань.'}</p>`)}
    ${accordion('Доставка и оплата', '<p>Выберите способ доставки при оформлении заказа. <a href="#/help">Подробнее о доставке и оплате</a></p>')}
    ${accordion('Условия возврата', '<p><a href="#/returns">Как оформить обмен или возврат</a></p>')}
  </div>`
}

function product(root, p) {
  root.innerHTML = `<article class="shop-product shop-${p.id}">
    <div class="shop-layout">
      <div class="shop-pin" data-header-slot>
        <nav class="shop-crumbs" aria-label="Хлебные крошки">
          <a href="#/catalog">Каталог</a> / <a href="#/catalog/${p.category}">${groups[p.category]}</a> / ${p.name}
        </nav>
        ${gallery(p)}
      </div>
      <div class="shop-info">
        <div class="shop-title"><span>${p.type}</span><h1>${p.name}</h1><p>${p.tagline}</p></div>
        ${purchase(p)}
        ${delivery(p)}
        ${details(p)}
      </div>
    </div>
    ${recommendations(p.related, isPerfume(p) ? 'Вам также понравится' : 'Дополнить образ')}
  </article>`

  const page = root.querySelector('.shop-product')
  const output = page.querySelector('output')
  const hero = page.querySelector('.shop-hero img')
  let current = 0
  let option = p.defaultOption
  let qty = 1
  const select = (name, value) => {
    page.querySelectorAll(`[data-${name}]`).forEach(el => el.setAttribute('aria-pressed', el.dataset[name] === value))
  }
  const changePhoto = index => {
    current = (index + p.photos.length) % p.photos.length
    hero.src = gallerySource(p, current)
    hero.alt = p.name + ' · ' + captions[current]
    page.querySelector('.shop-caption span').textContent = `${current + 1} / ${p.photos.length} · ${captions[current]}`
    select('index', String(current))
  }
  page.querySelector('select').onchange = e => {
    const city = e.target.value
    const result = page.querySelector('.shop-delivery p:last-child')
    result.hidden = !city
    result.innerHTML = city === 'Москва' && !p.preorder
      ? 'Курьером · 4 дня · 450 ₽'
      : 'Уточните условия доставки у консультанта. <a href="#/contacts">Написать нам</a>'
  }
  page.onclick = e => {
    const button = e.target.closest('button')
    if (!button) return
    const data = button.dataset
    if (data.favorite) {
      const active = toggleFavorite(data.favorite)
      button.setAttribute('aria-pressed', active)
      const label = button.querySelector('span')
      if (label) label.textContent = active ? 'В избранном' : 'В избранное'
    }
    if (data.index) changePhoto(Number(data.index))
    if (data.dir) changePhoto(current + Number(data.dir))
    if ('zoom' in data) popup('zoom', p.name, galleryImage(p, current))
    if ('sizing' in data) sizeGuide(p)
    if (data.size) {
      option = data.size
      select('size', option)
    }
    if (data.color) {
      select('color', data.color)
      page.querySelectorAll('[data-color-name]').forEach(label => label.textContent = data.color)
      if (p.category === 'bags') option = data.color
    }
    if (data.delta) {
      qty = Math.max(1, Math.min(99, qty + Number(data.delta)))
      output.value = qty
      page.querySelector('[data-delta="-1"]').disabled = qty <= 1
      page.querySelector('[data-delta="1"]').disabled = qty >= 99
    }
    if ('buy' in data) openProductDialog(p.id, option, qty)
  }
}

function popup(kind, label, content) {
  const dialog = document.createElement('dialog')
  dialog.className = 'shop-dialog shop-' + kind
  dialog.setAttribute('aria-label', label)
  dialog.innerHTML = `<div><button class="shop-close" data-close aria-label="Закрыть">×</button>${content}</div>`
  document.body.append(dialog)
  const close = () => dialog.close()
  dialog.onclick = e => {
    if (e.target === dialog || e.target.closest('[data-close]')) close()
  }
  window.addEventListener('hashchange', close)
  dialog.onclose = () => {
    window.removeEventListener('hashchange', close)
    dialog.remove()
  }
  dialog.showModal()
  return dialog
}

function sizeGuide(p) {
  const ring = p.id === 'ring'
  const label = ring ? 'Как узнать размер' : 'Таблица размеров'
  popup('guide', label, `<h2>${label}</h2>${ring
    ? '<p>Измерьте внутренний диаметр подходящего кольца в миллиметрах. Диаметр 17 мм соответствует размеру 17.</p>'
    : '<table><tr><th>Размер</th><th>Российский размер, ориентир</th></tr><tr><td>XS</td><td>40</td></tr><tr><td>S</td><td>42</td></tr><tr><td>M</td><td>44</td></tr><tr><td>L</td><td>46</td></tr></table>'}
    <a class="shop-link" href="#/contacts">Уточнить размер у консультанта</a>`)
}

function preorder(p) {
  const dialog = popup('notice', 'Предзаказ Gold', `
    <div class="shop-dialog-photo"><img src="${p.photos[0]}" alt="Gold"></div>
    <div class="shop-dialog-body">
      <h2><span class="shop-desktop">Старт продаж Gold</span><span class="shop-mobile">Предзаказ Gold</span></h2>
      <p class="shop-desktop">Оставьте email, и мы сообщим, когда аромат<br>можно будет заказать.</p>
      <p class="shop-mobile">Оставьте email, чтобы оформить заявку на предзаказ без оплаты.</p>
      <form>
        <label>Электронная почта<input type="email" placeholder="Ваш email" autocomplete="email" required></label>
        <div>
          <label><input type="checkbox" required><span>Согласен на <a href="#/legal/consent">обработку email для рассылки</a></span></label>
          <label><input type="checkbox"><span>Хочу получать <a href="#/legal/newsletter">рекламные письма</a></span></label>
          <a href="#/legal/privacy">Политика конфиденциальности</a>
        </div>
        <button class="shop-button"><span class="shop-desktop">Уведомить о старте продаж</span><span class="shop-mobile">Оформить предзаказ</span></button>
      </form>
    </div>`)
  dialog.querySelector('form').onsubmit = e => {
    e.preventDefault()
    dialog.querySelector('.shop-dialog-body').innerHTML = `<h2>Предзаказ Gold</h2>
      <p role="status">Демонстрационный режим. Данные не отправлены.</p>
      <button class="shop-button" data-close>Продолжить покупки</button>`
    dialog.querySelector('.shop-button').focus()
  }
}

export function openProductDialog(id, option, qty = 1) {
  const p = findProduct(id)
  if (!p) return
  if (p.preorder) return preorder(p)
  const value = p.options.includes(option) && option !== p.unavailable ? option : p.defaultOption
  addItem(id, value, qty)
  const variant = isPerfume(p) ? `Туалетная вода, ${value}` : `${p.unavailable ? 'Размер' : 'Цвет'}: ${value}`
  popup('added', 'Добавлено в корзину', `
    <div class="shop-dialog-photo ${p.photos[0] === p.image ? 'shop-cutout' : ''}"><img src="${p.photos[0]}" alt="${p.name}"></div>
    <div class="shop-dialog-body">
      <h2>Добавлено в корзину</h2>
      <div class="shop-added-info">
        <h3>${p.name}</h3>
        <p>${variant}</p>
        <span>${price(p.price * qty)}${qty > 1 ? ' за ' + qty + ' шт.' : isPerfume(p) ? ' за флакон' : ''}</span>
      </div>
      <button class="shop-button" data-close>Продолжить покупки</button>
    </div>`)
}

export function renderShop(root, route, slug) {
  const p = route === 'product' && findProduct(slug)
  if (p) product(root, p)
  else catalog(root, slug)
}
