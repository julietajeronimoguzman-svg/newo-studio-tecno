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

  /* ---------- Video del avatar: solo se carga el iframe al dar clic ---------- */
  const videoPosterBtn = document.getElementById('videoPosterBtn');
  const avatarVideoWrap = document.getElementById('avatarVideoWrap');

  if (videoPosterBtn && avatarVideoWrap) {
    videoPosterBtn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://app.heygen.com/embeds/20791e98df1d48528dfe292d6ec6ba78?autoplay=1';
      iframe.title = 'Presentación Newo Studio Tecno';
      iframe.setAttribute('allow', 'autoplay; encrypted-media; fullscreen;');
      iframe.setAttribute('allowfullscreen', '');
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      avatarVideoWrap.innerHTML = '';
      avatarVideoWrap.appendChild(iframe);
    });
  }

  /* ---------- Botón "Copiar correo" (respaldo si no abre el programa de correo) ---------- */
  document.querySelectorAll('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = '¡COPIADO!';
        btn.classList.add('copied');
      } catch (err) {
        console.error('No se pudo copiar el correo:', err);
        btn.textContent = 'NO SE PUDO COPIAR';
      }
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 2000);
    });
  });

  /* ---------- Formulario de contacto ---------- */
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('formSubmitBtn');
  const statusEl = document.getElementById('formStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form__status';
    submitBtn.disabled = true;
    submitBtn.textContent = 'ENVIANDO...';

    const formData = new FormData();
    formData.append('Nombre', form.nombre.value);
    formData.append('Taller', form.taller.value);
    formData.append('Correo', form.email.value);
    formData.append('Mensaje', form.mensaje.value);
    formData.append('_captcha', 'false');
    formData.append('_subject', `Nueva solicitud de ${form.nombre.value} — ${form.taller.value}`);

    try {
      // ⚠️ IMPORTANTE: reemplaza "TU_FORM_ID_AQUI" con el ID real de tu formulario de Formspree.
      // El ID anterior (xqkyzvan) no existe / no está activo, por eso el envío fallaba con error 404.
      // Sigue los pasos que te indiqué para crear tu formulario y obtener el ID correcto.
      const response = await fetch('https://formspree.io/f/xwvgkpov', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        statusEl.textContent = '¡Mensaje enviado! Te contactaremos en menos de 24 horas.';
        statusEl.classList.add('ok');
        form.reset();
      } else {
        throw new Error('Error en el servidor');
      }
    } catch (err) {
      console.error('Error:', err);
      statusEl.textContent = 'No se pudo enviar el mensaje. Por favor, escríbenos directo a: contacto.newotecno@gmail.com';
      statusEl.classList.add('err');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'ENVIAR MENSAJE';
    }
  });

});