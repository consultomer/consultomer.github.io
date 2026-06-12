const els = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
els.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 50, 350)}ms`;
  observer.observe(el);
});
