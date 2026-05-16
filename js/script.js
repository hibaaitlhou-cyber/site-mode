/* ============================================
   LUXE & TENDANCES - Script principal
   Gestion des événements et interactivité
   ============================================ */

/* ============================================
   1. MENU BURGER
   ============================================ */
function initBurgerMenu() {
  var burger = document.getElementById('burger-btn');
  var navMenu = document.getElementById('nav-menu');
  if (!burger || !navMenu) return;

  burger.addEventListener('click', function () {
    burger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  var links = navMenu.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      burger.classList.remove('open');
      navMenu.classList.remove('open');
    });
  }

  document.addEventListener('click', function (e) {
    if (!navMenu.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });
}

/* ============================================
   2. SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
  var elements = document.querySelectorAll('.fade-in');
  if (elements.length === 0) return;

  function checkVisibility() {
    for (var i = 0; i < elements.length; i++) {
      var rect = elements[i].getBoundingClientRect();
      if (rect.top < (window.innerHeight || document.documentElement.clientHeight) - 80) {
        elements[i].classList.add('visible');
      }
    }
  }

  checkVisibility();
  window.addEventListener('scroll', checkVisibility);
}

/* ============================================
   3. HEADER SCROLL EFFECT
   ============================================ */
function initHeaderScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ============================================
   4. VALIDATION FORMULAIRE DE CONTACT
   ============================================ */
function initContactForm() {
  var form = document.getElementById('contact-form');
  if (!form) return;

  function showError(input, msg) {
    var errorEl = input.parentElement.querySelector('.error-msg');
    if (errorEl) { errorEl.textContent = msg; errorEl.classList.add('visible'); }
    input.classList.add('invalid');
    input.classList.remove('valid');
  }

  function clearError(input) {
    var errorEl = input.parentElement.querySelector('.error-msg');
    if (errorEl) { errorEl.classList.remove('visible'); }
    input.classList.remove('invalid');
    if (input.value.trim() !== '') input.classList.add('valid');
  }

  /* Validation en temps réel pour le nom */
  var nameInput = document.getElementById('contact-name');
  if (nameInput) {
    nameInput.addEventListener('input', function () {
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Veuillez entrer votre nom (min. 2 caractères).');
      } else {
        clearError(nameInput);
      }
    });
  }

  /* Validation en temps réel pour l'email */
  var emailInput = document.getElementById('contact-email');
  if (emailInput) {
    emailInput.addEventListener('input', function () {
      var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'Veuillez entrer une adresse email valide.');
      } else {
        clearError(emailInput);
      }
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var isValid = true;

    var name = document.getElementById('contact-name');
    var email = document.getElementById('contact-email');
    var message = document.getElementById('contact-message');
    var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!name.value.trim() || name.value.trim().length < 2) {
      showError(name, 'Votre nom est requis (min. 2 caractères).');
      isValid = false;
    } else { clearError(name); }

    if (!emailRegex.test(email.value.trim())) {
      showError(email, 'Adresse email invalide.');
      isValid = false;
    } else { clearError(email); }

    if (!message.value.trim() || message.value.trim().length < 10) {
      showError(message, 'Votre message doit contenir au moins 10 caractères.');
      isValid = false;
    } else {
      var msgError = message.parentElement.querySelector('.error-msg');
      if (msgError) msgError.classList.remove('visible');
      message.classList.remove('invalid');
    }

    if (isValid) {
      alert('Merci pour votre message ! Nous vous répondrons très bientôt.');
      form.reset();
      var allInputs = form.querySelectorAll('input, textarea');
      for (var j = 0; j < allInputs.length; j++) {
        allInputs[j].classList.remove('valid', 'invalid');
      }
    }
  });
}

/* ============================================
   5. LIGHTBOX (Galerie)
   ============================================ */
function initLightbox() {
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var closeBtn = document.getElementById('lightbox-close');
  var galleryItems = document.querySelectorAll('.gallery-item');

  if (!lightbox || galleryItems.length === 0) return;

  for (var i = 0; i < galleryItems.length; i++) {
    galleryItems[i].addEventListener('click', function () {
      var img = this.querySelector('img');
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ============================================
   6. COMPTEUR ANIMÉ (chiffres clés)
   ============================================ */
function animateCounter(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  var duration = 1500;
  var step = target / (duration / 16);
  var current = 0;

  var timer = setInterval(function () {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('fr-FR');
  }, 16);
}

function initCounters() {
  var counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;

  /* Lancer l'animation quand l'élément est visible */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  for (var i = 0; i < counters.length; i++) {
    observer.observe(counters[i]);
  }
}

/* ============================================
   7. INITIALISATION
   ============================================ */
document.addEventListener('DOMContentLoaded', function () {
  initBurgerMenu();
  initScrollAnimations();
  initHeaderScroll();
  initContactForm();
  initLightbox();
  initCounters();
});
