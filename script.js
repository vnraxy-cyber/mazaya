// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===== Scroll reveal animation (progressive enhancement, never hides content if it fails) =====
const aosEls = document.querySelectorAll('[data-aos]');
if (aosEls.length && 'IntersectionObserver' in window) {
  aosEls.forEach(el => el.classList.add('aos-ready'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });
  aosEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('aos-in');
    } else {
      io.observe(el);
    }
  });
}

// ===== Testimonial slider (home page) =====
const testiTrack = document.querySelector('.testi-grid');
if (testiTrack) {
  const cards = Array.from(testiTrack.children);
  let start = 0;
  const perView = window.innerWidth <= 1080 ? 1 : 3;

  function render() {
    cards.forEach((c, i) => {
      c.style.display = (i >= start && i < start + perView) ? '' : 'none';
    });
  }
  render();

  document.querySelector('.testi-nav.next')?.addEventListener('click', () => {
    start = (start + 1) % cards.length;
    render();
  });
  document.querySelector('.testi-nav.prev')?.addEventListener('click', () => {
    start = (start - 1 + cards.length) % cards.length;
    render();
  });
}

// ===== Tab switch (Belajar & Challenge pages) =====
document.querySelectorAll('.tab-row, .challenge-tabs').forEach(group => {
  const buttons = group.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // If this tab-row controls content panels (Belajar page), switch them
      const targetKey = btn.getAttribute('data-tab');
      if (targetKey) {
        const panels = document.querySelectorAll('.tab-panel');
        panels.forEach(p => {
          p.classList.toggle('active', p.getAttribute('data-panel') === targetKey);
        });
      }
    });
  });
});

// ===== Category active state (Belajar page) =====
document.querySelectorAll('.category-list a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.category-list a').forEach(l => l.classList.remove('active-cat'));
    link.classList.add('active-cat');
  });
});

// ===== Contact form (demo only, no backend) =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Pesan Terkirim! ✓';
    contactForm.reset();
    setTimeout(() => { btn.textContent = original; }, 2200);
  });
}

// ===== Newsletter form (demo only) =====
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) {
      input.value = '';
      input.placeholder = 'Terima kasih! ✓';
      setTimeout(() => { input.placeholder = 'Email kamu'; }, 2200);
    }
  });
});
