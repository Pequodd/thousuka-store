const legal = [
  {
    "id": "seller",
    "title": "Сведения о продавце",
    "subtitle": "Реквизиты, контакты и режим работы",
    "sections": [
      [
        "Реквизиты",
        "[Полное наименование организации или ФИО предпринимателя] · [ОГРН или ОГРНИП] · [ИНН]"
      ],
      [
        "Как связаться",
        "[Адрес и место нахождения] · [Электронная почта] · [Телефон] · [Часы работы]"
      ]
    ],
    "source": "Правила розничной продажи, пп. 15–27",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_535649/5d9db629bd7904808c6c40162d9a98583fe3e3d2/"
  },
  {
    "id": "offer",
    "title": "Публичная оферта",
    "subtitle": "Условия покупки и заключения договора",
    "sections": [
      [
        "Оформление заказа",
        "В оферте указываются продавец, условия покупки, порядок оформления и подтверждения заказа. Подтверждение должно позволять найти заказ и узнать условия договора."
      ],
      [
        "Условия магазина",
        "[Утверждённая редакция оферты с условиями оплаты, передачи товара, отмены и возврата. Дата вступления в силу.]"
      ]
    ],
    "source": "Правила розничной продажи, пп. 15–27",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_535649/5d9db629bd7904808c6c40162d9a98583fe3e3d2/"
  },
  {
    "id": "delivery",
    "title": "Доставка и оплата",
    "subtitle": "Способы получения заказа, сроки и стоимость",
    "sections": [
      [
        "Получение заказа",
        "[Регионы доставки, доступные способы получения, сроки и стоимость или порядок её расчёта.]"
      ],
      [
        "Оплата",
        "[Способы и момент оплаты, порядок подтверждения платежа и получения чека.]"
      ]
    ],
    "source": "Закон о защите прав потребителей, ст. 26.1",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_305/1525b1a2f037db240c8e6a749619f86e53857f13/"
  },
  {
    "id": "returns",
    "title": "Обмен и возврат",
    "subtitle": "Как вернуть товар и получить деньги",
    "sections": [
      [
        "Отказ от покупки",
        "При дистанционной покупке по общему правилу можно отказаться от товара до передачи и в течение семи дней после неё. Для возврата товара надлежащего качества важно сохранить товарный вид и потребительские свойства."
      ],
      [
        "Как вернуть товар",
        "[Способы и адрес возврата, расходы на пересылку, сроки возврата денег. Отдельно — порядок действий при недостатках товара и условия обмена.]"
      ]
    ],
    "source": "Закон о защите прав потребителей, ст. 26.1",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_305/1525b1a2f037db240c8e6a749619f86e53857f13/"
  },
  {
    "id": "claims",
    "title": "Порядок подачи претензий",
    "subtitle": "Куда направить обращение и что указать",
    "sections": [
      [
        "Как направить претензию",
        "[Форма обращения, почтовый адрес и доступные электронные способы подачи претензии.]"
      ],
      [
        "Что указать",
        "Опишите ситуацию и укажите своё требование. Для возврата денег укажите номер заказа или другой идентификатор покупки. Оставьте контакты для ответа."
      ]
    ],
    "source": "Правила розничной продажи, пп. 15–27",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_535649/5d9db629bd7904808c6c40162d9a98583fe3e3d2/"
  },
  {
    "id": "privacy",
    "title": "Политика обработки персональных данных",
    "subtitle": "Какие сведения обрабатываются и как они защищены",
    "sections": [
      [
        "Обработка данных",
        "[Оператор и контакты, цели, основания, категории данных и субъектов, получатели, сроки хранения и порядок уничтожения.]"
      ],
      [
        "Защита данных и ваши права",
        "[Сведения о мерах защиты, порядок доступа, уточнения и удаления данных. Условия использования файлов cookie и аналитики, если применяются.]"
      ]
    ],
    "source": "Закон о персональных данных, ст. 18.1",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_61801/eeeebe22bf738fd65bb66b95cc278911ae2525ee/"
  },
  {
    "id": "consent",
    "title": "Согласие на обработку персональных данных",
    "subtitle": "Условия согласия и порядок его отзыва",
    "sections": [
      [
        "Когда нужно согласие",
        "Если обработка основана на согласии, оно оформляется отдельно. Просмотр этой страницы сам по себе не означает согласия."
      ],
      [
        "Условия и отзыв",
        "[Оператор, конкретная цель, перечень данных и действий, срок действия согласия и способ его отзыва для соответствующей формы.]"
      ]
    ],
    "source": "Закон о персональных данных, ст. 9",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_61801/6c94959bc017ac80140621762d2ac59f6006b08c/"
  },
  {
    "id": "newsletter",
    "title": "Согласие на рекламную рассылку",
    "subtitle": "Условия подписки и отказ от рекламных сообщений",
    "sections": [
      [
        "Подписка на новости",
        "Рекламные сообщения по электронной почте требуют предварительного согласия. Просмотр этой страницы не оформляет подписку."
      ],
      [
        "Как отписаться",
        "[Отправитель, каналы рассылки и действующий способ отказа от сообщений.] По требованию адресата распространение рекламы прекращается незамедлительно."
      ]
    ],
    "source": "Закон о рекламе, ст. 18",
    "url": "https://www.consultant.ru/document/cons_doc_LAW_58968/f892dec1383709792452f18d36e7043306e2be0a/"
  }
];

