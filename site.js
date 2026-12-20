const $=s=>document.querySelector(s);
const modal=$('#modal'),title=$('#modalTitle'),body=$('#modalBody'),kicker=$('#modalKicker'),symbol=$('#modalSymbol'),sign=$('#modalSign');
const letters={
 one:{k:'ПИСЬМО № 01',s:'♡',t:'На случай, если захочется улыбнуться',b:'Надеюсь, сегодня у тебя будет хотя бы одна причина улыбнуться. А если день вдруг окажется не самым лёгким — пусть эта маленькая страничка напомнит, что ты очень дорога мне.'},
 two:{k:'ПИСЬМО № 02',s:'✦',t:'О том, какая ты',b:'Мне нравится твой характер, твоя улыбка и твой смех. В тебе есть что-то такое, из-за чего даже обычные моменты становятся особенными. Просто хотел, чтобы ты это знала.'},
 three:{k:'ПИСЬМО № 03',s:'☾',t:'На тихий вечер',b:'Пусть вечер будет спокойным, мысли — лёгкими, а сны — добрыми. Не забывай отдыхать и беречь себя. Ты заслуживаешь много-много хорошего.'}
};
const memories={
 computer:{k:'НАШ МОМЕНТ № 01',s:'⌁',t:'Урок информатики',b:'Помнишь, мы сидели на уроке информатики, я написал какое-то слово, и мы долго ещё смеялись над ним вместе? Само слово мы забыли, но воспоминание осталось.'},
 phrase:{k:'НАШ МОМЕНТ № 02',s:'“ ”',t:'Ептыкыдык',b:'Ептыкыдык… Помнишь, как ты выдала эту фразу и мы тоже долго смеялись? Иногда самые странные слова становятся самыми тёплыми воспоминаниями.'},
 smile:{k:'МАЛЕНЬКИЙ СЮРПРИЗ',s:'☼',t:'Просто так',b:'Это не ещё одно придуманное воспоминание. Просто маленькое напоминание: мне очень нравится, когда ты улыбаешься. Пусть таких моментов у тебя будет побольше.'}
};
function openModal(data,final=false){kicker.textContent=data.k;symbol.textContent=data.s;title.textContent=data.t;body.textContent=data.b;sign.textContent=data.sign||'Навсегда твой ♡';modal.classList.toggle('final-modal',final);modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(){modal.classList.remove('open','final-modal');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('[data-letter]').forEach(b=>b.addEventListener('click',()=>openModal(letters[b.dataset.letter])));
document.querySelectorAll('[data-memory]').forEach(b=>b.addEventListener('click',()=>openModal(memories[b.dataset.memory])));
$('#finalOpen').addEventListener('click',()=>openModal({k:'ДЛЯ МОЕЙ ЗАЙКИ',s:'♡',t:'Я очень сильно тебя люблю, Зайка.',b:'Ты — самое прекрасное, что есть в моей жизни. Я хочу прожить эту жизнь с тобой.',sign:'Навсегда твой ❤️'},true));
$('#modalClose').addEventListener('click',closeModal);modal.querySelector('[data-close]').addEventListener('click',closeModal);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
$('#menuToggle').addEventListener('click',()=>$('#siteNav').classList.toggle('open'));
document.querySelectorAll('.site-nav a').forEach(a=>a.addEventListener('click',()=>$('#siteNav').classList.remove('open')));
const card=$('#depthCard');if(card&&!matchMedia('(prefers-reduced-motion: reduce)').matches){card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(800px) rotateY('+(x*8)+'deg) rotateX('+(-y*7)+'deg)'});card.addEventListener('pointerleave',()=>card.style.transform='')}
const art=$('.hero-art');if(art&&!matchMedia('(prefers-reduced-motion: reduce)').matches){window.addEventListener('pointermove',e=>{if(innerWidth<700)return;const x=(e.clientX/innerWidth-.5)*8,y=(e.clientY/innerHeight-.5)*-8;art.style.marginLeft='auto';art.style.translate=x+'px '+y+'px'},{passive:true})}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.section-label,.section-heading,.memory-card,.letter-card,.depth-card').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(18px)';el.style.transition='opacity .7s ease, transform .7s ease';observer.observe(el)});
const revealStyle=document.createElement('style');revealStyle.textContent='.visible{opacity:1!important;transform:translateY(0)!important}';document.head.append(revealStyle);
