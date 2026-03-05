
// ============================================
//  MODO CLARO / OSCURO
// ============================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Carga el tema guardado en el navegador (por defecto: dark)
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

// Alterna entre tema claro y oscuro y guarda la preferencia
themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


// ============================================
//  NAVBAR: scroll + menú mobile
// ============================================
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Reduce el navbar cuando el usuario baja la página
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Abre/cierra menú móvil y anima el ícono hamburguesa a "X"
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

// Cierra el menú móvil al seleccionar una opción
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
// . MODALES DE PROYECTOS
// ============================================
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  // Bloquea scroll de fondo para enfocar la lectura del modal
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Permite cerrar cualquier modal abierto con tecla Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
    });
    document.body.style.overflow = '';
  }
});


// ============================================
//  ANIMACIONES REVEAL AL HACER SCROLL
// ============================================
const revealElements = document.querySelectorAll(
  '.timeline-item, .skill-category, .project-card, .language-card, .contact-method, .contact-note, .section-header'
);

// Estado inicial: oculto con transición; se vuelve visible al entrar en viewport
revealElements.forEach(el => el.classList.add('reveal'));

// IntersectionObserver mejora rendimiento frente a escuchar scroll en cada frame
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Efecto escalonado para que no aparezcan todos al mismo tiempo
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (i % 4) * 80);
        observer.unobserve(entry.target); // evita trabajo extra luego de mostrarse
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => observer.observe(el));


// ============================================
//  AÑO DINÁMICO EN FOOTER
// ============================================
const footerYear = document.getElementById('footerYear');
if (footerYear) {
  // Evita actualizar manualmente el año en cada cambio de calendario
  footerYear.textContent = new Date().getFullYear();
}


// ============================================
//  EFECTOS HOVER EN SKILL TAGS (refuerzo JS)
// ============================================
// Refuerza el hover visual en navegadores con diferencias de render CSS.
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-2px) scale(1.05)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});


// ============================================
//  SMOOTH SCROLL PARA LINKS INTERNOS
// ============================================
// Hace navegación suave entre secciones y compensa el alto del navbar fijo.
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
//  NAVBAR ACTIVA SEGÚN SECCIÓN VISIBLE
// ============================================
// Marca el enlace de la sección actual para orientar al usuario.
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