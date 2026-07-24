/* ==========================================================================
   EDITKARO.IN — main.js
   Handles: mobile sidebar toggle, scroll-reveal animations,
   the timeline scrubber fill, marquee duplication.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- mobile sidebar toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    document.querySelectorAll('.timeline-nav a').forEach(link => {
      link.addEventListener('click', () => {
        sidebar.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  /* ---- scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el, i) => {
      el.style.setProperty('--i', i % 8);
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- timeline scrubber fill (signature element) ---- */
  const fill = document.querySelector('.scrubber-fill');
  if (fill) {
    const updateScrubber = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      fill.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateScrubber, { passive: true });
    updateScrubber();
  }

  /* ---- duplicate marquee content for seamless loop ---- */
  document.querySelectorAll('.marquee').forEach(m => {
    m.innerHTML += m.innerHTML;
  });

});
