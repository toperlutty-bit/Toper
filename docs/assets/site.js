'use strict';

const input = document.getElementById('search');
const cards = [...document.querySelectorAll('.card')];

input.addEventListener('input', () => {
  const filter = input.value.toLocaleLowerCase().trim();
  let anyVisible = false;
  cards.forEach((card) => {
    card.hidden = !card.textContent.toLocaleLowerCase().includes(filter);
    if (!card.hidden) anyVisible = true;
  });
  document.getElementById('empty').hidden = anyVisible;
});

try {
  const origin = new URL(window.TOPER_SERVER || '');
  if (origin.protocol === 'https:' && origin.pathname === '/' && !origin.username &&
      !origin.password && !origin.search && !origin.hash) {
    for (const [id, path] of [['open-toper1', '/apps/toper1/'], ['open-id', '/apps/id/']]) {
      const link = document.getElementById(id);
      link.href = new URL(path, origin).href;
      link.hidden = false;
    }
  }
} catch {
  // With no public server configured, the page still serves the download catalog.
}
