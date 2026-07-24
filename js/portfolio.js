/* ==========================================================================
   EDITKARO.IN — portfolio.js
   Client-side category filtering for the portfolio grid.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.reel-card');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const category = chip.dataset.filter;

      cards.forEach(card => {
        const match = category === 'all' || card.dataset.category === category;
        card.hidden = !match;
      });
    });
  });
});
