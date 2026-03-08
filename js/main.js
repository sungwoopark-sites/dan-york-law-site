// Law Office of Daniel R. York — Main JS

// Nav scroll effect
(function() {
  var nav = document.getElementById('main-nav');
  if (!nav) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
})();

// Hamburger menu
(function() {
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  function openNav() {
    mobileNav.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    // Enable tabbing into mobile nav links
    mobileNav.querySelectorAll('a').forEach(function(a) {
      a.removeAttribute('tabindex');
    });
  }

  function closeNav() {
    mobileNav.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    // Disable tabbing into mobile nav links
    mobileNav.querySelectorAll('a').forEach(function(a) {
      a.setAttribute('tabindex', '-1');
    });
  }

  hamburger.addEventListener('click', function() {
    var isOpen = mobileNav.getAttribute('aria-hidden') === 'false';
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Close mobile nav on link click
  mobileNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      closeNav();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileNav.getAttribute('aria-hidden') === 'false') {
      closeNav();
      hamburger.focus();
    }
  });
})();

// Scroll reveal
(function() {
  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(function(el) {
    observer.observe(el);
  });
})();

// Active nav link on scroll
(function() {
  var sections = document.querySelectorAll('section[id], main > section');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!navLinks.length) return;

  window.addEventListener('scroll', function() {
    var scrollY = window.scrollY + 100;
    var current = '';
    sections.forEach(function(section) {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute('id') || '';
      }
    });
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
})();

// Contact form
(function() {
  var form = document.getElementById('contact-form');
  var successEl = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var btn = form.querySelector('.btn-submit');
    btn.textContent = 'Sending...';
    btn.classList.add('loading');
    btn.disabled = true;

    var data = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    }).then(function(res) {
      if (res.ok) {
        form.reset();
        if (successEl) {
          successEl.style.display = 'block';
        }
        btn.textContent = 'Message Sent!';
      } else {
        btn.textContent = 'Send Message';
        btn.classList.remove('loading');
        btn.disabled = false;
        alert('There was an error sending your message. Please call us at (714) 738-3400.');
      }
    }).catch(function() {
      btn.textContent = 'Send Message';
      btn.classList.remove('loading');
      btn.disabled = false;
      alert('There was an error sending your message. Please call us at (714) 738-3400.');
    });
  });
})();

// Smooth scroll for anchor links
(function() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
