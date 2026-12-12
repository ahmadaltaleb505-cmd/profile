/* مؤشر ماوس مخصص يتفاعل مع العناصر */
window.addEventListener('DOMContentLoaded', () => {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced || !window.gsap) return;

  const make = (cls) => {
    const el = document.createElement('div');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
  };
  const dot = make('cursor-dot');
  const ring = make('cursor-ring');
  const label = make('cursor-label');
  document.documentElement.classList.add('has-cursor');

  const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
  const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
  const ringX = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3' });
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3' });
  const labX = gsap.quickTo(label, 'x', { duration: 0.4, ease: 'power3' });
  const labY = gsap.quickTo(label, 'y', { duration: 0.4, ease: 'power3' });

  let shown = false;
  window.addEventListener('pointermove', (e) => {
    if (!shown) {
      shown = true;
      gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
      gsap.set(label, { x: e.clientX, y: e.clientY });
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    }
    dotX(e.clientX); dotY(e.clientY);
    ringX(e.clientX); ringY(e.clientY);
    labX(e.clientX); labY(e.clientY);
  });
  document.addEventListener('pointerleave', () => gsap.to([dot, ring, label], { opacity: 0, duration: 0.15 }));
  document.addEventListener('pointerenter', () => { if (shown) gsap.to([dot, ring], { opacity: 1, duration: 0.15 }); });

  const enter = (text) => {
    label.textContent = text;
    gsap.to(ring, { scale: 2.3, backgroundColor: getComputedStyle(ring).borderTopColor, duration: 0.3, ease: 'expo.out', overwrite: 'auto' });
    gsap.to(dot, { opacity: 0, duration: 0.15 });
    gsap.to(label, { opacity: 1, duration: 0.2 });
  };
  const leave = () => {
    gsap.to(ring, { scale: 1, backgroundColor: 'rgba(0,0,0,0)', duration: 0.25, ease: 'expo.out', overwrite: 'auto' });
    gsap.to(dot, { opacity: 1, duration: 0.15 });
    gsap.to(label, { opacity: 0, duration: 0.12 });
  };

  let current = null;
  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target === current) return;
    current = target;
    target ? enter(target.dataset.cursor) : leave();
  });
  window.addEventListener('pointerdown', () => gsap.to(ring, { scale: current ? 2 : 0.8, duration: 0.12 }));
  window.addEventListener('pointerup', () => gsap.to(ring, { scale: current ? 2.3 : 1, duration: 0.2 }));
});
