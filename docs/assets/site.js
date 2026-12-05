'use strict';

const input = document.getElementById('search');
const cards = [...document.querySelectorAll('.card')];
input.addEventListener('input', () => {
  const filter = input.value.toLocaleLowerCase().trim();
  for (const card of cards) card.hidden = !card.textContent.toLocaleLowerCase().includes(filter);
  document.getElementById('empty').hidden = cards.some(card => !card.hidden);
});

async function updateAvailability() {
  const base = window.TOPER_SERVER;
  const links = [...document.querySelectorAll('[data-service]')];
  const label = document.getElementById('connection');
  let online = false;
  if (base) {
    label.textContent = 'Подключаемся к TOPER ID HUB…';
    try {
      const url = new URL(base);
      if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' ||
          url.search || url.hash) throw new Error('Invalid origin');
      const response = await fetch(new URL('/api/health', url), {
        cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(70000),
      });
      online = response.ok && (await response.json()).status === 'ok';
      if (online) for (const link of links) link.href = new URL('/apps/' + link.dataset.service + '/', url);
    } catch { online = false; }
  }
  for (const link of links) link.hidden = !online;
  for (const status of document.querySelectorAll('[data-ready]')) {
    status.textContent = online ? status.dataset.ready :
      status.dataset.status === 'wallet' ? 'По приглашению · сейчас недоступно' : 'Сейчас недоступно';
  }
  label.textContent = 'TOPER ID HUB сейчас недоступен.';
  label.hidden = online;
}

void updateAvailability();
