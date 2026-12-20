const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const rand = (min, max) => min + Math.random() * (max - min);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Иконки для печати на письмах ---------- */
const icons = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.2 4.8 6.5 4.8c2 0 3.6 1.1 4.5 2.7.9-1.6 2.5-2.7 4.5-2.7 3.3 0 5.5 3.2 4 6.9C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  monitor: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2.5" fill="currentColor"/><path d="M12 16v3.5M8 20h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  bubble: '<svg viewBox="0 0 24 24"><path d="M5 4h14a2.5 2.5 0 0 1 2.5 2.5v8A2.5 2.5 0 0 1 19 17h-6.5L8 21v-4H5a2.5 2.5 0 0 1-2.5-2.5v-8A2.5 2.5 0 0 1 5 4z" fill="currentColor"/></svg>'
};

/* ---------- Тексты писем и воспоминаний ---------- */
const letters = {
  one: { k: 'ПИСЬМО № 01', icon: 'heart', t: 'На случай, если захочется улыбнуться', b: 'Надеюсь, сегодня у тебя будет хотя бы одна причина улыбнуться. А если день вдруг окажется не самым лёгким — пусть эта маленькая страничка напомнит, что ты очень дорога мне.' },
  two: { k: 'ПИСЬМО № 02', icon: 'star', t: 'О том, какая ты', b: 'Мне нравится твой характер, твоя улыбка и твой смех. В тебе есть что-то такое, из-за чего даже обычные моменты становятся особенными. Просто хотел, чтобы ты это знала.' },
  three: { k: 'ПИСЬМО № 03', icon: 'moon', t: 'На тихий вечер', b: 'Пусть вечер будет спокойным, мысли — лёгкими, а сны — добрыми. Не забывай отдыхать и беречь себя. Ты заслуживаешь много-много хорошего.' }
};

const memories = {
  computer: { k: 'НАШ МОМЕНТ № 01', icon: 'monitor', t: 'Урок информатики', b: 'Помнишь, мы сидели на уроке информатики, я написал какое-то слово, и мы долго ещё смеялись над ним вместе? Само слово мы забыли, но воспоминание осталось.' },
  phrase: { k: 'НАШ МОМЕНТ № 02', icon: 'bubble', t: 'Ептыкыдык', b: 'Ептыкыдык… Помнишь, как ты выдала эту фразу и мы тоже долго смеялись? Иногда самые странные слова становятся самыми тёплыми воспоминаниями.' },
  smile: { k: 'МАЛЕНЬКИЙ СЮРПРИЗ', icon: 'sun', t: 'Просто так', b: 'Это не ещё одно придуманное воспоминание. Просто маленькое напоминание: мне очень нравится, когда ты улыбаешься. Пусть таких моментов у тебя будет побольше.' }
};

const finalLetter = {
  k: 'ДЛЯ МОЕЙ ЗАЙКИ',
  icon: 'heart',
  t: 'Я очень сильно тебя люблю, Зайка.',
  b: 'Ты — самое прекрасное, что есть в моей жизни. Я хочу прожить эту жизнь с тобой.',
  sign: 'Навсегда твой ♥'
};

/* ---------- Окно с письмом ---------- */
const modal = $('#modal');
const paper = $('#paper');
const closeButton = $('#modalClose');
const burst = $('#burst');
let lastFocus = null;

const heartShape = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 21s-7.5-4.6-9.5-9.3C1 8 3.2 4.8 6.5 4.8c2 0 3.6 1.1 4.5 2.7.9-1.6 2.5-2.7 4.5-2.7 3.3 0 5.5 3.2 4 6.9C19.5 16.4 12 21 12 21z'/%3E%3C/svg%3E\")";
const sparkShape = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z'/%3E%3C/svg%3E\")";
const burstColors = ['#ff6f9c', '#ff9ec0', '#ffd36e', '#d9ccf5', '#ffffff', '#f7a8bf'];

function launchBurst(count) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('i');
    piece.style.setProperty('--x', rand(4, 96) + '%');
    piece.style.setProperty('--s', rand(14, 34) + 'px');
    piece.style.setProperty('--dx', rand(-90, 90) + 'px');
    piece.style.setProperty('--rot', rand(-60, 60) + 'deg');
    piece.style.setProperty('--dur', rand(2.6, 4.4) + 's');
    piece.style.setProperty('--dl', rand(0.2, 1.4) + 's');
    piece.style.setProperty('--shape', Math.random() < 0.72 ? heartShape : sparkShape);
    piece.style.color = burstColors[Math.floor(Math.random() * burstColors.length)];
    burst.append(piece);
  }
  setTimeout(() => { burst.textContent = ''; }, 6200);
}

function openModal(data, isFinal = false) {
  lastFocus = document.activeElement;

  $('#modalKicker').textContent = data.k;
  $('#modalSeal').innerHTML = icons[data.icon];
  $('#modalTitle').textContent = data.t;

  const body = $('#modalBody');
  body.textContent = '';
  const words = data.b.split(/\s+/);
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'w';
    span.textContent = word + ' ';
    span.style.animationDelay = (0.55 + Math.min(index * 0.055, 3.2)) + 's';
    body.append(span);
  });

  const sign = $('#modalSign');
  sign.textContent = data.sign || 'Навсегда твой ♥';
  sign.style.animationDelay = (0.8 + Math.min(words.length * 0.055, 3.2)) + 's';

  modal.classList.toggle('final-modal', isFinal);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  paper.scrollTop = 0;
  closeButton.focus({ preventScroll: true });

  if (isFinal) launchBurst(34);
}