const questions = [
  [
    "Где сейчас мой заказ?",
    "Откройте «Мои заказы» в личном кабинете. В деталях заказа есть статус доставки, трек-номер и кнопка «Отследить заказ»."
  ],
  [
    "Как изменить адрес доставки?",
    "Для будущих покупок измените адрес в личном кабинете. Если заказ уже оформлен, напишите нам его номер и новый адрес. Мы проверим, можно ли изменить доставку."
  ],
  [
    "Что делать, если платёж отклонён?",
    "Проверьте баланс и лимит на покупки в интернете. Повторите оплату или выберите другую карту."
  ],
  [
    "Как узнать о старте продаж?",
    "В карточке товара нажмите «Оформить предзаказ» и оставьте электронную почту. Платить за предзаказ не нужно."
  ],
  [
    "Где найти код для получения?",
    "Откройте «Мои заказы». Когда заказ будет готов к выдаче, код появится рядом с его номером."
  ]
];

const shipping = [
  [
    "Курьером",
    "Укажите улицу, дом и квартиру. Добавьте подъезд и этаж, чтобы курьеру было проще вас найти."
  ],
  [
    "В пункт выдачи",
    "Выберите удобный пункт при оформлении. Когда заказ будет готов, покажите код из личного кабинета."
  ],
  [
    "Срок и стоимость",
    "Введите город и адрес доставки. Срок и стоимость появятся до оплаты заказа."
  ],
  [
    "Оплата картой",
    "Проверьте итоговую сумму с учётом доставки и оплатите заказ банковской картой онлайн."
  ]
];

const returns = [
  [
    "Найдите номер заказа",
    "Откройте «Мои заказы» в личном кабинете. Номер указан в карточке заказа."
  ],
  [
    "Уточните, что хотите вернуть",
    "Укажите название товара и расскажите, что не подошло. Если нужен обмен, напишите, на что хотите заменить покупку."
  ],
  [
    "Согласуйте отправку",
    "Перед отправкой уточните в поддержке адрес и способ возврата. Ответ придёт на вашу электронную почту."
  ]
];

const collections = [
  {
    "id": "perfume",
    "title": "Парфюм",
    "subtitle": "Gold и Queen of Obsession в чёрных флаконах с золотым и алым знаком",
    "image": "bf2c64ac2a3d1c14"
  },
  {
    "id": "bags",
    "title": "Сумки",
    "subtitle": "От лаковых мини-сумок до модели Medium с крупной стёжкой и широкой цепью",
    "image": "9ad1d9f563fac2f0"
  },
  {
    "id": "jewelry",
    "title": "Украшения",
    "subtitle": "Кольца с крупными цветными камнями в обрамлении прозрачных вставок",
    "image": "90d20ff72a3710cf"
  },
  {
    "id": "lingerie",
    "title": "Платки и белье",
    "subtitle": "Шелковые платки с принтом и бельевые комплекты, которые можно носить под жакетом",
    "image": "9d6ee2decd1a88e4"
  }
];

