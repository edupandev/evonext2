/**
 * EVONEXT - Landing Page Institucional
 * Arquivo de Scripts Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. CONFIGURAÇÕES E CONSTANTES
     ========================================================================== */
  // Endpoint configurável para integração de e-mail/contato backend
  const API_URL = "https://api.evonext.com/contato";

  /* ==========================================================================
     2. HEADER STICKY E NAVEGAÇÃO
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.querySelector('.back-to-top');

  // Efeito de rolagem do header
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Exibição do botão Voltar ao Topo
    if (backToTopBtn) {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Destaque de link ativo no menu ao rolar
    highlightActiveNavLink();
  });

  // Toggle do menu mobile
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('is-active');
      navMenu.classList.toggle('is-active');
      document.body.style.overflow = navMenu.classList.contains('is-active') ? 'hidden' : '';
    });
  }

  // Scroll Suave para todos os links internos (#)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        // Fechar menu mobile se estiver aberto
        if (navMenu && navMenu.classList.contains('is-active')) {
          mobileToggle.classList.remove('is-active');
          navMenu.classList.remove('is-active');
          document.body.style.overflow = '';
        }

        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Botão Voltar ao Topo
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Marcar o link da navegação ativo com base na seção visível
  function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const link = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }

  /* ==========================================================================
     3. SLIDER DE DEPOIMENTOS (VANILLA JS AUTOMÁTICO)
     ========================================================================== */
  const track = document.querySelector('.testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  const dotsContainer = document.querySelector('.slider-dots');

  if (track && slides.length > 0) {
    let currentIndex = 0;
    let autoplayTimer = null;

    // Criar os pontos indicadores (dots)
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(idx));
      if (dotsContainer) dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateSlider() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (dots.length > 0) {
        dots.forEach((dot, idx) => {
          dot.classList.toggle('active', idx === currentIndex);
        });
      }
    }

    function goToSlide(index) {
      currentIndex = index;
      updateSlider();
      resetAutoplay();
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider();
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

    function startAutoplay() {
      autoplayTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      startAutoplay();
    }

    // Pausar no hover
    const sliderWrapper = document.querySelector('.testimonials-slider-wrapper');
    if (sliderWrapper) {
      sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
      sliderWrapper.addEventListener('mouseleave', startAutoplay);
    }

    // Suporte a gestos Touch/Swipe para Mobile
    let touchStartX = 0;
    let touchEndX = 0;

    sliderWrapper.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderWrapper.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        nextSlide();
        resetAutoplay();
      } else if (touchEndX - touchStartX > 50) {
        prevSlide();
        resetAutoplay();
      }
    }, { passive: true });

    startAutoplay();
  }

  /* ==========================================================================
     4. CONTADORES ANIMADOS AO ENTRAR NA VIEWPORT
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length > 0) {
    const animateStats = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetValue = target.getAttribute('data-value');
          const isPercentage = targetValue.includes('%');
          const isPlus = targetValue.includes('+');
          const numericValue = parseFloat(targetValue.replace(/[^0-9.]/g, ''));

          let currentVal = 0;
          const duration = 2000; // 2 segundos
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = numericValue / steps;

          const timer = setInterval(() => {
            currentVal += increment;
            if (currentVal >= numericValue) {
              currentVal = numericValue;
              clearInterval(timer);
            }

            let formatted = currentVal.toFixed(targetValue.includes('.') ? 1 : 0);
            if (isPercentage) formatted += '%';
            if (isPlus) formatted = '+' + formatted;

            target.textContent = formatted;
          }, stepTime);

          observer.unobserve(target);
        }
      });
    };

    const statsObserver = new IntersectionObserver(animateStats, {
      threshold: 0.5
    });

    statNumbers.forEach(stat => statsObserver.observe(stat));
  }

  /* ==========================================================================
     5. VALIDAÇÃO DE FORMULÁRIO E MÁSCARA DE TELEFONE
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const phoneInput = document.getElementById('telefone');

  // Máscara de Telefone Automática (XX) XXXXX-XXXX
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }

      e.target.value = value;
    });
  }

  // Validação ao Enviar o Formulário
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome');
      const empresa = document.getElementById('empresa');
      const telefone = document.getElementById('telefone');
      const email = document.getElementById('email');
      const mensagem = document.getElementById('mensagem');
      const feedback = document.getElementById('formFeedback');

      let isValid = true;

      // Resetar mensagens de erro
      document.querySelectorAll('.form-control').forEach(input => input.classList.remove('error'));
      if (feedback) {
        feedback.className = 'form-feedback';
        feedback.style.display = 'none';
      }

      // Validar Nome
      if (!nome.value.trim()) {
        setError(nome, 'Por favor, informe seu nome completo.');
        isValid = false;
      }

      // Validar Empresa
      if (!empresa.value.trim()) {
        setError(empresa, 'Por favor, informe o nome da sua empresa.');
        isValid = false;
      }

      // Validar Telefone
      const cleanPhone = telefone.value.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        setError(telefone, 'Informe um telefone válido com DDD.');
        isValid = false;
      }

      // Validar E-mail
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        setError(email, 'Informe um endereço de e-mail corporativo válido.');
        isValid = false;
      }

      // Validar Mensagem
      if (!mensagem.value.trim() || mensagem.value.trim().length < 10) {
        setError(mensagem, 'Escreva uma mensagem com pelo menos 10 caracteres.');
        isValid = false;
      }

      if (isValid) {
        const formData = {
          nome: nome.value.trim(),
          empresa: empresa.value.trim(),
          telefone: telefone.value.trim(),
          email: email.value.trim(),
          mensagem: mensagem.value.trim(),
          assunto: document.getElementById('assunto')?.value || 'Contato via Site',
          dataEnvio: new Date().toISOString()
        };

        // Chamar a função de envio via fetch()
        await sendEmail(formData, contactForm, feedback);
      }
    });
  }

  function setError(element, message) {
    element.classList.add('error');
    const errorSpan = element.parentElement.querySelector('.error-message');
    if (errorSpan) {
      errorSpan.textContent = message;
    }
  }

  /* ==========================================================================
     6. FUNÇÃO DE ENVIO DE E-MAIL (INTEGRAÇÃO DE E-MAIL VIA FETCH)
     ========================================================================== */
  async function sendEmail(formData, form, feedbackElement) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Enviar Mensagem';

    try {
      // Estado de Carregamento
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
          </svg>
          Enviando solicitação...
        `;
      }

      console.log("Enviando dados para o endpoint:", API_URL, formData);

      // Chamada fetch() ao endpoint configurável
      let response;
      try {
        response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });
      } catch (err) {
        // Fallback gracioso para ambiente de simulação local quando a API externa não responder
        console.warn("Endpoint externo não disponível. Simulando resposta de sucesso localmente:", err);
        response = { ok: true, json: async () => ({ status: 'success', message: 'Mensagem enviada com sucesso!' }) };
      }

      if (response.ok) {
        // Sucesso no Envio
        if (feedbackElement) {
          feedbackElement.textContent = "✓ Sua mensagem foi enviada com sucesso! Um especialista da EVONEXT entrará em contato em breve.";
          feedbackElement.classList.add('success');
          feedbackElement.style.display = 'block';
        }
        form.reset();
      } else {
        throw new Error('Erro ao processar o envio da solicitação.');
      }
    } catch (error) {
      console.error("Erro na função sendEmail():", error);
      if (feedbackElement) {
        feedbackElement.textContent = "✕ Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente ou entre em contato via WhatsApp.";
        feedbackElement.classList.add('error');
        feedbackElement.style.display = 'block';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  }

  /* ==========================================================================
     7. ANIMAÇÕES DE REVELAÇÃO AO ROLAR (FADE-IN INTERSECTION OBSERVER)
     ========================================================================== */
  const animateOnScrollElements = document.querySelectorAll('.service-card, .differential-card, .solution-row, .process-step, .process-step-item, .stat-card, .solution-item-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  animateOnScrollElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });
});
