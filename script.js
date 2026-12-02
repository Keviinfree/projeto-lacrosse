document.addEventListener('DOMContentLoaded', () => {
const htmlRoot = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const fontDecrease = document.getElementById('font-decrease');
  const fontReset = document.getElementById('font-reset');
  const fontIncrease = document.getElementById('font-increase');

  if (localStorage.getItem('lacrosse-theme') === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeToggle) themeToggle.textContent = '☀️ Modo Claro';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('lacrosse-theme', isDark ? 'dark' : 'light');
      themeToggle.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    });
  }

  let currentFontSize = parseInt(localStorage.getItem('lacrosse-font-size'), 10) || 16;
  htmlRoot.style.fontSize = `${currentFontSize}px`;

  const setFontSize = (size) => {
    currentFontSize = Math.min(22, Math.max(12, size));
    htmlRoot.style.fontSize = `${currentFontSize}px`;
    localStorage.setItem('lacrosse-font-size', currentFontSize);
  };

  if (fontIncrease) fontIncrease.addEventListener('click', () => setFontSize(currentFontSize + 2));
  if (fontDecrease) fontDecrease.addEventListener('click', () => setFontSize(currentFontSize - 2));
  if (fontReset) fontReset.addEventListener('click', () => setFontSize(16));

 const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mainNav.classList.remove('open'));
    });
  }

 const carouselContainer = document.querySelector('.carousel-container');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');

  if (carouselContainer && slides.length > 0) {
    let currentSlide = 0;

    const indicators = document.createElement('div');
    indicators.className = 'carousel-indicators';

    const dots = Array.from(slides).map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = i === 0 ? 'indicator-dot active' : 'indicator-dot';
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => showSlide(i));
      indicators.appendChild(dot);
      return dot;
    });

    carouselContainer.appendChild(indicators);

    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  }

const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      tabPanes.forEach(pane => {
        pane.classList.toggle('active', pane.id === target);
      });
    });
  });

const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = '⚠️ Por favor, preencha todos os campos obrigatórios.';
        formFeedback.style.color = '#DC2626';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = '⚠️ Por favor, insira um e-mail válido.';
        formFeedback.style.color = '#DC2626';
        return;
      }

      formFeedback.textContent = `✅ Inscrição enviada com sucesso, ${nome}!`;
      formFeedback.style.color = 'var(--primary)';
      contactForm.reset();
    });
  }
});
