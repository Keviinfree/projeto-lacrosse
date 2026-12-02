document.addEventListener('DOMContentLoaded', () => {

  const htmlRoot = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const fontDecrease = document.getElementById('font-decrease');
  const fontReset = document.getElementById('font-reset');
  const fontIncrease = document.getElementById('font-increase');
 
  const savedTheme = localStorage.getItem('lacrosse-theme');
  if (savedTheme === 'dark') {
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

  function updateFontSize(newSize) {
    currentFontSize = Math.min(22, Math.max(12, newSize));
    htmlRoot.style.fontSize = `${currentFontSize}px`;
    localStorage.setItem('lacrosse-font-size', currentFontSize);
  }

  if (fontIncrease) fontIncrease.addEventListener('click', () => updateFontSize(currentFontSize + 2));
  if (fontDecrease) fontDecrease.addEventListener('click', () => updateFontSize(currentFontSize - 2));
  if (fontReset) fontReset.addEventListener('click', () => updateFontSize(16));

const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
      });
    });
  }

  const slides = document.querySelectorAll('.carousel-slide');
  const prevSlideBtn = document.getElementById('prev-slide');
  const nextSlideBtn = document.getElementById('next-slide');

  if (slides.length > 0) {
    let currentSlide = 0;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
    }

    if (nextSlideBtn) {
      nextSlideBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      });
    }

    if (prevSlideBtn) {
      prevSlideBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
      });
    }
  }

const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      tabPanes.forEach(pane => {
        pane.classList.toggle('active', pane.id === targetId);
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

      if (!email.includes('@') || !email.includes('.')) {
        formFeedback.textContent = '⚠️ Insira um endereço de e-mail válido.';
        formFeedback.style.color = '#DC2626';
        return;
      }

      formFeedback.textContent = `✅ Inscrição confirmada, ${nome}! Entraremos em contato em breve.`;
      formFeedback.style.color = 'var(--primary)';
      contactForm.reset();
    });
  }

const loginForm = document.getElementById('login-form');
  const loginFeedback = document.getElementById('login-feedback');

  if (loginForm && loginFeedback) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const senha = document.getElementById('login-senha').value.trim();

      if (!email || !senha) {
        loginFeedback.textContent = '⚠️ Preencha e-mail e senha para acessar.';
        loginFeedback.style.color = '#DC2626';
        return;
      }

      loginFeedback.textContent = '✅ Autenticação realizada com sucesso! Redirecionando...';
      loginFeedback.style.color = 'var(--primary)';
    });
  }
});
