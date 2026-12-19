// Плавное появление блоков при прокрутке
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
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
      if (notebook && (id === 'about' || id === 'lessons')) id = notebook.dataset.page === '2' ? 'lessons' : 'about';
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
function setNotebookPage(n, quiet) {
  if (!notebook) return;
  notebook.dataset.page = String(n);
  notebook.querySelectorAll('.notebook__page').forEach((p, i) => { p.inert = (i + 1) !== n; });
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

// Автоматическое перелистывание тетради: каждые 8 секунд, пока она на экране
if (notebook && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let visible = false, paused = false, stopped = false, timer = null;
  const tick = () => {
    if (!visible || paused || stopped) return;
    setNotebookPage(notebook.dataset.page === '1' ? 2 : 1, true);
  };
  const restart = () => { clearInterval(timer); timer = setInterval(tick, 8000); };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) restart();
    }, { threshold: 0.5 }).observe(notebook);
  }
  notebook.addEventListener('mouseenter', () => { paused = true; });
  notebook.addEventListener('mouseleave', () => { paused = false; restart(); });
  notebook.addEventListener('focusin', () => { paused = true; });
  notebook.addEventListener('focusout', () => { paused = false; });
  // Посетитель листает сам — автолистание больше не мешает
  notebook.querySelectorAll('[data-flip]').forEach((b) => b.addEventListener('click', () => { stopped = true; clearInterval(timer); }));
}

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
