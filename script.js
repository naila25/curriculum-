
/* =============================================
   SCRIPT.JS — Portafolio Personal
   Interacciones implementadas:
   1. Modo claro / oscuro
   2. Navbar scroll + menú mobile
   3. Formulario de contacto con validación
   4. Modales de proyectos
   5. Animaciones reveal al hacer scroll
   6. Año dinámico en footer
   7. Efectos hover en skill tags
   8. Smooth scroll
   9. Navbar activa según sección visible
   ============================================= */


// ============================================
// 1. MODO CLARO / OSCURO
// ============================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Cargar tema guardado (o dark por defecto)
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


// ============================================
// 2. NAVBAR: scroll + menú mobile
// ============================================
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Efecto al hacer scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Toggle menú mobile + animación hamburguesa → X
menuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  const spans = menuBtn.querySelectorAll('span');

  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Cerrar menú mobile al hacer click en un link
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = menuBtn.querySelectorAll('span');
    spans.forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});


// ============================================
// 3. FORMULARIO DE CONTACTO CON VALIDACIÓN
// ============================================
const contactForm = document.getElementById('contactForm');

// Mostrar error en un campo
function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
  error.classList.add('visible');
}

// Limpiar error de un campo
function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
  error.classList.remove('visible');
}

// Validación en tiempo real mientras el usuario escribe
document.getElementById('name').addEventListener('input', function () {
  if (this.value.trim().length >= 2) clearError('name', 'nameError');
});

document.getElementById('email').addEventListener('input', function () {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value)) clearError('email', 'emailError');
});

document.getElementById('subject').addEventListener('input', function () {
  if (this.value.trim().length >= 3) clearError('subject', 'subjectError');
});

document.getElementById('message').addEventListener('input', function () {
  if (this.value.trim().length >= 10) clearError('message', 'messageError');
});

// Validación al enviar
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let hasErrors = false;

  // Limpiar todos los errores previos
  ['name', 'email', 'subject', 'message'].forEach(id => {
    clearError(id, id + 'Error');
  });

  // Validar cada campo
  if (name.length < 2) {
    showError('name', 'nameError', 'El nombre debe tener al menos 2 caracteres.');
    hasErrors = true;
  }

  if (!emailRegex.test(email)) {
    showError('email', 'emailError', 'Ingresa un correo electrónico válido.');
    hasErrors = true;
  }

  if (subject.length < 3) {
    showError('subject', 'subjectError', 'El asunto debe tener al menos 3 caracteres.');
    hasErrors = true;
  }

  if (message.length < 10) {
    showError('message', 'messageError', 'El mensaje debe tener al menos 10 caracteres.');
    hasErrors = true;
  }

  if (hasErrors) return;

  // Simular envío (aquí conectarías con un backend o EmailJS)
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = 'Enviando...';

  setTimeout(() => {
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.querySelector('span').textContent = 'Enviar Mensaje';
    formSuccess.style.display = 'block';
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }, 1200);
});


// ============================================
// 4. MODALES DE PROYECTOS
// ============================================
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden'; // evitar scroll del fondo
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
    });
    document.body.style.overflow = '';
  }
});


// ============================================
// 5. ANIMACIONES REVEAL AL HACER SCROLL
// ============================================
const revealElements = document.querySelectorAll(
  '.timeline-item, .skill-category, .project-card, .language-card, .contact-item, .section-header'
);

// Agregar clase inicial a todos los elementos a revelar
revealElements.forEach(el => el.classList.add('reveal'));

// Observar cada elemento
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Efecto escalonado: cada elemento aparece un poco después del anterior
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (i % 4) * 80);
        observer.unobserve(entry.target); // dejar de observar una vez visible
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => observer.observe(el));


// ============================================
// 6. AÑO DINÁMICO EN FOOTER
// ============================================
const footerYear = document.getElementById('footerYear');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}


// ============================================
// 7. EFECTOS HOVER EN SKILL TAGS (refuerzo JS)
// ============================================
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-2px) scale(1.05)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});


// ============================================
// 8. SMOOTH SCROLL PARA LINKS INTERNOS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70; // compensar altura del navbar fijo
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ============================================
// 9. NAVBAR ACTIVA SEGÚN SECCIÓN VISIBLE
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  navLinksAll.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--accent)';
    }
  });
});