const stories = [
  {
    "id": "skin",
    "category": "ПАРФЮМ",
    "title": "Как звучит аромат на коже",
    "summary": "От первого распыления до шлейфа: почему стоит дать аромату время, прежде чем делать выбор.",
    "image": "5a105b2d67a47ff6"
  },
  {
    "id": "red",
    "category": "СТИЛЬ",
    "title": "Красный как акцент",
    "summary": "Лакированная сумка, чёрный жакет и ничего лишнего. Как одной детали задать тон всему образу.",
    "image": "1f94aa9d7697f04b"
  },
  {
    "id": "light",
    "category": "ЗА КАДРОМ",
    "title": "Свет, тень и один дубль",
    "summary": "Как боковой свет меняет характер портрета и почему не каждый кадр хочется делать идеальным.",
    "image": "afd38cdb418a5f2e"
  },
  {
    "id": "stone",
    "category": "ДЕТАЛИ",
    "title": "Камень, который ловит свет",
    "summary": "Почему кольцо с красным камнем днём выглядит сдержанно, а вечером становится центром образа.",
    "image": "8f31c4c9e0745be6"
  },
  {
    "id": "lace",
    "category": "СТИЛЬ",
    "title": "Кружево под жакетом",
    "summary": "Как соединить прозрачную фактуру и строгий крой, чтобы образ оставался собой и днём, и вечером.",
    "image": "c3f6a1d65664f0af"
  },
  {
    "id": "chain",
    "category": "ДЕТАЛИ",
    "title": "Сумка на один вечер",
    "summary": "Что взять с собой, когда в сумке мало места, и как выбрать цепочку, которая не спорит с украшениями.",
    "image": "ff8f5db07602c629"
  }
];

const base = 'assets/pages/';
const photo = (image, alt = '') => `<img loading="lazy" src="${base}${image}.png" alt="${alt}">`;
const icon = (image, mobile = image) => `<picture>
  ${mobile !== image ? `<source media="(max-width: 760px)" srcset="${base}${mobile}.svg">` : ''}
  <img src="${base}${image}.svg" alt="">
</picture>`;

function crumbs(current, parent = '') {
  return `<nav class="ed-crumbs" aria-label="Хлебные крошки">
    <a href="#/">Главная</a> /
    ${parent ? `<a href="#/blog">Блог</a> / ` : ''}
    <span aria-current="page">${current}</span>
  </nav>`;
}

function legalPage(id) {
  const doc = legal.find(item => item.id === id);
  if (id && !doc) return notFound();
  if (doc) return `<article class="ed-legal ed-doc">
    <a href="#/legal">←  Юридическая информация</a>
    <h1>${doc.title}</h1>
    ${doc.sections.map(([title, body]) => `<section><h2>${title}</h2><p>${body}</p></section>`).join('')}
    <a class="ed-source" href="${doc.url}" target="_blank" rel="noopener noreferrer">${doc.source}</a>
  </article>`;

  return `<section class="ed-legal">
    ${crumbs('Юридическая информация')}
    <h1>Юридическая информация</h1>
    ${[legal.slice(0,5), legal.slice(5)].map((group, i) => `
      <section class="ed-doc-group">
        <h2>${i ? 'Данные и подписка' : 'Покупки и возвраты'}</h2>
        <div>${group.map(item => `<a href="#/legal/${item.id}">
          <div><h3>${item.title}</h3><p>${item.subtitle}</p></div>
          ${icon('7e24bf0ab5af61ee')}
        </a>`).join('')}</div>
      </section>`).join('')}
  </section>`;
}

function helpPage(isReturn) {
  return `<div class="ed-help-cover">
    ${crumbs('Покупателям')}
    <h1>Покупателям</h1>
  </div>
  <div class="ed-help">
    <section>
      <nav aria-label="Разделы для покупателей">
        <a href="#/help" ${!isReturn ? 'aria-current="page"' : ''}>Доставка и оплата</a>
        <a href="#/returns" ${isReturn ? 'aria-current="page"' : ''}>Обмен и возврат</a>
      </nav>
      ${(isReturn ? returns : shipping).map(([title, body], i) => `
        <section>
          <h2>${isReturn ? `<span>0${i+1}</span>` : ''}${title}</h2>
          <p>${body}</p>
        </section>`).join('')}
      ${isReturn ? '<a href="#/contacts/return" class="ed-button">Написать о возврате</a>' : ''}
    </section>
    <section class="ed-questions">
      <h2>Частые вопросы</h2>
      ${questions.map(([question, answer], i) => `<details ${i ? '' : 'open'}>
        <summary>${question}</summary><p>${answer}</p>
      </details>`).join('')}
    </section>
  </div>`;
}