function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  burst.textContent = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
}

$$('[data-letter]').forEach((button) => {
  button.addEventListener('click', () => openModal(letters[button.dataset.letter]));
});
$$('[data-memory]').forEach((button) => {
  button.addEventListener('click', () => openModal(memories[button.dataset.memory]));
});
$('#finalOpen').addEventListener('click', () => openModal(finalLetter, true));

closeButton.addEventListener('click', closeModal);
$('[data-close]', modal).addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
  if (!modal.classList.contains('open')) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'Tab') {
    event.preventDefault();
    closeButton.focus();
  }
});

/* ---------- Шапка и меню ---------- */
const header = $('#header');
const nav = $('#siteNav');
const menuToggle = $('#menuToggle');

const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('.site-nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

/* ---------- Звёзды ---------- */
const svgNS = 'http://www.w3.org/2000/svg';
const sceneStars = $('#sceneStars');
if (sceneStars) {
  for (let i = 0; i < 46; i += 1) {
    const x = rand(6, 394);
    const y = rand(8, 300);
    const big = Math.random() < 0.14;
    let star;
    if (big) {
      star = document.createElementNS(svgNS, 'path');
      const s = rand(3.6, 6);
      star.setAttribute('d', `M0,${-s} L${s * 0.24},${-s * 0.24} L${s},0 L${s * 0.24},${s * 0.24} L0,${s} L${-s * 0.24},${s * 0.24} L${-s},0 L${-s * 0.24},${-s * 0.24}Z`);
      star.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      star.setAttribute('fill', '#fff3c9');
    } else {
      star = document.createElementNS(svgNS, 'circle');
      star.setAttribute('cx', x.toFixed(1));
      star.setAttribute('cy', y.toFixed(1));
      star.setAttribute('r', rand(0.6, 1.6).toFixed(2));
      star.setAttribute('fill', '#fff');
    }
    star.setAttribute('class', 'star');
    star.style.setProperty('--t', rand(2, 5).toFixed(1) + 's');
    star.style.setProperty('--dl', rand(0, 4).toFixed(1) + 's');
    sceneStars.append(star);
  }
}

const finalStars = $('#finalStars');
if (finalStars) {
  for (let i = 0; i < 70; i += 1) {
    const star = document.createElement('span');
    const size = rand(1.5, 3.6);
    star.style.left = rand(1, 99) + '%';
    star.style.top = rand(1, 75) + '%';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.setProperty('--t', rand(2, 5).toFixed(1) + 's');
    star.style.setProperty('--dl', rand(0, 4).toFixed(1) + 's');
    finalStars.append(star);
  }
}

/* ---------- Плывущие сердечки на фоне ---------- */
const floaters = $('#floaters');
if (floaters && !reduceMotion) {
  const tints = ['#f7a8bf', '#e0527f', '#c9b8ef', '#ffd36e', '#f4a9bf'];
  const count = innerWidth < 700 ? 9 : 15;
  for (let i = 0; i < count; i += 1) {
    const item = document.createElement('span');
    item.className = 'fl ' + (Math.random() < 0.72 ? 'fl-heart' : 'fl-spark');
    item.style.left = rand(2, 98) + '%';
    item.style.color = tints[Math.floor(Math.random() * tints.length)];
    item.style.setProperty('--s', rand(10, 22).toFixed(0) + 'px');
    item.style.setProperty('--sway', rand(-60, 60).toFixed(0) + 'px');
    item.style.setProperty('--dur', rand(16, 30).toFixed(1) + 's');
    item.style.setProperty('--dl', (-rand(0, 28)).toFixed(1) + 's');
    floaters.append(item);
  }
}

/* ---------- Желание ---------- */
const wishButton = $('#wishBtn');
const shooting = $('#shooting');
const wishToast = $('#wishToast');
let wishTimer = null;

if (wishButton && shooting && wishToast) {
  wishButton.addEventListener('click', () => {
    shooting.classList.remove('go');
    void shooting.offsetWidth;
    shooting.style.top = rand(6, 26).toFixed(0) + '%';
    shooting.classList.add('go');

    wishToast.textContent = 'загадано ♥';
    wishToast.classList.remove('show');
    clearTimeout(wishTimer);
    wishTimer = setTimeout(() => {
      wishToast.classList.add('show');
      wishTimer = setTimeout(() => wishToast.classList.remove('show'), 2600);
    }, 700);
  });
}

/* ---------- Лёгкий параллакс для сцены ---------- */
const arch = $('#arch');
const canTilt = arch && !reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canTilt) {
  const moon = $('.moon-group', arch);
  window.addEventListener('pointermove', (event) => {
    const x = event.clientX / innerWidth - 0.5;
    const y = event.clientY / innerHeight - 0.5;
    arch.style.transform = `perspective(1100px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
    if (moon) moon.style.translate = `${(x * -10).toFixed(1)}px ${(y * -8).toFixed(1)}px`;
  }, { passive: true });
  arch.style.transition = 'transform .35s ease-out';
}

/* ---------- Появление при прокрутке ---------- */
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('in'));
}
