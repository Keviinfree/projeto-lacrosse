document.addEventListener('DOMContentLoaded', () => {
 const htmlRoot = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const fontDecreaseBtn = document.getElementById('font-decrease');
  const fontResetBtn = document.getElementById('font-reset');
  const fontIncreaseBtn = document.getElementById('font-increase');

const savedTheme = localStorage.getItem('lacrossebr-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeToggleBtn) themeToggleBtn.textContent = '☀️ Modo Claro';
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('lacrossebr-theme', isDark ? 'dark' : 'light');
      themeToggleBtn.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    });
  }

let currentFontSize = parseInt(localStorage.getItem('lacrossebr-font-size'), 10) || 16;
  htmlRoot.style.fontSize = `${currentFontSize}px`;

  function applyFontSize(newSize) {
    currentFontSize = Math.min(22, Math.max(12, newSize));
    htmlRoot.style.fontSize = `${currentFontSize}px`;
    localStorage.setItem('lacrossebr-font-size', currentFontSize);
  }

  if (fontIncreaseBtn) {
    fontIncreaseBtn.addEventListener('click', () => applyFontSize(currentFontSize + 2));
  }
  if (fontDecreaseBtn) {
    fontDecreaseBtn.addEventListener('click', () => applyFontSize(currentFontSize - 2));
  }
  if (fontResetBtn) {
    fontResetBtn.addEventListener('click', () => applyFontSize(16));
  }

const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

const carouselContainer = document.querySelector('.carousel-container');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');

  if (carouselContainer && slides.length > 0) {
    let currentSlide = 0;

   const indicatorsWrapper = document.createElement('div');
    indicatorsWrapper.className = 'carousel-indicators';
    indicatorsWrapper.setAttribute('aria-label', 'Indicadores de slide');

    const dots = Array.from(slides).map((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = index === 0 ? 'indicator-dot active' : 'indicator-dot';
      dot.setAttribute('aria-label', `Ir para o slide ${index + 1}`);
      dot.addEventListener('click', () => showSlide(index));
      indicatorsWrapper.appendChild(dot);
      return dot;
    });

    carouselContainer.appendChild(indicatorsWrapper);

    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    }

   carouselContainer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') showSlide(currentSlide + 1);
      if (e.key === 'ArrowLeft') showSlide(currentSlide - 1);
    });
  }

const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      tabPanes.forEach(pane => {
        pane.classList.toggle('active', pane.id === targetTab);
      });
    });
  });

const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nomeInput = document.getElementById('nome');
      const emailInput = document.getElementById('email');
      const mensagemInput = document.getElementById('mensagem');

      const nome = nomeInput.value.trim();
      const email = emailInput.value.trim();
      const mensagem = mensagemInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

[nomeInput, emailInput, mensagemInput].forEach(el => {
        el.style.borderColor = 'var(--border-color)';
      });

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = '⚠️ Preencha todos os campos obrigatórios (*) antes de enviar.';
        formFeedback.style.color = '#DC2626';
        if (!nome) nomeInput.style.borderColor = '#DC2626';
        if (!email) emailInput.style.borderColor = '#DC2626';
        if (!mensagem) mensagemInput.style.borderColor = '#DC2626';
        return;
      }

      if (!emailRegex.test(email)) {
        formFeedback.textContent = '⚠️ Por favor, informe um endereço de e-mail válido.';
        formFeedback.style.color = '#DC2626';
        emailInput.style.borderColor = '#DC2626';
        emailInput.focus();
        return;
      }

      formFeedback.textContent = `✅ Inscrição enviada com sucesso, ${nome}! Em breve enviaremos os detalhes do treino experimental.`;
      formFeedback.style.color = 'var(--primary)';
      contactForm.reset();
    });
  }

const loginForm = document.getElementById('login-form');
  const loginFeedback = document.getElementById('login-feedback');

  if (loginForm && loginFeedback) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('login-email');
      const senhaInput = document.getElementById('login-senha');
      const email = emailInput.value.trim();
      const senha = senhaInput.value.trim();

      if (!email || !senha) {
        loginFeedback.textContent = '⚠️ Informe seu e-mail cadastrado e senha para continuar.';
        loginFeedback.style.color = '#DC2626';
        return;
      }

      loginFeedback.textContent = '✅ Login validado! Bem-vindo à Área do Atleta.';
      loginFeedback.style.color = 'var(--primary)';
    });
  }
});