function contacts(isReturn) {
  return `<div class="ed-contacts">
    <div class="ed-portrait">
      ${crumbs('Контакты')}
      <div>
        <h1>Контакты</h1>
        <a class="ed-tel" href="tel:+78007752919">8 800 775 29 19</a>
        <p>Ежедневно с 9:00 до 21:00 по Москве</p>
        <nav><a href="#/help">Доставка и оплата</a><a href="#/returns">Обмен и возврат</a></nav>
      </div>
    </div>
    <form class="ed-letter" autocomplete="off">
      <div><h2>Написать нам</h2><p>Ответим по электронной почте.</p></div>
      <div class="ed-fields">
        <label>Имя<input name="name" required placeholder="Как к вам обращаться?" maxlength="80"></label>
        <label>Электронная почта<input name="email" type="email" required placeholder="name@example.com" maxlength="160"></label>
        <label>Номер заказа (необязательно)<input name="order" placeholder="Например, 10482" maxlength="32"></label>
        <label>Сообщение<textarea name="message" required placeholder="Чем мы можем помочь?" maxlength="1500">${isReturn ? 'Хочу оформить возврат. ' : ''}</textarea></label>
      </div>
      <label class="ed-consent"><input type="checkbox" required>Даю согласие на обработку персональных данных</label>
      <button type="submit" class="ed-button">Отправить сообщение</button>
      <div class="ed-reply" role="status"></div>
    </form>
  </div>`;
}

function prepareLetter(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const title = fields.get('order') ? 'Заказ № ' + fields.get('order') : 'Вопрос о покупке';
  const body = [fields.get('message'), '', fields.get('name'), fields.get('email')].join('\n');
  const status = form.querySelector('.ed-reply');
  const draft = document.createElement('a');
  draft.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  draft.textContent = 'Открыть черновик письма';
  status.replaceChildren('Демо-режим. Сообщение не отправлено. В почтовой программе укажите адрес получателя. ', draft);
}

function notFound() {
  return `<section class="ed-error">
    <div aria-label="404" class="ed-404">4${icon('773954b9b8bbc077', '9e3943504240fdc7')}4</div>
    <h1>Страница не найдена</h1>
    <p>Проверьте адрес страницы или продолжите покупки в каталоге.</p>
    <nav>
      <a class="ed-button" href="#/catalog">Перейти в каталог</a>
      <a href="#/">На главную</a>
    </nav>
  </section>`;
}


const article = {
  "title": "Аромат, который остаётся",
  "lead": "Аромат способен стать продолжением нашей личности, подчеркнуть характер и передать настроение без единого слова.",
  "contents": [
    "01  Первое впечатление",
    "02  Личный ритуал",
    "03  День и вечер",
    "04  Как тестировать",
    "05  Куда наносить",
    "06  Частые вопросы"
  ],
  "usage": [
    [
      "Каждый день",
      "Лёгкое, близко к коже",
      "Одно нажатие на запястье"
    ],
    [
      "Работа и встречи",
      "Сдержанное",
      "Одно нажатие под одежду"
    ],
    [
      "Вечер",
      "Плотное, с заметным шлейфом",
      "Запястье и шея"
    ]
  ],
  "notes": [
    [
      "Верхние ноты",
      "Первые минуты. Яркое впечатление, которое быстро уходит."
    ],
    [
      "Ноты сердца",
      "Основа звучания, которая раскрывается следом."
    ],
    [
      "Базовые ноты",
      "Тёплый шлейф, который остаётся дольше всего."
    ],
    [
      "Шлейф аромата",
      "Невидимый след, который остаётся в пространстве и в памяти."
    ]
  ]
};

