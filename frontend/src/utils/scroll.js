// Ponte entre o Lenis (rolagem suave) e o resto do app.
let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

const HEADER_OFFSET = 72;

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -HEADER_OFFSET, duration: 1.4 });
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }
  history.replaceState(null, '', `#${id}`);
}

// Trava/destrava a rolagem (menu mobile, galeria ampliada).
export function lockScroll(locked) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
}
