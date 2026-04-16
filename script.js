/* =============================================
   CONFIGURAÇÃO — edite apenas aqui
============================================= */
const CONFIG = {
  heroBgImage:  "https://i.pinimg.com/1200x/1d/e1/98/1de1986bf70d87f84f605e1602e855db.jpg",
  doctorPhoto:  "assets/drsusane.png",
  whatsappLink: "https://wa.me/5551998831254",
  doctorName:   "Dra. Susane Dreher",
  cro:          "CRO 33317"
};

/* =============================================
   APLICAÇÃO DO CONFIG NO DOM
============================================= */
function applyConfig() {
  // Nome da doutora — navbar (destaque no sobrenome)
  const navbarLogo = document.getElementById('navbar-logo');
  const nameParts  = CONFIG.doctorName.split(' ');
  const prefix     = nameParts[0];
  const rest       = nameParts.slice(1).join(' ');
  navbarLogo.innerHTML = `${prefix} <span>${rest}</span>`;

  // Links do WhatsApp
  document.getElementById('navbar-whatsapp').href = CONFIG.whatsappLink;
  document.getElementById('mobile-whatsapp').href = CONFIG.whatsappLink;
  document.getElementById('hero-whatsapp').href   = CONFIG.whatsappLink;
  document.getElementById('cta-whatsapp').href    = CONFIG.whatsappLink;
  document.getElementById('footer-whatsapp').href = CONFIG.whatsappLink;

  // Hero — imagem de fundo e título
  document.getElementById('hero-bg').style.backgroundImage = `url('${CONFIG.heroBgImage}')`;
  document.getElementById('hero-title').textContent = CONFIG.doctorName;

  // Sobre — foto
  const fotoEl = document.getElementById('sobre-foto');
  fotoEl.src = CONFIG.doctorPhoto;
  fotoEl.alt = `Foto de ${CONFIG.doctorName}`;

  // Sobre — título e badge CRO
  document.getElementById('sobre-titulo').textContent = CONFIG.doctorName;
  document.getElementById('sobre-cro').textContent    = CONFIG.cro;

  // Rodapé
  document.getElementById('footer-nome').textContent = CONFIG.doctorName;
  document.getElementById('footer-cro').textContent  = CONFIG.cro;

  // Título da aba do navegador
  document.title = `${CONFIG.doctorName} — Estética Dental`;
}

/* =============================================
   NAVBAR — sombra ao scrollar
============================================= */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const threshold = hero ? hero.offsetHeight - navbar.offsetHeight : 80;
    navbar.classList.toggle('scrolled', window.scrollY > threshold);
  }, { passive: true });
}

/* =============================================
   NAVBAR — menu hamburguer (mobile)
============================================= */
function initHamburger() {
  const btn       = document.getElementById('hamburger');
  const menu      = document.getElementById('mobile-menu');
  const menuLinks = menu.querySelectorAll('a');

  function toggleMenu(open) {
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }

  btn.addEventListener('click', () => {
    toggleMenu(!menu.classList.contains('open'));
  });

  // Fecha ao clicar em qualquer link do menu
  menuLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      toggleMenu(false);
    }
  });
}

/* =============================================
   INTERSECTION OBSERVER — animações de entrada
============================================= */
function initAnimations() {
  const elements = document.querySelectorAll('.fade-in');

  // Fallback para browsers sem suporte
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // anima apenas uma vez
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach(el => observer.observe(el));
}

/* =============================================
   SCROLL SUAVE — links âncora internos
   (reforço para browsers que ignoram CSS)
============================================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navbarBottom = document.getElementById('navbar').getBoundingClientRect().bottom;
        const top = targetEl.getBoundingClientRect().top + window.scrollY - navbarBottom - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* =============================================
   INICIALIZAÇÃO
============================================= */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initNavbarScroll();
  initHamburger();
  initAnimations();
  initSmoothScroll();
});