function aboutPage() {
  return `<article class="ed-about">
    <div class="ed-about-hero">
      <h1>О бренде ТЫЛЮБОВЬ</h1>
      <p>Ароматы, бельё и аксессуары для тех,<br>кто выбирает по зову сердца</p>
    </div>
    <section class="ed-history">
      <div>
        <h2>О нас</h2>
        <p>Мы — ТЫЛЮБОВЬ. Создаём ароматы, сумки, бельё и украшения для тех, кто выбирает по зову сердца.</p>
        <p>Присмотрись к нашим флаконам. У Gold на чёрном фоне сияет золотой знак, у Queen of Obsession он алый. Один и тот же силуэт, два разных настроения.</p>
        <a class="ed-button" href="#/catalog">Смотреть коллекцию</a>
      </div>
      ${photo('eaf66abce2ed9876','Девушка наносит парфюм на запястье')}
    </section>
    <section class="ed-history ed-reverse">
      ${photo('afd38cdb418a5f2e','Чёрно-белый портрет модели')}
      <div>
        <h2>Как всё началось</h2>
        <p>ТЫЛЮБОВЬ родилась на Балканах. У нашей парфюмерии французские корни. За брендом стоят женщины, которым хотелось создавать вещи, близкие им самим.</p>
        <p>Нам хотелось, чтобы каждая женщина могла сама решать, что подчеркнуть в своём образе. Отсюда любовь к контрастам в наших коллекциях — тонкому кружеву под строгим жакетом, крупной цепи на маленькой сумке, алому знаку на чёрном флаконе.</p>
      </div>
    </section>
    <section>
      <h2>Коллекции ТЫЛЮБОВЬ</h2>
      <p>Иногда весь образ начинается с одной детали</p>
      <div class="ed-collections">
        ${collections.map(item => `<a href="#/catalog/${item.id}">
          ${photo(item.image)}
          <h3>${item.title}</h3>
          <p>${item.subtitle}</p>
        </a>`).join('')}
      </div>
    </section>
    <a class="ed-banner ed-banner-blog" href="#/blog">
      <div class="ed-backdrop">
        ${photo('e44dba445444f888')}
        ${icon('4aca21c2ce0bfe3f')}
        ${photo('f8c0103ef3376738')}
      </div>
      <div>
        <h2>Блог ТЫЛЮБОВЬ</h2>
        <p>Как раскрывается аромат на коже, с чем носить кружево и что остаётся за кадром наших съёмок. В блоге делимся идеями для образов и историями о коллекциях.</p>
        <span class="ed-outline">Перейти в блог ${icon('a8c3a8221a87d040')}</span>
      </div>
    </a>
  </article>`;
}

const featured = {
  id: '', category: 'ПАРФЮМ', title: 'Аромат, который остаётся', image: 'da2d110e6ad97373',
  summary: 'Почему один аромат хочется носить каждый день, а другой — оставить для особенного вечера? О том, как найти свой, не торопясь с первым впечатлением.'
};

function blogPage(list) {
  return `<section class="ed-blog">
    <div class="ed-blog-intro">
      ${crumbs('Блог')}
      <h1>Блог</h1>
      <p>Истории о вещах, которые мы создаём, и о том, как они живут в кадре</p>
    </div>
    <a href="#/article" class="ed-banner">
      <div class="ed-backdrop">${photo(featured.image)}</div>
      <div>
        <span class="ed-caption">ГЛАВНАЯ ИСТОРИЯ · ПАРФЮМ</span>
        <h2>Аромат, который остается</h2>
        <p>${featured.summary}</p>
        <span class="ed-outline">Читать статью ${icon(list ? 'a38f6f67f1a42658' : 'a8c3a8221a87d040','48feaca8ba81691c')}</span>
      </div>
    </a>
    <div class="ed-blog-tools">
      <div class="ed-categories" aria-label="Рубрики">
        ${['Все статьи','Парфюм','Стиль','Детали','За кадром'].map((name,i) =>
          `<button type="button" aria-pressed="${i===0}">${name}</button>`).join('')}
      </div>
      <div class="ed-toolbar">
        <button type="button" aria-expanded="false">Поиск</button>
        <label><span>Сортировка:</span>
          <select aria-label="Сортировка">
            <option value="latest">Новые статьи</option>
            <option value="earliest">Сначала ранние</option>
            <option value="name">По названию</option>
          </select>
        </label>
        <nav aria-label="Вид статей">
          <a href="#/blog" aria-label="Плитка" ${list ? '' : 'aria-current="page"'}>
            ${list ? icon('0d70a87a46708d38','c1a26bc28a17c3bf') : icon('014327db4c248400','315248bb7d486417')}
          </a>
          <a href="#/blog/list" aria-label="Список" ${list ? 'aria-current="page"' : ''}>
            ${list ? icon('be6bff394fea1277','207201839ee26592') : icon('0f900a6acd58440e','4f7d2c94548ec92b')}
          </a>
        </nav>
      </div>
      <input type="search" hidden placeholder="Поиск по блогу" aria-label="Поиск по блогу">
    </div>
    <div class="ed-stories ${list ? 'ed-list' : 'ed-grid'}" aria-live="polite"></div>
    <button class="ed-button ed-more">Показать еще</button>
  </section>`;
}

