/* Kōkako Dreaming: page motion (GSAP + ScrollTrigger + Lenis smooth scroll).
   Everything here is optional polish. The pages are complete without it:
   - if the visitor prefers reduced motion, nothing runs and every element shows in its final state;
   - if the libraries fail to load (offline, blocked), nothing runs either;
   - nothing is ever hidden from keyboard or screen-reader users. */
(() => {
const mq = matchMedia('(prefers-reduced-motion: reduce)');
if (mq.matches || !window.gsap || !window.ScrollTrigger) return;

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const header = $('header');
const headerH = () => (header ? header.offsetHeight : 0);

gsap.registerPlugin(ScrollTrigger);
root.classList.add('motion');

/* ---------- One smooth-scroll engine: Lenis ---------- */
let lenis = null;
const raf = t => lenis && lenis.raf(t * 1000);
if (window.Lenis) {
 lenis = new Lenis({ lerp: 0.1, autoRaf: false, anchors: { offset: -(headerH() + 16) } });
 lenis.on('scroll', ScrollTrigger.update);
 gsap.ticker.add(raf);
 gsap.ticker.lagSmoothing(0);
 const nav = $('#nav'); if (nav) nav.setAttribute('data-lenis-prevent', '');
}

/* ---------- Word splitting (accessible) ----------
   The full sentence stays in a visually hidden span for screen readers; the animated
   words are aria-hidden. Only plain text, <em> and <strong> are split: anything with
   links or other markup is left alone. */
const split = el => {
 if (el.dataset.split === 'done') return $$('.wi', el);
 for (const n of el.childNodes) if (n.nodeType === 1 && !/^(EM|STRONG|BR)$/.test(n.tagName)) return [];
 const label = el.textContent.replace(/\s+/g, ' ').trim();
 if (!label) return [];
 const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
 const words = [];
 const add = (text, tag) => text.split(/(\s+)/).forEach(part => {
  if (!part) return;
  if (/^\s+$/.test(part)) { vis.append(' '); return; }
  const outer = document.createElement('span'); outer.className = 'split-w';
  const inner = document.createElement('span'); inner.className = 'wi'; inner.textContent = part;
  if (tag) { const w = document.createElement(tag); w.append(inner); outer.append(w); } else outer.append(inner);
  vis.append(outer); words.push(inner);
 });
 [...el.childNodes].forEach(n => {
  if (n.nodeType === 3) add(n.textContent);
  else if (n.tagName === 'BR') vis.append(document.createElement('br'));
  else if (n.nodeType === 1) add(n.textContent, n.tagName.toLowerCase());
 });
 const sr = document.createElement('span'); sr.className = 'vh'; sr.textContent = label;
 el.replaceChildren(sr, vis);
 el.dataset.split = 'done';
 return words;
};

const mm = gsap.matchMedia();
const ctx = gsap.context(() => {

 /* ---------- Home hero: the forest before dawn ---------- */
 const hero = $('.hero');
 if (hero) {
  const pic = $('.photo', hero), img = $('img', pic), h1 = $('h1', hero), copy = $('.copy', hero);
  const words = split(h1);
  gsap.timeline({ defaults: { ease: 'power3.out' } })
   .from(pic, { autoAlpha: 0, scale: 1.14, duration: 2.6, ease: 'power2.out' }, 0)
   .from(words, { yPercent: 105, duration: 1.1, stagger: 0.07, ease: 'power4.out' }, 0.25)
   .from($$('[data-intro]', hero), { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.35);

  // Drift the photo and lift the copy away as the hero scrolls out.
  gsap.to(pic, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to(copy, { y: -60, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'center center', end: 'bottom top', scrub: true } });

  // Pointer parallax: fine pointers only, always returns to rest.
  mm.add('(pointer: fine)', () => {
   gsap.set(img, { scale: 1.05 });
   const qx = gsap.quickTo(img, 'x', { duration: 1.1, ease: 'power3' });
   const qy = gsap.quickTo(img, 'y', { duration: 1.1, ease: 'power3' });
   const move = e => { qx((e.clientX / innerWidth - 0.5) * -18); qy((e.clientY / innerHeight - 0.5) * -12); };
   const rest = () => { qx(0); qy(0); };
   const vis = () => { if (document.hidden) rest(); };
   hero.addEventListener('pointermove', move);
   hero.addEventListener('pointerleave', rest);
   addEventListener('blur', rest);
   document.addEventListener('visibilitychange', vis);
   return () => {
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', rest);
    removeEventListener('blur', rest);
    document.removeEventListener('visibilitychange', vis);
    gsap.set(img, { clearProps: 'transform' });
   };
  });
 }

 /* ---------- Headings: word-by-word reveal ---------- */
 $$('[data-split], main h2, .pagehead h1').forEach(el => {
  if (el.closest('.hero')) return;
  const words = split(el);
  if (!words.length) return;
  gsap.from(words, {
   yPercent: 105, duration: 1, stagger: 0.05, ease: 'power4.out',
   scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  });
 });

 /* ---------- Manifesto: words light up as you read ---------- */
 $$('[data-scrub]').forEach(el => {
  const words = split(el);
  if (!words.length) return;
  gsap.fromTo(words, { opacity: 0.16 }, {
   opacity: 1, stagger: 0.1, ease: 'none',
   scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true }
  });
 });

 /* ---------- Photos drift inside their frames ---------- */
 $$('[data-drift]').forEach(img => {
  gsap.fromTo(img, { yPercent: -8 }, {
   yPercent: 0, ease: 'none',
   scrollTrigger: { trigger: img.closest('figure') || img, start: 'top bottom', end: 'bottom top', scrub: true }
  });
 });

 /* ---------- Cards, rows and list items rise in ----------
   Uses opacity only (never visibility), so keyboard users can still tab to them;
   focusing one shows it straight away. */
 const SEL = '.wrow, .way, .upnext .ev, #evAll .ev, .card, .gal figure, .res, .fact, .linkcards a, .phbox';
 const items = $$(SEL).filter(el => !el.parentElement.closest(SEL) && !el.closest('.hero'));
 if (items.length) {
  gsap.set(items, { opacity: 0, y: 32 });
  ScrollTrigger.batch(items, {
   start: 'top 92%', once: true,
   onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true })
  });
  document.addEventListener('focusin', e => {
   const it = e.target.closest && e.target.closest(SEL);
   if (it && items.includes(it)) gsap.to(it, { opacity: 1, y: 0, duration: 0.3, overwrite: true });
  });
 }

 /* ---------- Photo strip: pinned sideways walk on wide screens ----------
   On phones and tablets it stays a normal swipeable row. */
 const strip = $('.strip'), track = strip && $('.track', strip);
 if (track) mm.add('(min-width: 900px)', () => {
  const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
  if (dist() < 40) return;
  const tw = gsap.to(track, {
   x: () => -dist(), ease: 'none',
   scrollTrigger: { trigger: strip, start: () => 'top ' + headerH(), end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 }
  });
  // Keyboard: tabbing to a photo link scrolls the page to the point where it is in view.
  const onFocus = e => {
   const fig = e.target.closest('figure'); if (!fig) return;
   const st = tw.scrollTrigger, p = gsap.utils.clamp(0, 1, (fig.offsetLeft - 40) / dist());
   strip.scrollLeft = 0;
   const y = st.start + p * (st.end - st.start);
   lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
  };
  track.addEventListener('focusin', onFocus);
  return () => track.removeEventListener('focusin', onFocus);
 });
});

/* ---------- Keep measurements right after fonts and images load ---------- */
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());

/* ---------- Clean up ---------- */
let done = false;
const teardown = () => {
 if (done) return; done = true;
 mm.revert(); ctx.revert();
 ScrollTrigger.getAll().forEach(t => t.kill());
 if (lenis) { gsap.ticker.remove(raf); lenis.destroy(); lenis = null; }
 root.classList.remove('motion');
};
mq.addEventListener('change', e => { if (e.matches) teardown(); });
addEventListener('pagehide', e => { if (!e.persisted) teardown(); });
})();
