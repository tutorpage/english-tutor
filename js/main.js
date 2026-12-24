// Порядковый номер для поочерёдного появления соседних карточек
document.querySelectorAll(".reveal").forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  if (sibs.length > 1) el.style.setProperty("--i", sibs.indexOf(el));
});

// Плавное появление блоков при прокрутке
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        const t = entry.target;
        setTimeout(() => t.style.removeProperty('--i'), 1600); // дальше наведение без задержки
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// Подсветка текущего раздела в меню
const navLinks = [...document.querySelectorAll('.topbar__nav a')];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const navIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      let id = entry.target.id;
      if (notebook && !spreadMq.matches && (id === 'about' || id === 'lessons')) id = notebook.dataset.page === '2' ? 'lessons' : 'about';
      highlightNav(id);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => navIo.observe(s));
}

function highlightNav(id) {
  navLinks.forEach((a) => {
    const active = a.getAttribute('href') === '#' + id;
    a.classList.toggle('is-active', active);
    if (active) {
      const nav = a.parentElement;
      if (nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
      }
    }
  });
}

// Тетрадь: две страницы, «Обо мне» и «Опыт и подход»
const notebook = document.querySelector('.notebook[data-page]');
// На широких экранах тетрадь открыта разворотом — обе страницы видны, листать не нужно
const spreadMq = window.matchMedia('(min-width: 1000px)');
function setNotebookPage(n, quiet) {
  if (!notebook) return;
  notebook.dataset.page = String(n);
  notebook.querySelectorAll('.notebook__page').forEach((p, i) => { p.inert = !spreadMq.matches && (i + 1) !== n; });
  const cur = notebook.querySelector('.notebook__cur');
  if (cur) cur.textContent = n;
  if (!quiet) highlightNav(n === 2 ? 'lessons' : 'about');
}
if (notebook) {
  setNotebookPage(location.hash === '#lessons' ? 2 : 1, true);
  notebook.querySelectorAll('[data-flip]').forEach((b) => b.addEventListener('click', () => setNotebookPage(+b.dataset.flip)));
  document.querySelectorAll('a[href="#lessons"], a[href="#about"]').forEach((a) => a.addEventListener('click', () => {
    setNotebookPage(a.getAttribute('href') === '#lessons' ? 2 : 1);
  }));
}

// Тетрадь листается только кнопками «листай / назад» — сама не перелистывается

// Цифры на главном экране считаются от нуля
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.hero__stats b').forEach((b, i) => {
    const m = b.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    const end = +m[1], tail = m[2];
    b.textContent = '0' + tail;
    const start = performance.now() + 650 + i * 150, dur = 900;
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - start) / dur));
      b.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + tail;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => { b.textContent = end + tail; }, 2600); // страховка: итоговое число в любом случае
  });
}

// На телефоне кнопки «Записаться» ведут сразу к контактам (на ПК — к блоку «Как начать»)
document.querySelectorAll('a[href="#start"]').forEach((a) => a.addEventListener('click', (e) => {
  if (!window.matchMedia('(max-width: 899px)').matches) return;
  const target = document.getElementById('contacts');
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', '#contacts');
}));

// Год в подвале
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Рукописные слова на фоне: случайно разбрасываются по всей площади каждого раздела
(function () {
  const WORDS = [
    'English', 'I love English', "Let's talk!", 'Hello!', 'Hi!', 'Speak up!', 'Smile :)', 'Yes!', 'Wow!',
    "Let's go!", 'Never stop learning', 'Think in English', 'Step by step', 'ABC', 'Awesome!', 'Bravo!',
    'Nice!', 'Yay!', 'Learn', "Let's practise!", 'Practice makes perfect', 'Listen', 'Read & write',
    'Talk!', 'Words', 'Grammar', 'Vocabulary', 'Learning is fun', 'Easy!', 'Cool', 'Fun!', 'A+',
    'You can do it!', 'Well done!', 'Good job!', 'Keep calm & learn English', 'Dream big', 'Focus',
    'Be on time', 'Homework :)', 'See you in class!', 'Ask me anything', 'Any questions?', 'Why? How?',
    'Hmm...', 'Go go go!', 'Write me', 'Thank you!', 'Good luck!', 'OK!'
  ];
  const sections = document.querySelectorAll('main .section:not(.band)');
  if (!sections.length) return;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pool = WORDS.slice().sort(() => Math.random() - 0.5);
  let w = 0;
  const nextWord = () => pool[w++ % pool.length];

  const narrow = window.matchMedia('(max-width: 719px)').matches;
  const cellH = narrow ? 220 : 170;
  const cols = narrow ? 2 : 4;

  sections.forEach((section) => {
    const rows = Math.max(2, Math.round(section.offsetHeight / cellH));
    const dark = !section.classList.contains('section--red');
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() < (narrow ? 0.45 : 0.35)) continue; // пропуски, чтобы не было сетки
        const el = document.createElement('span');
        el.className = 'scribble' + (dark ? ' scribble--dark' : '');
        el.setAttribute('aria-hidden', 'true');
        el.textContent = nextWord();
        const top = ((r + rnd(0.05, 0.85)) / rows) * 100;
        const left = ((c + rnd(-0.1, 0.6)) / cols) * 100;
        el.style.cssText =
          'top:' + Math.min(top, 90).toFixed(1) + '%;left:' + Math.max(0, left).toFixed(1) + '%;' +
          '--rot:' + rnd(-24, 24).toFixed(0) + 'deg;--sz:' + rnd(0.75, 1.35).toFixed(2) + ';' +
          '--op:' + rnd(0.16, 0.34).toFixed(2) + ';' +
          '--fd:' + rnd(6, 13).toFixed(1) + 's;--fdel:-' + rnd(0, 10).toFixed(1) + 's;' +
          '--dx:' + rnd(-16, 16).toFixed(0) + 'px;--dy:' + rnd(-20, -6).toFixed(0) + 'px;--wob:' + rnd(-7, 7).toFixed(1) + 'deg';
        section.prepend(el);
      }
    }
  });
})();

/* Дипломы открываются поверх страницы, а не отдельной ссылкой */
(function () {
  const links = document.querySelectorAll('a.diploma');
  if (!links.length) return;
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.hidden = true;
  box.innerHTML = '<button class="lightbox__close" type="button" aria-label="Закрыть">×</button><img class="lightbox__img" alt="">';
  document.body.appendChild(box);
  const img = box.querySelector('.lightbox__img');
  const closeBtn = box.querySelector('.lightbox__close');
  let last = null;

  function open(link) {
    last = link;
    const small = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = small ? small.alt : '';
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('is-open'));
    document.documentElement.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    box.classList.remove('is-open');
    box.hidden = true;
    img.removeAttribute('src');
    document.documentElement.style.overflow = '';
    if (last) last.focus();
  }
  links.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(a); }));
  box.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
