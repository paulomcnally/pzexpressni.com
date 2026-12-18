/* ==========================================================================
   PZ Express Managua — Interacciones de la landing page
   ========================================================================== */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '50575277059';
  var EMAIL = 'pzexpressmanagua@gmail.com';

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
  function openExternal(url) {
    var link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /* ------------------------------------------------------------------------
     Año dinámico en el pie de página
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Encabezado: sombra al hacer scroll
     ------------------------------------------------------------------------ */
  var header = document.getElementById('site-header');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Menú móvil
     ------------------------------------------------------------------------ */
  var nav = document.getElementById('primary-nav');
  var navToggle = document.querySelector('.nav-toggle');

  function setNavOpen(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setNavOpen(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (navToggle.getAttribute('aria-expanded') !== 'true') return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setNavOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) {
        setNavOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Navegación: enlace activo según la sección visible
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var spySections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  function setActiveSection(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (spySections.length) {
    setActiveSection('inicio');

    if ('IntersectionObserver' in window) {
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );

      spySections.forEach(function (section) {
        spyObserver.observe(section);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Animaciones de aparición al hacer scroll
     ------------------------------------------------------------------------ */
  var revealElements = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealElements.forEach(function (element) {
      element.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* ------------------------------------------------------------------------
     Formulario de contacto → WhatsApp / correo
     ------------------------------------------------------------------------ */
  var form = document.getElementById('contact-form');
  var formCard = document.getElementById('form-card');
  var formStatus = document.getElementById('form-status');
  var emailButton = document.getElementById('send-email-btn');
  var fields = {};
  var highlightTimer = null;

  function isValidContact(value) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phonePattern = /^[+\d][\d\s().-]{6,}$/;
    var digits = value.replace(/\D/g, '');
    return emailPattern.test(value) || (phonePattern.test(value) && digits.length >= 8);
  }

  function getFieldError(key, rawValue) {
    var value = String(rawValue || '').trim();

    switch (key) {
      case 'nombre':
        if (!value) return 'Ingresa tu nombre.';
        if (value.length < 2) return 'Tu nombre debe tener al menos 2 caracteres.';
        return '';
      case 'contacto':
        if (!value) return 'Ingresa un teléfono o correo de contacto.';
        if (!isValidContact(value)) return 'Ingresa un teléfono o correo electrónico válido.';
        return '';
      case 'servicio':
        return value ? '' : 'Selecciona el servicio que te interesa.';
      case 'mensaje':
        if (!value) return 'Escribe un mensaje contando qué necesitas.';
        if (value.length < 10) return 'Cuéntanos un poco más sobre tu envío (mínimo 10 caracteres).';
        return '';
      default:
        return '';
    }
  }

  function validateField(key) {
    var field = fields[key];
    if (!field) return true;

    var message = getFieldError(key, field.el.value);
    var hasError = Boolean(message);

    field.wrap.classList.toggle('has-error', hasError);
    field.el.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    if (field.error) {
      field.error.textContent = message;
    }

    return !hasError;
  }

  function validateAllFields() {
    var firstInvalid = null;

    Object.keys(fields).forEach(function (key) {
      var isValid = validateField(key);
      if (!isValid && !firstInvalid) {
        firstInvalid = fields[key].el;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }

    return true;
  }

  function setFormStatus(message, isError) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.add('is-visible');
    formStatus.classList.toggle('is-error', Boolean(isError));
  }

  function getFormData() {
    return {
      nombre: fields.nombre.el.value.trim(),
      contacto: fields.contacto.el.value.trim(),
      servicio: fields.servicio.el.value,
      mensaje: fields.mensaje.el.value.trim()
    };
  }

  function buildWhatsAppUrl(data) {
    var text = [
      'Hola PZ Express Managua, quiero cotizar un envío.',
      '',
      '*Nombre:* ' + data.nombre,
      '*Contacto:* ' + data.contacto,
      '*Servicio:* ' + data.servicio,
      '*Mensaje:* ' + data.mensaje
    ].join('\n');

    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function buildMailtoUrl(data) {
    var subject = 'Consulta sobre ' + data.servicio + ' — PZ Express Managua';
    var body = [
      'Hola PZ Express Managua,',
      '',
      'Quiero más información sobre: ' + data.servicio + '.',
      '',
      'Nombre: ' + data.nombre,
      'Contacto: ' + data.contacto,
      '',
      'Mensaje:',
      data.mensaje,
      '',
      'Gracias.'
    ].join('\n');

    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function highlightFormCard() {
    if (!formCard) return;
    formCard.classList.remove('is-highlighted');
    // Fuerza el reinicio de la transición si se hace clic varias veces.
    void formCard.offsetWidth;
    formCard.classList.add('is-highlighted');

    window.clearTimeout(highlightTimer);
    highlightTimer = window.setTimeout(function () {
      formCard.classList.remove('is-highlighted');
    }, 2200);
  }

  if (form) {
    var fieldConfig = [
      { key: 'nombre', id: 'nombre' },
      { key: 'contacto', id: 'contacto-input' },
      { key: 'servicio', id: 'servicio' },
      { key: 'mensaje', id: 'mensaje' }
    ];

    fieldConfig.forEach(function (config) {
      var el = document.getElementById(config.id);
      if (!el) return;

      fields[config.key] = {
        el: el,
        wrap: el.closest('.field'),
        error: document.getElementById('error-' + config.key)
      };

      el.addEventListener('input', function () {
        if (fields[config.key].wrap.classList.contains('has-error')) {
          validateField(config.key);
        }
        if (formStatus && formStatus.classList.contains('is-error')) {
          formStatus.classList.remove('is-visible', 'is-error');
        }
      });

      el.addEventListener('blur', function () {
        validateField(config.key);
      });

      if (el.tagName === 'SELECT') {
        el.addEventListener('change', function () {
          validateField(config.key);
        });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!validateAllFields()) {
        setFormStatus('Revisa los campos marcados para poder continuar.', true);
        return;
      }

      var data = getFormData();
      setFormStatus('Abriendo WhatsApp con tu mensaje listo para enviar…');
      openExternal(buildWhatsAppUrl(data));
      setFormStatus(
        'Listo. Abrimos WhatsApp en una nueva pestaña con tu mensaje; solo pulsa enviar. Si no se abrió, escríbenos al +505 7527 7059.',
        false
      );
    });

    if (emailButton) {
      emailButton.addEventListener('click', function () {
        if (!validateAllFields()) {
          setFormStatus('Revisa los campos marcados para poder continuar.', true);
          return;
        }

        var data = getFormData();
        window.location.href = buildMailtoUrl(data);
        setFormStatus('Abrimos tu aplicación de correo con la consulta lista para enviar.');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Enlaces "Cotizar" de servicios: preseleccionan el servicio en el formulario
     ------------------------------------------------------------------------ */
  var serviceLinks = Array.prototype.slice.call(document.querySelectorAll('[data-service]'));

  serviceLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (!fields.servicio) return;

      var select = fields.servicio.el;
      var wanted = link.getAttribute('data-service');
      var optionExists = Array.prototype.some.call(select.options, function (option) {
        return option.value === wanted;
      });

      if (!optionExists) return;

      select.value = wanted;

      if (fields.servicio.wrap.classList.contains('has-error')) {
        validateField('servicio');
      }

      highlightFormCard();
    });
  });
})();
