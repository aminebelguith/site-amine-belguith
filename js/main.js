/* ==========================================================================
   js/main.js — Navigation, thème, animations, filtres, lightbox & UX
   Pure Vanilla JS, zéro dépendance externe, compatible GitHub Pages
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Utilitaire Toast réutilisable ---------- */
  let toastEl = null;
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 3000);
  }
  window.showToast = showToast;

  /* ---------- Menu mobile accessible ---------- */
  const menuBtn = document.getElementById('menu');
  const nav = document.querySelector('header nav');

  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove('ouvert');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const ouvert = nav.classList.toggle('ouvert');
      menuBtn.setAttribute('aria-expanded', String(ouvert));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', event => {
      if (nav.classList.contains('ouvert') && !event.target.closest('header')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMenu();
        closeLightbox();
      }
    });
  }

  /* ---------- Mode sombre / clair persistant ---------- */
  const themeBtn = document.getElementById('theme');
  const moonIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const sunIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  function applyTheme(isDark) {
    document.body.classList.toggle('sombre', isDark);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Activer le mode clair' : 'Activer le mode sombre');
      themeBtn.innerHTML = (isDark ? sunIcon : moonIcon) + (isDark ? '<span>Clair</span>' : '<span>Sombre</span>');
    }
  }

  let initialDark = false;
  try {
    const saved = localStorage.getItem('sombre');
    if (saved === 'oui') initialDark = true;
    else if (saved === 'non') initialDark = false;
    else if (window.matchMedia) initialDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch (err) {
    initialDark = false;
  }
  applyTheme(initialDark);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextDark = !document.body.classList.contains('sombre');
      applyTheme(nextDark);
      try { localStorage.setItem('sombre', nextDark ? 'oui' : 'non'); } catch (err) {}
    });
  }

  /* ---------- Barre de progression + header scroll + haut de page ---------- */
  const header = document.querySelector('header');
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.prepend(progressBar);

  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Revenir en haut de la page');
  topBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${percent}%`;
    if (header) header.classList.toggle('scrolled', scrollTop > 20);
    topBtn.classList.toggle('visible', scrollTop > 260);
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- Révélation au scroll + barres de compétences + compteurs ---------- */
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (!Number.isFinite(target)) return;
    if (reducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1100;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        if (el.matches('[data-count]')) animateCounter(el);
        el.querySelectorAll('[data-count]').forEach(animateCounter);
        obs.unobserve(el);
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 40px 0px' });

    revealItems.forEach((el, idx) => {
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = `${(idx % 6) * 65}ms`;
      }
      observer.observe(el);
    });
    // Garantit l'affichage immédiat des éléments déjà visibles en haut de page
    requestAnimationFrame(() => {
      revealItems.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-visible');
          if (el.matches('[data-count]')) animateCounter(el);
          el.querySelectorAll('[data-count]').forEach(animateCounter);
        }
      });
    });
    document.querySelectorAll('[data-count]').forEach(el => {
      if (!el.closest('.reveal')) observer.observe(el);
    });
  } else {
    revealItems.forEach(el => el.classList.add('is-visible'));
    document.querySelectorAll('[data-count]').forEach(animateCounter);
  }

  /* ---------- Effet spotlight curseur sur les cartes ---------- */
  document.querySelectorAll('.grid article, .card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });

  /* ---------- Texte animé sur le Hero ---------- */
  const typedEl = document.getElementById('typed-role');
  if (typedEl) {
    const phrases = [
      'Étudiant Ingénieur en Génie Informatique (IIT)'
    ];
    if (reducedMotion) {
      typedEl.textContent = phrases[0];
    } else {
      let phraseIdx = 0;
      let charIdx = 0;
      let deleting = false;
      const cursor = document.createElement('span');
      cursor.className = 'typed-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      const textSpan = document.createElement('span');
      typedEl.replaceChildren(textSpan, cursor);

      const typeLoop = () => {
        const current = phrases[phraseIdx];
        if (!deleting) {
          charIdx++;
          textSpan.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            if (phrases.length > 1) {
              deleting = true;
              setTimeout(typeLoop, 1800);
            }
            return;
          }
          setTimeout(typeLoop, 48);
        } else {
          charIdx--;
          textSpan.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            setTimeout(typeLoop, 320);
            return;
          }
          setTimeout(typeLoop, 26);
        }
      };
      setTimeout(typeLoop, 400);
    }
  }

  /* ---------- Filtrage interactif par catégorie ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(bar => {
    const groupName = bar.dataset.filterGroup;
    const container = document.querySelector(`[data-filter-target="${groupName}"]`);
    if (!container) return;
    const items = Array.from(container.querySelectorAll('[data-category]'));
    const countEl = bar.querySelector('.filter-count');

    function applyFilter(cat) {
      let visible = 0;
      items.forEach(item => {
        const categories = (item.dataset.category || '').split(/\s+/);
        const match = cat === 'tous' || categories.includes(cat);
        item.classList.toggle('is-hidden', !match);
        if (match) {
          visible++;
          item.classList.add('is-visible');
        }
      });
      if (countEl) {
        countEl.textContent = `${visible} élément${visible > 1 ? 's' : ''}`;
      }
    }

    bar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.remove('actif');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('actif');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.dataset.filter || 'tous');
      });
    });

    applyFilter('tous');
  });

  /* ---------- Lightbox accessible pour les images (<figure>) ---------- */
  let lightbox = null;
  let lightboxImg = null;
  let lightboxCap = null;

  function ensureLightbox() {
    if (lightbox) return;
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Aperçu agrandi de l\'image');
    lightbox.innerHTML = `
      <div class="lightbox-inner">
        <button type="button" class="lightbox-close" aria-label="Fermer l'aperçu">&times;</button>
        <img src="" alt="">
        <p class="lightbox-caption"></p>
      </div>`;
    document.body.appendChild(lightbox);
    lightboxImg = lightbox.querySelector('img');
    lightboxCap = lightbox.querySelector('.lightbox-caption');

    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('ouvert');
  }

  document.querySelectorAll('figure img').forEach(img => {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Agrandir : ${img.alt || 'image'}`);

    const open = () => {
      ensureLightbox();
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      const caption = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
      lightboxCap.textContent = caption;
      lightbox.classList.add('ouvert');
      lightbox.querySelector('.lightbox-close').focus();
    };

    img.addEventListener('click', open);
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });

  /* ---------- Boutons copier texte rapides (ex: e-mail, téléphone) ---------- */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copié : ${text}`);
      } catch (err) {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        showToast(`Copié : ${text}`);
      }
    });
  });
})();
