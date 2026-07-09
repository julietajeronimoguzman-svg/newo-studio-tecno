// ========================================================
// NEWO STUDIO TECNO — script.js
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Año automático en el footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Elementos del menú y secciones (declarados ANTES de usarse) ---------- */
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scrollTop');

  const sections = ['inicio', 'servicios', 'ubicacion', 'contacto']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveNav() {
    let current = sections[0]?.id;
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  /* ---------- Header: fondo sólido al hacer scroll ---------- */
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    if (window.scrollY > 500) scrollTopBtn.classList.add('visible');
    else scrollTopBtn.classList.remove('visible');

    updateActiveNav();
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Menú móvil (hamburguesa) ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Cierra el menú al elegir una opción (en móvil)
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });

  /* ---------- Tabs de la sección Servicios ---------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  /* ---------- Formulario de contacto ---------- */
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('formSubmitBtn');
  const statusEl = document.getElementById('formStatus');

  // IMPORTANTE: este formulario usa FormSubmit.co para enviar el correo
  // directo a tu bandeja de entrada SIN necesidad de un servidor propio.
  // La primera vez que alguien lo envíe, FormSubmit te mandará un correo
  // de confirmación a contacto.newotecno@gmail.com: debes darle clic a
  // "confirmar" una sola vez para activar el formulario definitivamente.
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/contacto.newotecno@gmail.com';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form__status';
    submitBtn.disabled = true;
    submitBtn.textContent = 'ENVIANDO...';

    const data = {
      Nombre: form.nombre.value,
      Taller: form.taller.value,
      Correo: form.email.value,
      Mensaje: form.mensaje.value,
      _subject: `Nueva solicitud de ${form.nombre.value} — ${form.taller.value}`
    };

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        statusEl.textContent = '¡Mensaje enviado! Te contactaremos en menos de 24 horas.';
        statusEl.classList.add('ok');
        form.reset();
      } else {
        throw new Error('Respuesta no válida del servidor');
      }
    } catch (err) {
      statusEl.textContent = 'No se pudo enviar. Escríbenos directo a contacto.newotecno@gmail.com';
      statusEl.classList.add('err');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'ENVIAR MENSAJE';
    }
  });

});