import { products, toggleFavorite, isFavorite, openProductDialog } from './shop.js'

const asset = name => 'assets/home/' + name
const product = id => products.find(p => p.id === id)
const categories = [
  ['perfume', 'Парфюм', 'Mystery of Temptation, Queen of Obsession', asset('76d36190f80e6b67.png')],
  ['bags', 'Сумки', 'Клатчи, мини-сумки и сумки на цепи', product('leather').image],
  ['lingerie', 'Бельё', 'Комплекты, боди и кружево', product('lingerie').image],
  ['jewelry', 'Украшения', 'Кольца с камнями и металлом', product('ring').image],
]

function artwork(desktop, mobile, alt = '') {
  return `<picture><source media="(max-width:760px)" srcset="${asset(mobile + '.svg')}">
    <img loading="lazy" src="${asset(desktop + '.svg')}" alt="${alt}"></picture>`
}

const introduction = 'Для тех, кто чувствует по‑своему, выбирает по зову сердца и не боится быть заметной'
const slides = [
  ['Новинки бренда <span>ТЫЛЮБОВЬ</span>', introduction, '#/catalog',
    '<img class="hero-portrait" src="assets/home/8f5b8d7bdb35b3b7.png" fetchpriority="high" alt="Девушка с флаконом THOUSUKA">'],
  ['Лимитированная коллекция сумок', 'Аксессуар с характером — дерзкий, самобытный, настоящий, как ты сама', '#/catalog/bags',
    '<img class="hero-bag-left" src="assets/home/085575346a572238.png" alt=""><img class="hero-bag-right" src="assets/pages/9ad1d9f563fac2f0.png" alt="Чёрная сумка с золотой пряжкой">'],
  ['Новинки бренда <span>ТЫЛЮБОВЬ</span>', introduction, '#/catalog/perfume',
    '<img class="hero-alternate" src="assets/home/ee7a7d01bb1cd202.png" alt="Парфюмерная коллекция THOUSUKA">'],
]

function perfume(id) {
  const p = product(id)
  return `<article class="hp-product">
    <a href="#/product/${id}">
      <div class="hp-bottle">
        ${id === 'platinum' ? `<img src="${product('queen').image}" alt="" loading="lazy">` : ''}
        <img src="${p.image}" alt="" loading="lazy">
      </div>
      <h3>Туалетная вода THOUSUKA${p.preorder ? ' ' : '<br>'}${p.name}</h3>
      <div class="hp-price">${p.price.toLocaleString('ru-RU')} ₽${p.preorder ? '<span>Под заказ</span>' : ''}</div>
      <div class="hp-volume">50 мл<span class="${p.preorder ? 'hp-mobile-text' : 'hp-wide-text'}"> · Под заказ</span></div>
    </a>
    <button class="hp-like" data-like="${id}" aria-label="Избранное, ${p.name}" aria-pressed="${isFavorite(id)}">
      <img src="assets/shop/c441baabd9077ac4.svg" alt="">
    </button>
    <button class="hp-buy" data-buy="${id}">${p.preorder ? 'Оформить предзаказ' : 'Добавить в корзину'}</button>
  </article>`
}

function category([slug, title, description, image]) {
  return `<a href="#/catalog/${slug}">
    <img class="hp-category-photo" loading="lazy" src="${image}" alt="">
    <div><h3>${title}</h3><p>${description}</p>${artwork('a76aeca43ac60027', 'b024bb25fec40767')}</div>
  </a>`
}

function photo(name, alt = '') {
  return `<img src="${asset(name + '.png')}" alt="${alt}" loading="lazy" decoding="async">`
}

function video(name, label = '') {
  const base = 'assets/video/' + name
  return `<video src="${base}.mp4" poster="${base}-poster.webp"
    ${label ? `aria-label="${label}"` : 'aria-hidden="true"'}
    muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback></video>`
}

function watchVideos(root) {
  const videos = root.querySelectorAll('video')
  const visible = new Set()
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

  function sync() {
    for (const video of videos) {
      if (document.hidden || reducedMotion.matches || !visible.has(video)) {
        video.pause()
      } else if (video.paused) {
        // The poster stays visible if the browser blocks automatic playback.
        video.play().catch(() => {})
      }
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.1) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    sync()
  }, { threshold: 0.1 })
  videos.forEach(video => observer.observe(video))
  document.addEventListener('visibilitychange', sync)
  reducedMotion.addEventListener('change', sync)

  return () => {
    observer.disconnect()
    document.removeEventListener('visibilitychange', sync)
    reducedMotion.removeEventListener('change', sync)
    videos.forEach(video => video.pause())
  }
}