function storyCard(story, list) {
  return `<a href="#/article/${story.id}" class="ed-story">
    ${photo(story.image)}
    <div>
      <div>
        <span class="ed-caption">${story.category}</span>
        <h3>${story.title}</h3>
        <p>${story.summary}</p>
      </div>
      <span class="ed-read">Читать статью ${icon(list ? '9b9cdfda92bbb064' : '2bba3ae8e97e7801', '88f0c0514aa3785d')}</span>
    </div>
  </a>`;
}

function initBlog(root, list) {
  const panel = root.querySelector('.ed-blog-tools');
  const results = root.querySelector('.ed-stories');
  const more = root.querySelector('.ed-more');
  const search = panel.querySelector('input');
  const toggle = panel.querySelector('.ed-toolbar button');
  const sort = panel.querySelector('select');
  const tabs = [...panel.querySelectorAll('.ed-categories button')];
  let category = '', expanded = false;
  const normalize = value => value.replaceAll(' ',' ').toLowerCase().replaceAll('ё','е');

  function update() {
    const query = normalize(search.value.trim());
    const matches = [...stories,featured].filter(item =>
      (!category || category === item.category) &&
      normalize([item.title,item.summary,item.category].join(' ')).includes(query)
    );
    if (sort.value === 'earliest') matches.reverse();
    if (sort.value === 'name') matches.sort((a,b) => a.title.localeCompare(b.title,'ru'));
    more.hidden = expanded || matches.length <= 6;
    const visible = matches.slice(0,expanded ? matches.length : 6);
    results.classList.toggle('ed-filtered', visible.length < 6);
    results.innerHTML = visible.map(item => storyCard(item, list)).join('') || '<p>По вашему запросу статей не найдено.</p>';
  }
  // Keep the search, category and reading position while changing the layout.
  panel.querySelectorAll('nav a').forEach((link,i) => {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      if (list === Boolean(i)) return;
      list = Boolean(i);
      history.replaceState(history.state,'',link.hash);
      const links = link.parentElement.children;
      link.parentElement.querySelector('[aria-current]').removeAttribute('aria-current');
      link.setAttribute('aria-current','page');
      links[0].innerHTML = list ? icon('0d70a87a46708d38','c1a26bc28a17c3bf') : icon('014327db4c248400','315248bb7d486417');
      links[1].innerHTML = list ? icon('be6bff394fea1277','207201839ee26592') : icon('0f900a6acd58440e','4f7d2c94548ec92b');
      results.classList.toggle('ed-list', list);
      results.classList.toggle('ed-grid', !list);
      update();
    };
  });
  tabs.forEach((tab,i) => {
    tab.onclick = () => {
      tabs.forEach(t => t.setAttribute('aria-pressed',String(t === tab)));
      category = i ? tab.textContent.toUpperCase() : '';
      update();
    };
  });
  toggle.onclick = () => {
    search.hidden = !search.hidden;
    toggle.setAttribute('aria-expanded',String(!search.hidden));
    if (search.hidden) { search.value = ''; update(); }
    else search.focus();
  };
  search.oninput = sort.onchange = update;
  more.onclick = () => { expanded = true; update(); results.lastElementChild.focus(); };
  update();
}


