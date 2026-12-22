const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = document.querySelector('nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const want = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('[data-region]').forEach(card => {
    card.hidden = want !== 'all' && card.dataset.region !== want;
  });
}));

const form = document.querySelector('form');
if (form) {
  const route = new URLSearchParams(location.search).get('route');
  if ([...form.route.options].some(o => o.value === route)) form.route.value = route;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.done').textContent = 'This is a demo site, so your enquiry was not sent.';
  });
}
