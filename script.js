// Menú de navegación en mobile
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Formulario de contacto: sin backend, sólo confirma el envío en pantalla
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();

  if (!form.checkValidity()) {
    status.textContent = 'Revisá los campos: falta completar algo.';
    status.style.color = '#E8A33D';
    return;
  }

  status.textContent = `¡Gracias, ${name}! Tu mensaje quedó registrado.`;
  status.style.color = '#3FB6A8';
  form.reset();
});

// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();
