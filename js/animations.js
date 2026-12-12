/* حركات GSAP: دخول القسم الرئيسي وظهور البطاقات عند التمرير */
window.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove('anim'); return; }
  if (!root.classList.contains('anim')) return; // تفضيل تقليل الحركة

  gsap.registerPlugin(ScrollTrigger);

  // دخول متتابع للقسم الرئيسي
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.fromTo('[data-hero]', { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 1, stagger: { each: 0.11 } })
    .fromTo('[data-hero-frame]', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut' }, 0.15)
    .fromTo('[data-hero-frame] img', { scale: 1.25 }, { scale: 1, duration: 1.6 }, 0.15);

  // ظهور بطاقات المشاريع عند التمرير
  ScrollTrigger.batch('[data-card]', {
    start: 'top 88%',
    once: true,
    onEnter: (cards) => {
      gsap.fromTo(cards, { opacity: 0, y: 64 }, { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'expo.out', overwrite: true });
      cards.forEach((c) => gsap.fromTo(c.querySelectorAll('.card__media img, .compare img'), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'expo.out' }));
    },
  });
});
