/**
 * OceanCrest Fishnets — Main Interactive Script
 * Handles mobile navigation, FAQ accordions, product category filtering,
 * and instant WhatsApp wholesale quote generation.
 */

const SITE_WHATSAPP = '919876543210'; // Replace with your WhatsApp number (country code + number, no +)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const toggleBtn = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        const icon = openItem.querySelector('.faq-icon');
        if (icon) icon.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        const icon = item.querySelector('.faq-icon');
        if (icon) icon.textContent = '−';
      }
    });
  });

  // 3. Product Category Filter (products.html)
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('[data-category]');
  if (filterTabs.length && productCards.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        filterTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const selected = tab.dataset.filter;
        productCards.forEach((card) => {
          if (selected === 'all' || card.dataset.category === selected) {
            card.style.display = 'flex';
            card.classList.add('is-visible');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 4. Wholesale Quote Form -> WhatsApp + Confirmation
  const quoteForm = document.getElementById('wholesaleQuoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(quoteForm);
      const name = (formData.get('name') || '').toString().trim();
      const phone = (formData.get('phone') || '').toString().trim();
      const location = (formData.get('location') || '').toString().trim();
      const product = (formData.get('product') || '').toString().trim();
      const specs = (formData.get('specs') || '').toString().trim();

      const message =
        `Hello OceanCrest Fishnets,%0A` +
        `I would like a wholesale quote:%0A` +
        `• Name: ${encodeURIComponent(name)}%0A` +
        `• Phone: ${encodeURIComponent(phone)}%0A` +
        `• Location: ${encodeURIComponent(location)}%0A` +
        `• Product: ${encodeURIComponent(product)}%0A` +
        `• Mesh / Twine / Qty: ${encodeURIComponent(specs || 'Need guidance')}`;

      const statusEl = document.getElementById('formStatus');
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent =
          'Thank you! Opening WhatsApp with your quote details... If it does not open automatically, please message us directly.';
      }

      window.open(`https://wa.me/${SITE_WHATSAPP}?text=${message}`, '_blank', 'noopener');
    });
  }
});

// 5. Sticky Header Shadow, Scroll Progress & Bi-Directional Reveal (Zero CLS)
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  let ticking = false;
  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 16);
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    progressBar.style.transform = `scaleX(${progress})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );

  const revealTargets = document.querySelectorAll(
    '.pillar-card, .product-card, .quality-item, .faq-item, .inquiry-card, .table-wrap'
  );

  // Graceful fallback for older browsers without IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    return;
  }

  // Only animate elements that start below the initial viewport fold (prevents load flicker & protects LCP/CLS)
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const belowFoldTargets = [];
  revealTargets.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > vh * 0.92) {
      el.classList.add('reveal');
      const stagger = idx % 3;
      if (stagger === 1) el.classList.add('reveal-delay-1');
      if (stagger === 2) el.classList.add('reveal-delay-2');
      belowFoldTargets.push(el);
    }
  });

  if (!belowFoldTargets.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  belowFoldTargets.forEach((el) => observer.observe(el));
});
