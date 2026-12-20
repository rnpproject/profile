'use strict';
const nav = document.querySelector('nav');
const menu = document.querySelector('#menu');
const media = matchMedia('(max-width: 48rem)');
function toggleNav(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}
function layout() {
  toggleNav(false);
  if (media.matches) menu.after(nav);
  else document.querySelector('header .brand').after(nav);
}
media.addEventListener('change', layout);
layout();
menu.addEventListener('click', () => toggleNav(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleNav(false);
});
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggleNav(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.project')];
const statusText = document.querySelector('#results');
filters.hidden = false;
for (const btn of filters.querySelectorAll('button')) {
  btn.addEventListener('click', () => {
    const category = btn.textContent;
    for (const b of filters.children) b.setAttribute('aria-pressed', String(b === btn));
    for (const card of cards) card.hidden = category !== 'Semua' && category !== card.dataset.group;
    statusText.textContent = cards.filter(c => !c.hidden).length + ' proyek ditampilkan';
    updateNav();
  });
}
for (const btn of document.querySelectorAll('.tools button')) {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  const name = btn.closest('article').querySelector('h3').textContent;
  function expand(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    const label = open ? 'Tutup detail' : 'Detail proyek';
    btn.setAttribute('aria-label', label + ' ' + name);
    btn.querySelector('span').textContent = label;
  }
  expand(false);
  btn.hidden = false;
  btn.addEventListener('click', () => {
    expand(panel.hidden);
    btn.scrollIntoView({block:'nearest',behavior:'instant'});
    updateNav();
  });
}
const links = [...nav.children];
const blocks = links.map(a => document.querySelector(a.hash));
function updateNav() {
  const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  let index = 0;
  blocks.forEach((b,i) => {
    if (b.getBoundingClientRect().top <= Math.max(110,innerHeight * 0.28)) index=i;
  });
  if (end) index=links.length-1;
  links.forEach((link,i) => {
    if (index === i) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);
updateNav();
