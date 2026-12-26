const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
const copy = document.querySelector('.copy');
const status = document.querySelector('.copy-status');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('hello@lesnaya.example');
    status.textContent = 'Адрес скопирован';
  } catch (error) {
    status.textContent = 'Выделите адрес, чтобы скопировать его вручную.';
  }
});