function articlePage() {
  const { title, lead, contents, notes, usage } = article;
  return `<article class="ed-article">
    <div class="ed-progress" aria-hidden="true"></div>
    <div class="ed-article-hero">
      <h1>${title}</h1>
      <p>${lead}</p>
    </div>
    <div class="ed-article-body">
      <aside class="ed-index">
        <div class="ed-reading">
          <a href="#/blog">${icon('f97625ebe7a28ad6')} Все статьи</a>
          <span>2 минуты чтения</span>
        </div>
        <nav aria-label="Содержание статьи">
          ${contents.map((label,i) => `<button aria-controls="chapter-${i}" ${i ? '' : 'aria-current="location"'}>${label}</button>`).join('')}
        </nav>
      </aside>
      <div class="ed-chapters">
        <section class="ed-first" data-part id="chapter-0">
          <h2>Почему один аромат хочется носить каждый день, а другой оставить для особенного вечера?</h2>
          <div>
            <p>Одни композиции дарят ощущение лёгкости и свободы, другие раскрывают чувственность, глубину и внутреннюю уверенность. Мы выбираем парфюм и за его звучание, и за эмоции, которые он вызывает.</p>
            <p>Со временем любимый аромат становится частью повседневных ритуалов, сохраняя в себе воспоминания о людях, местах и мгновениях.</p>
          </div>
          ${photo('16d4134485621e87','Два портрета с флаконом THOUSUKA')}
        </section>
        <section class="ed-ritual" data-part id="chapter-1">
          <div>
            <h2>Личный ритуал</h2>
            <p>Каждая парфюмерная композиция раскрывается по-своему, постепенно меняясь при соприкосновении с кожей. Свежие цитрусовые ноты сменяются мягкими цветочными аккордами, а тёплые древесные и амбровые оттенки оставляют тонкий, запоминающийся шлейф.</p>
          </div>
          ${photo('4fa73e80888ac61c','Флакон и белые цветы')}
          <p class="ed-thought">
            <img src="assets/home/38f071ece7861ef6.svg" width="45" height="47" alt="">
            Аромат не обязательно должен привлекать внимание окружающих. Иногда его ценность в том, что он остаётся маленьким личным удовольствием, доступным только вам.
          </p>
        </section>
        <section class="ed-daylight" data-part id="chapter-2">
          <h2>День и вечер</h2>
          <figure>
            <picture>
              <source media="(max-width:760px)" srcset="${base}8a933678b7381293.png">
              ${photo('d0061f980820cbb1','Девушка с флаконом в солнечном свете')}
            </picture>
            <figcaption><p>Для повседневного образа часто выбирают прозрачные цветочные, цитрусовые или мягкие мускусные композиции. Они деликатно дополняют образ, не перегружая его.</p></figcaption>
          </figure>
          <figure>
            ${photo('bf2c64ac2a3d1c14','Чёрный флакон с золотым знаком на бархате')}
            <figcaption><p>Вечером на первый план могут выходить более глубокие аккорды амбры, сандала, ванили и пряностей. Но насыщенный аромат может стать и частью утреннего ритуала, а лёгкая, почти невесомая композиция органично дополнит вечерний образ.</p></figcaption>
          </figure>
        </section>
        <section class="ed-testing" data-part id="chapter-3">
          <div>
            <h2>Как тестировать аромат</h2>
            <p>Позвольте парфюму раскрыться на коже. Запомните первое впечатление и прислушайтесь к его звучанию спустя несколько часов. Какие ноты ещё слышны, а какие появились только сейчас?</p>
          </div>
          <dl class="ed-notes">
            ${notes.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')}
          </dl>
        </section>
        <section class="ed-application" data-part id="chapter-4">
          <div>
            <h2>Куда наносить парфюм</h2>
            <table aria-label="Примеры нанесения парфюма">
              <thead><tr><th scope="col">Ситуация</th><th scope="col">Звучание</th><th scope="col">Как наносить</th></tr></thead>
              <tbody>${usage.map(([where,sound,how]) => `<tr><th scope="row">${where}</th>
                <td data-label="Звучание">${sound}</td><td data-label="Как наносить">${how}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          ${photo('5a105b2d67a47ff6','Распыление парфюма на запястье')}
        </section>
        <section class="ed-faq" data-part id="chapter-5">
          <h2>Частые вопросы</h2>
          <div>
            <h3>Почему на другом человеке аромат звучит иначе?</h3>
            <p>Температура кожи, окружающая среда и даже время года влияют на восприятие парфюма. Одна и та же композиция может звучать совершенно по-разному на разных людях.</p>
          </div>
          <div>
            <h3>Почему через несколько часов я чувствую другие ноты?</h3>
            <p>Первое впечатление создают верхние ноты. За ними следует сердце композиции, определяющее её характер. Базовые ноты проявляются позже и дольше остаются на коже.</p>
          </div>
          <div>
            <h3>Как понять, что аромат мне подходит?</h3>
            <p>Обратите внимание, хочется ли вам вернуться к нему на следующий день. Иногда именно самые неожиданные композиции становятся любимыми.</p>
          </div>
        </section>
      </div>
    </div>
  </article>`;
}

const shortStories = {
  red: ['medium', 'Начните с чёрного жакета и прямых брюк. Если в руке лаковая сумка, оставьте обувь матовой. Тогда блик на сумке заметен и при дневном свете, и в полумраке.'],
  light: ['lingerie', 'Свет из окна касается только одной стороны лица. Вторая остаётся в тени. В таком портрете заметен поворот головы, движение плеча, короткая пауза перед улыбкой. Именно этот момент мы выбрали для съёмки.'],
  stone: ['ring', 'Посмотрите на камень у окна. На свету хорошо видны грани и тонкие переливы красного. Вечером, под лампой, цвет становится глубже, а на прозрачных вставках появляется яркая полоска света.'],
  lace: ['lingerie', 'Примерьте кружевной топ с жакетом на одну пуговицу. В застёгнутом виде над лацканами виден только край кружева. Вечером расстегните жакет, чтобы показать рисунок целиком.'],
  chain: ['medium', 'Телефон, карта, ключ и помада. Разложите их в сумке и проверьте, легко ли закрывается клапан. Если цепочка крупная, попробуйте оставить шею открытой и добавить только небольшие серьги.']
};

function shortArticle(id) {
  const story = stories.find(s => s.id === id);
  if (!story) return notFound();
  if (id === 'skin') return articlePage();
  const [product,copy] = shortStories[id];
  return `<article class="ed-short">
    ${crumbs(story.title,true)}
    <div class="ed-history">
      <div>
        <span class="ed-caption">${story.category}</span>
        <h1>${story.title}</h1>
        <p>${story.summary}</p>
        <p>${copy}</p>
        <a class="ed-button" href="#/product/${product}">Смотреть в каталоге</a>
      </div>
      ${photo(story.image)}
    </div>
  </article>`;
}

function initArticle(root) {
  const parts = [...root.querySelectorAll('[data-part]')];
  if (!parts.length) return;
  const nav = root.querySelector('.ed-article nav');
  const links = [...nav.querySelectorAll('button')];
  const progress = root.querySelector('.ed-progress');
  const article = root.querySelector('.ed-article');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;

  function syncReading() {
    const bounds = article.getBoundingClientRect();
    const amount = -bounds.top / Math.max(1, bounds.height - innerHeight);
    progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
    const marker = Math.max(100, Math.min(180, innerHeight * 0.2));
    const current = Math.max(0, parts.findLastIndex(part => part.getBoundingClientRect().top <= marker));
    if (active === current) return;
    links[active].removeAttribute('aria-current');
    active = current;
    const link = links[current];
    link.setAttribute('aria-current', 'location');
    // Keep the current chapter visible in the horizontal mobile navigation.
    if (nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    }
  }

  links.forEach((link,i) => {
    link.onclick = () => parts[i].scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
  });
  const observer = new ResizeObserver(syncReading);
  observer.observe(article);
  window.addEventListener('scroll', syncReading, { passive: true });
  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', syncReading);
  };
}

export function renderPage(root, route, slug) {
  const views = {
    about: aboutPage,
    blog: () => blogPage(slug === 'list'),
    article: () => slug ? shortArticle(slug) : articlePage(),
    help: () => helpPage(false),
    returns: () => helpPage(true),
    contacts: () => contacts(slug === 'return'),
    legal: () => legalPage(slug),
    '404': notFound
  };
  const render = Object.hasOwn(views, route) ? views[route] : notFound;
  root.innerHTML = `<div class="ed-page">${render()}</div>`;
  if (route === 'contacts') root.querySelector('.ed-letter').onsubmit = prepareLetter;
  if (route === 'blog') initBlog(root, slug === 'list');
  if (route === 'article') return initArticle(root);
}
