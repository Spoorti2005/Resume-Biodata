// Basic interactivity: nav toggle, year injection, simple fade-in on scroll
document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEls = [document.getElementById('year'), document.getElementById('year-2')];
  yearEls.forEach(el => { if(el) el.textContent = new Date().getFullYear(); });

  // Nav toggle (both pages)
  function wireToggle(toggleId, navId) {
    const btn = document.getElementById(toggleId);
    const nav = document.getElementById(navId);
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open');
    });
  }
  wireToggle('nav-toggle', 'main-nav');
  wireToggle('nav-toggle-2', 'main-nav-2');

  // Smooth reveal for all .fade-in elements
  const faders = document.querySelectorAll('.fade-in');
  const appearOptions = { threshold: 0.12 };
  const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, appearOptions);
  faders.forEach(f => appearOnScroll.observe(f));

  // Highlight active nav link based on URL
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(a => {
    try {
      // Compare relative file names or full href
      const href = a.getAttribute('href');
      const current = location.pathname.split('/').pop();
      if (href === current || a.href === location.href) a.classList.add('active');
    } catch(e){}
  });
});
