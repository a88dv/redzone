document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Scroll-reveal animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Blog filters + search
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.blog-grid .post-card');
  const searchInput = document.getElementById('blog-search');
  const noResults = document.querySelector('.no-results');
  const resultsCount = document.querySelector('.results-count');
  let currentCat = 'all';
  let query = '';

  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function render() {
    let visible = 0;
    cards.forEach(card => {
      const matchCat = currentCat === 'all' || card.dataset.category === currentCat;
      const matchText = !query || normalize(card.textContent).includes(query);
      const show = matchCat && matchText;
      card.style.display = show ? '' : 'none';
      if (show) { visible++; card.classList.add('visible'); }
    });
    if (noResults) noResults.hidden = visible !== 0;
    if (resultsCount) resultsCount.textContent = visible === 1 ? '1 artículo' : visible + ' artículos';
  }

  function applyFilter(cat) {
    currentCat = cat;
    filters.forEach(f => f.classList.toggle('active', f.dataset.filter === cat));
    render();
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      applyFilter(cat);
      const url = new URL(window.location);
      if (cat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', cat);
      history.replaceState(null, '', url);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = normalize(searchInput.value.trim());
      render();
    });
  }

  // Deep-link: blog.html?cat=gaming
  if (filters.length) {
    const initial = new URLSearchParams(window.location.search).get('cat');
    if (initial && [...filters].some(f => f.dataset.filter === initial)) applyFilter(initial); else render();
  }

  // Theme toggle (claro / oscuro)
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('rz-theme', next); } catch (e) { /* sin almacenamiento */ }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'light' ? '#f7f7fa' : '#0a0a0f');
    });
  });

  // Formulario de contacto -> abre el cliente de correo (mailto)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(contactForm);
      const subject = encodeURIComponent('[Redzone] ' + (d.get('asunto') || 'Contacto'));
      const body = encodeURIComponent('Hola, soy ' + d.get('nombre') + ' (' + d.get('email') + ').\n\n' + d.get('mensaje'));
      window.location.href = 'mailto:contacto.redzone@gmail.com?subject=' + subject + '&body=' + body;
      const note = document.getElementById('form-status');
      if (note) note.textContent = 'Se abrió tu aplicación de correo. Si no ocurre, escríbenos a contacto.redzone@gmail.com';
    });
  }

  
// Newsletter form
  const ctaForm = document.querySelector('.cta-form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = ctaForm.querySelector('input');
      if (input && input.value.trim()) {
        const btn = ctaForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Enviado';
        btn.disabled = true;
        input.value = '';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 2500);
      }
    });
  }

  // Scroll to top button
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});
