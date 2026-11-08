// Переключение языка RU / UA.
// Русский текст берётся прямо из index.html, украинский — из словаря ниже.
// Ключи совпадают с атрибутами data-i18n в разметке.

const I18N_UK = {
  'meta.title': 'Анастасія Мешкурова — репетитор англійської мови',
  'meta.desc': 'Онлайн-уроки англійської мови: індивідуальні та парні заняття, підготовка до іспитів, розмовна практика.',

  'logo': 'Анастасія Мешкурова',
  'nav.aria': 'Розділи сайту',
  'nav.about': 'Про мене',
  'nav.lessons': 'Як проходять уроки',
  'nav.prices': 'Ціни',
  'nav.start': 'Як почати',
  'nav.reviews': 'Відгуки',
  'nav.faq': 'Питання',
  'nav.contacts': 'Контакти',
  'lang.aria': 'Мова сайту',
  'cta.short': 'Записатися',
  'cta.lesson': 'записатися на урок',

  'hero.title': 'Анастасія<br>Мешкурова',
  'hero.subtitle': 'я — сертифікована викладачка<br>англійської мови',

  'offer': 'Хочете заговорити англійською впевнено й без страху? Зверніться до мене — досвідченої репетиторки англійської мови з багаторічним досвідом навчання.',

  'about.title': 'Про мене',
  'about.p1': 'Мене звати Анастасія. Викладаю англійську мову з 20XX року, маю вищу лінгвістичну та педагогічну освіту.',
  'about.p2': 'Навчаю англійської дорослих і дітей з нуля й до просунутого рівня.',
  'about.p3': 'Проходила стажування у <u>Великій Британії</u>. Сертифікат: CELTA / IELTS 8.0 (заглушка).',
  'ph.city': 'фото міста / сертифіката',

  'stat.lessons': 'занять',
  'stat.students': 'учнів',
  'stat.homework': 'домашніх<br>завдань',

  'lessons.title': 'Як проходять наші заняття',
  'lessons.text': 'Заняття проходять онлайн на інтерактивній дошці Miro. Для дзвінків я використовую Zoom, Discord, Skype, Telegram — оберемо те, що зручно вам.',
  'lessons.t1': 'Розмовна практика з першого уроку',
  'lessons.t2': 'Матеріали й домашні завдання — в одному місці',
  'lessons.t3': 'Програма під ваші цілі та рівень',

  'reviews.title': 'Відгуки',
  'rev1.text': 'Анастасіє, добрий день! Хочу висловити вам вдячність: після ваших занять я склала IELTS на потрібний бал і вступила туди, куди дуже хотіла. Уроки були дуже цікавими й живими!',
  'rev1.who': 'Учениця, 17 років',
  'rev2.text': 'Нарешті перестав боятися говорити. Через 3 місяці провів першу зустріч із закордонними колегами без перекладача. Дякую!',
  'rev2.who': 'Учень, 32 роки',
  'rev3.text': 'Син займається пів року — оцінки в школі покращилися, а головне, з’явився інтерес до мови. Дуже задоволені!',
  'rev3.who': 'Мама учня',

  'prices.title': 'Заняття',
  'price.individual': 'Індивідуальне заняття',
  'price.adults': '( для дорослих )',
  'price.kids': '( для дітей )',
  'price.group': 'Групове заняття',
  'price.groupMeta': '( від 2 осіб, ціна за одного )',
  'price.consult': 'Консультація',
  'price.30': '( 30 хвилин )',
  'price.free': 'Безкоштовно',

  'start.title': 'Як почати займатися',
  'step1.h': 'Напишіть мені',
  'step1.p': 'У Telegram або WhatsApp — коротко розкажіть про себе та свою мету.',
  'step2.h': 'Безкоштовна консультація',
  'step2.p': '30 хвилин: визначимо ваш рівень, обговоримо цілі та формат.',
  'step3.h': 'План і розклад',
  'step3.p': 'Складу програму, і ми підберемо зручний час для занять.',
  'step4.h': 'Починаємо!',
  'step4.p': 'Перший урок, доступ до матеріалів і перше домашнє завдання.',
  'start.note': 'Я допоможу вам опанувати граматику, попрактикувати розмовну мову та підготуватися до іспитів. Уроки проходять онлайн, тож ви зможете займатися зручно з дому чи офісу.',

  'faq.title': 'Часті запитання',
  'faq.q1': 'Що потрібно для уроку?',
  'faq.a1': 'Комп’ютер або планшет із камерою та мікрофоном, стабільний інтернет і зошит. Усі матеріали я надішлю сама.',
  'faq.q2': 'Як відбувається оплата?',
  'faq.a2': 'Оплата переказом на картку перед заняттям або пакетом із кількох уроків. (заглушка — уточніть умови)',
  'faq.q3': 'Чи можна перенести або скасувати урок?',
  'faq.a3': 'Так, якщо попередити не пізніше ніж за 24 години. У разі пізнішого скасування урок вважається проведеним. (заглушка)',
  'faq.q4': 'Готуєтеся до іспитів?',
  'faq.a4': 'Допоможу підготуватися до НМТ, IELTS, TOEFL, Cambridge (заглушка — залиште потрібне).',
  'faq.q5': 'З якого віку можна займатися?',
  'faq.a5': 'Займаюся з дітьми від 7 років, підлітками та дорослими. (заглушка)',

  'contacts.title': 'Зв’язатися зі мною',
  'footer': 'Анастасія Мешкурова · репетитор англійської мови',
};

(function () {
  const STORAGE_KEY = 'site-lang';
  const textEls = document.querySelectorAll('[data-i18n]');
  const ariaEls = document.querySelectorAll('[data-i18n-aria]');
  const metaDesc = document.querySelector('meta[name="description"]');
  const buttons = document.querySelectorAll('.lang__btn');

  // Запоминаем исходный (русский) текст
  const ru = {
    'meta.title': document.title,
    'meta.desc': metaDesc ? metaDesc.content : '',
  };
  textEls.forEach((el) => { ru[el.dataset.i18n] = el.innerHTML; });
  ariaEls.forEach((el) => { ru[el.dataset.i18nAria] = el.getAttribute('aria-label'); });

  const dict = { ru, uk: I18N_UK };

  function apply(lang) {
    const d = dict[lang] || ru;
    const t = (key) => (d[key] !== undefined ? d[key] : ru[key]);

    textEls.forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    ariaEls.forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.title = t('meta.title');
    if (metaDesc) metaDesc.content = t('meta.desc');
    document.documentElement.lang = lang;

    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  function saved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  buttons.forEach((b) => b.addEventListener('click', () => {
    const lang = b.dataset.lang;
    apply(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* без сохранения */ }
  }));

  // Начальный язык: ?lang= в ссылке → сохранённый выбор → язык браузера → русский
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const browserUk = (navigator.languages || [navigator.language || ''])
    .some((l) => /^uk\b/i.test(l));
  const initial = (fromUrl && dict[fromUrl] ? fromUrl : null) || saved() || (browserUk ? 'uk' : 'ru');
  if (initial !== 'ru') apply(initial);
})();