export function renderHome(root, header) {
  root.className = 'home'
  root.innerHTML = `
    <div class="hp-opening">
      <section class="hero" aria-roledescription="Карусель" aria-label="Коллекции">
        <div class="hero-photos"></div>
        <div class="hero-detail" aria-live="polite">
          <h1></h1>
          <p></p>
          <a class="hero-link" href="#/catalog">За покупками</a>
        </div>
        <div class="hero-tabs">
          ${slides.map((_, i) => `<button data-index="${i}" aria-label="Слайд ${i + 1}"></button>`).join('')}
        </div>
      </section>
    </div>
    <div class="hp-content">
      <section class="hp-journal">
        <div class="hp-journal-art">${video('journal')}</div>
        <div class="hp-journal-copy">
          <h2>Истории о вещах, которые мы создаём, и о том, как они живут в кадре</h2>
          <p>Читайте в нашем блоге</p>
          <a href="#/blog">Все статьи</a>
        </div>
      </section>
      <section class="hp-inset hp-collection">
        <div><h2>Парфюмы ТЫЛЮБОВЬ</h2><p>Выбирай то, что откликается именно тебе</p></div>
        <div class="hp-bottles">${['queen','gold','platinum'].map(perfume).join('')}</div>
        <a href="#/catalog" class="hp-all">Смотреть все товары <img src="assets/home/7e24bf0ab5af61ee.svg" alt=""></a>
      </section>
      <div class="hp-manifest">
        ${artwork('38f071ece7861ef6','77d057740a355dc9')}
        <p>ТЫЛЮБОВЬ — мир, в котором встречаются чувственность, смелость и любовь к самовыражению.</p>
      </div>
      <section class="hp-inset">
        <h2>Категории</h2>
        <p>Выбирай по настроению — от аромата до украшений</p>
        <div class="hp-categories">${categories.map(category).join('')}</div>
      </section>
      <a class="hp-campaign" href="#/catalog/perfume" aria-label="К коллекции парфюмов">
        ${video('campaign')}
      </a>
      <section class="hp-inset hp-idea">
        <div class="hp-idea-text">
          <h2>Философия бренда это воплощение элегантности и силы</h2>
          <p>Это воплощение элегантности и силы. Бренд, созданный для женщин, уверенно заявляющих о своей уникальности и не боящихся быть в центре внимания. Наш бренд объединяет в себе коллекцию из ароматов, аксессуаров и одежды и постоянно расширяет свои горизонты.</p>
        </div>
        <figure class="hp-portrait">${photo('a2ff10871b9c8a32','Образ из коллекции белья')}</figure>
        <p class="hp-quote">Каждая деталь Thousuka — отражение внутренней гармонии, смелости и стремления к самовыражению.</p>
        <figure class="hp-detail">${video('editorial-bag','Красная мини-сумка THOUSUKA')}</figure>
      </section>
      <div class="hp-inset hp-gallery">
        <figure>${photo('8791aca451c0de55','Чёрное кружево и сумка THOUSUKA')}</figure>
        <figure>${photo('8791aca451c0de55')}</figure>
        <figure>${photo('55a5b94d7dfc0c95')}${photo('7a43304ea2cd3d21','Бельё из красного кружева')}</figure>
        <figure>${photo('9b635fa7764e97b2','Образ с чёрной сумкой')}</figure>
      </div>
    </div>`

  const hero = root.querySelector('.hero')
  const journal = root.querySelector('.hp-journal')
  function syncHeader() {
    header.classList.toggle('is-glass', window.scrollY > 0 && journal.getBoundingClientRect().top > 0)
  }
  window.addEventListener('scroll', syncHeader, { passive: true })
  window.addEventListener('resize', syncHeader)
  syncHeader()
  hero.addEventListener('focusin', event => {
    if (event.target.getBoundingClientRect().bottom > journal.getBoundingClientRect().top) {
      window.scrollTo(0, 0)
    }
  })

  const tabs = hero.querySelectorAll('.hero-tabs button')
  let current = 0
  function select(index) {
    current = (index + slides.length) % slides.length
    const [title, description, url, images] = slides[current]
    hero.dataset.slide = current
    hero.querySelector('.hero-photos').innerHTML = images
    hero.querySelector('h1').innerHTML = title
    hero.querySelector('p').textContent = description
    hero.querySelector('.hero-link').href = url
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === current))
  }
  select(0)
  tabs.forEach((tab, i) => { tab.onclick = () => select(i) })
  hero.onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    select(current + (e.key === 'ArrowLeft' ? -1 : 1))
    tabs[current].focus()
  }
  let start
  hero.ontouchstart = e => { start = e.touches[0] }
  hero.ontouchend = e => {
    if (!start) return
    const delta = start.clientX - e.changedTouches[0].clientX
    if (Math.abs(delta) > Math.max(50, Math.abs(start.clientY - e.changedTouches[0].clientY))) {
      select(current + Math.sign(delta))
    }
    start = null
  }
  root.querySelectorAll('[data-like]').forEach(button => {
    button.onclick = () => button.setAttribute('aria-pressed', toggleFavorite(button.dataset.like))
  })
  root.querySelectorAll('[data-buy]').forEach(button => {
    button.onclick = () => openProductDialog(button.dataset.buy)
  })
  const stopVideos = watchVideos(root)
  return () => {
    stopVideos()
    window.removeEventListener('scroll', syncHeader)
    window.removeEventListener('resize', syncHeader)
    header.classList.remove('is-glass')
  }
}
