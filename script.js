const envelope = document.querySelector('#envelope');
const hint = document.querySelector('.envelope-hint');

envelope.addEventListener('click', () => {
  const open = envelope.classList.toggle('is-open');
  envelope.setAttribute('aria-expanded', String(open));
  envelope.setAttribute('aria-label', open ? 'Fechar mensagem de Natal' : 'Abrir mensagem de Natal');
  hint.textContent = open ? 'Toque para fechar' : 'Toque para abrir';
});
