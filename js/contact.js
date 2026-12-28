/* ==========================================================================
   js/contact.js — Validation en temps réel, copie & mailto
   ========================================================================== */

(() => {
  'use strict';

  const DESTINATAIRE = 'belguithamine6@gmail.com';
  const form = document.getElementById('contact');
  if (!form) return;

  const nomEl = document.getElementById('nom');
  const emailEl = document.getElementById('email');
  const sujetEl = document.getElementById('sujet');
  const msgEl = document.getElementById('msg');
  const charCountEl = document.getElementById('msg-count');
  const copyBtn = document.getElementById('copy-message');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, message) {
    const err = document.getElementById(`${input.id}-error`);
    if (err) err.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.style.borderColor = message ? 'var(--erreur)' : '';
  }

  function updateCounter() {
    if (charCountEl && msgEl) {
      charCountEl.textContent = `${msgEl.value.length} / 1000 caractères`;
    }
  }

  function validateForm() {
    let valid = true;
    if (nomEl.value.trim().length < 2) {
      setError(nomEl, 'Veuillez saisir votre nom (au moins 2 caractères).');
      valid = false;
    } else setError(nomEl, '');

    if (emailEl) {
      if (!emailRegex.test(emailEl.value.trim())) {
        setError(emailEl, 'Veuillez indiquer une adresse e-mail valide.');
        valid = false;
      } else setError(emailEl, '');
    }

    if (sujetEl.value.trim().length < 3) {
      setError(sujetEl, 'Veuillez préciser un sujet (au moins 3 caractères).');
      valid = false;
    } else setError(sujetEl, '');

    if (msgEl.value.trim().length < 10) {
      setError(msgEl, 'Votre message doit contenir au moins 10 caractères.');
      valid = false;
    } else setError(msgEl, '');

    return valid;
  }

  function buildBodyText() {
    const nom = nomEl.value.trim();
    const email = emailEl ? emailEl.value.trim() : '';
    const msg = msgEl.value.trim();
    return `${msg}\n\n—\n${nom}${email ? `\n${email}` : ''}`;
  }

  [nomEl, emailEl, sujetEl, msgEl].filter(Boolean).forEach(el => {
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') validateForm();
      updateCounter();
    });
  });

  // Boutons de sujets rapides
  document.querySelectorAll('.topic-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      sujetEl.value = chip.dataset.topic || chip.textContent.trim();
      setError(sujetEl, '');
      msgEl.focus();
    });
  });

  // Fallback innovant : copier le message prêt à envoyer
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!validateForm()) {
        if (window.showToast) window.showToast('Corrigez les champs avant de copier.');
        return;
      }
      const text = `À : ${DESTINATAIRE}\nSujet : ${sujetEl.value.trim()}\n\n${buildBodyText()}`;
      try {
        await navigator.clipboard.writeText(text);
        if (window.showToast) window.showToast('Message copié ! Vous pouvez le coller dans votre messagerie.');
      } catch (err) {
        if (window.showToast) window.showToast('Copie impossible sur ce navigateur.');
      }
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validateForm()) {
      if (window.showToast) window.showToast('Veuillez vérifier les champs signalés.');
      return;
    }
    const sujet = encodeURIComponent(sujetEl.value.trim());
    const corps = encodeURIComponent(buildBodyText());
    if (window.showToast) window.showToast('Ouverture de votre application de messagerie…');
    window.location.href = `mailto:${DESTINATAIRE}?subject=${sujet}&body=${corps}`;
  });

  updateCounter();
})();
