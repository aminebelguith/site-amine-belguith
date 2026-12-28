/* ==========================================================================
   js/quiz.js — Moteur de Quiz avancé :
   - 3 thématiques : Développement Web (12), BI & SQL (12), Défi Mixte (15)
   - Mélange de Fisher-Yates équitable & échappement HTML complet
   - Stats par catégorie, anneau SVG animé, confettis, rejouer les erreurs
   - Record par thème & historique des 5 dernières tentatives (localStorage)
   ========================================================================== */

(() => {
  'use strict';

  const WEB_BANK = [
    {
      cat: 'HTML',
      q: 'Que signifie l\'acronyme HTML ?',
      options: ['HyperText Markup Language', 'High Tech Modern Language', 'Hyper Transfer Mail Language', 'Home Tool Markup Language'],
      explication: 'HTML est le langage de balisage standard qui structure le contenu des pages web.'
    },
    {
      cat: 'HTML',
      q: 'Quelle balise sémantique est dédiée au menu de navigation principal ?',
      options: ['<nav>', '<menu-bar>', '<div class="nav">', '<aside>'],
      explication: 'La balise <nav> indique explicitement aux navigateurs et lecteurs d\'écran un bloc de liens de navigation.'
    },
    {
      cat: 'HTML',
      q: 'Quelle balise crée un lien hypertexte vers une autre page ?',
      options: ['<a>', '<link>', '<href>', '<url>'],
      explication: 'La balise <a> avec l\'attribut href permet de créer des liens internes ou externes.'
    },
    {
      cat: 'HTML',
      q: 'Quel attribut fournit un texte alternatif accessible pour une image ?',
      options: ['alt', 'src', 'title', 'name'],
      explication: 'L\'attribut alt décrit l\'image si elle ne charge pas et pour les technologies d\'assistance.'
    },
    {
      cat: 'HTML',
      q: 'Quel type de champ permet de choisir UNE seule réponse parmi plusieurs ?',
      options: ['radio', 'checkbox', 'text', 'multiple'],
      explication: 'Les boutons radio partageant le même attribut name sont mutuellement exclusifs.'
    },
    {
      cat: 'CSS',
      q: 'Que signifie CSS ?',
      options: ['Cascading Style Sheets', 'Creative Style System', 'Computer Styled Sections', 'Color & Style Syntax'],
      explication: 'Les feuilles de style en cascade (CSS) contrôlent la présentation visuelle et la mise en page.'
    },
    {
      cat: 'CSS',
      q: 'Quelle propriété CSS modifie la couleur du texte ?',
      options: ['color', 'font-color', 'text-style', 'foreground'],
      explication: 'La propriété color définit la couleur de premier plan du texte d\'un élément.'
    },
    {
      cat: 'CSS',
      q: 'Comment cibler tous les éléments ayant la classe "menu" en CSS ?',
      options: ['.menu', '#menu', '*menu', 'menu.'],
      explication: 'Un point (.) cible une classe, alors qu\'un dièse (#) cible un identifiant unique (id).'
    },
    {
      cat: 'CSS',
      q: 'Quelle valeur de display permet de créer facilement une grille 2D ?',
      options: ['grid', 'inline', 'float', 'block-grid'],
      explication: 'CSS Grid (display: grid) gère simultanément les lignes et les colonnes de façon fluide.'
    },
    {
      cat: 'JS',
      q: 'Quel mot-clé déclare une constante dont la référence ne change pas en JS ?',
      options: ['const', 'var', 'static', 'define'],
      explication: 'const empêche la réaffectation de la variable et possède une portée de bloc.'
    },
    {
      cat: 'JS',
      q: 'Quelle méthode sélectionne un élément HTML par son identifiant unique ?',
      options: ['document.getElementById()', 'document.getById()', 'document.findId()', 'document.selectId()'],
      explication: 'document.getElementById("id") retourne directement l\'élément correspondant.'
    },
    {
      cat: 'JS',
      q: 'Quelle méthode empêche le rechargement par défaut lors de la soumission d\'un formulaire ?',
      options: ['event.preventDefault()', 'event.stopReload()', 'form.cancel()', 'return false()'],
      explication: 'event.preventDefault() bloque l\'action native du navigateur pour traiter les données en JavaScript.'
    }
  ];

  const BI_BANK = [
    {
      cat: 'BI',
      q: 'Que signifie le sigle ETL dans un projet de Business Intelligence ?',
      options: ['Extract, Transform, Load', 'Evaluate, Test, Launch', 'Encode, Transfer, Link', 'Export, Track, Log'],
      explication: 'ETL désigne le processus d\'extraction des sources, transformation/nettoyage et chargement dans l\'entrepôt.'
    },
    {
      cat: 'Power BI',
      q: 'Quel langage de formules est utilisé dans Power BI pour créer des mesures calculées ?',
      options: ['DAX', 'SQLX', 'CSS', 'JSON'],
      explication: 'DAX (Data Analysis Expressions) permet de définir des mesures, KPI et colonnes calculées.'
    },
    {
      cat: 'BI',
      q: 'Dans un schéma en étoile (Star Schema), quelle table stocke les mesures numériques ?',
      options: ['La table de faits', 'La table de dimension', 'La table de logs', 'La table temporaire'],
      explication: 'La table de faits contient les indicateurs quantitatifs (ventes, montants, coûts) reliés aux dimensions.'
    },
    {
      cat: 'BI',
      q: 'Quel est le rôle principal d\'un tableau de bord décisionnel ?',
      options: ['Suivre les KPI et aider à la décision', 'Compiler le code source', 'Gérer les pilotes matériels', 'Compresser les vidéos'],
      explication: 'Un dashboard synthétise visuellement les indicateurs clés pour orienter rapidement les décisions métier.'
    },
    {
      cat: 'SQL',
      q: 'Quelle clause SQL permet de filtrer les lignes AVANT le regroupement GROUP BY ?',
      options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
      explication: 'WHERE filtre les enregistrements bruts ; HAVING filtre les groupes après agrégation.'
    },
    {
      cat: 'SQL',
      q: 'Quelle fonction SQL calcule le nombre total de lignes d\'une sélection ?',
      options: ['COUNT()', 'SUM()', 'TOTAL()', 'SIZE()'],
      explication: 'COUNT(*) renvoie le nombre exact de lignes retournées par la requête.'
    },
    {
      cat: 'SQL',
      q: 'Quel type de jointure retourne toutes les lignes de la table de gauche même sans correspondance ?',
      options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'RIGHT ONLY'],
      explication: 'LEFT JOIN conserve tous les enregistrements de la table gauche avec NULL si aucune correspondance n\'existe.'
    },
    {
      cat: 'SQL',
      q: 'Quelle instruction SQL supprime les doublons dans un résultat SELECT ?',
      options: ['DISTINCT', 'UNIQUE', 'SINGLE', 'CLEAN'],
      explication: 'SELECT DISTINCT retourne uniquement les valeurs uniques pour les colonnes demandées.'
    },
    {
      cat: 'Data',
      q: 'Quel indicateur statistique est le moins sensible aux valeurs extrêmes (outliers) ?',
      options: ['La médiane', 'La moyenne arithmétique', 'La variance', 'L\'étendue'],
      explication: 'La médiane partage la série en deux parts égales et résiste aux valeurs aberrantes.'
    },
    {
      cat: 'Power BI',
      q: 'Quel outil intégré à Power BI sert à nettoyer et transformer les données importées ?',
      options: ['Power Query', 'Power Slide', 'Power Shell', 'Power Paint'],
      explication: 'Power Query offre une interface visuelle et le langage M pour préparer les jeux de données.'
    },
    {
      cat: 'Data',
      q: 'Que signifie un KPI dans l\'analyse de performance ?',
      options: ['Key Performance Indicator', 'Kernel Process Index', 'Knowledge Protocol Input', 'Key Program Interface'],
      explication: 'Un KPI est un indicateur clé mesurant l\'atteinte d\'un objectif stratégique ou opérationnel.'
    },
    {
      cat: 'SQL',
      q: 'Quelle clause SQL trie le résultat par ordre décroissant ?',
      options: ['ORDER BY col DESC', 'SORT col DOWN', 'GROUP BY col DESC', 'ORDER col MAX'],
      explication: 'ORDER BY associé au mot-clé DESC trie les valeurs du plus grand au plus petit.'
    }
  ];

  const THEMES = {
    web: { label: 'Développement Web', count: 12, pool: () => WEB_BANK },
    bi: { label: 'BI & SQL', count: 12, pool: () => BI_BANK },
    mix: { label: 'Défi Mixte', count: 15, pool: () => [...WEB_BANK, ...BI_BANK] }
  };

  const LETTERS = ['A', 'B', 'C', 'D'];
  const HISTORY_KEY = 'amine_quiz_history_v2';

  const echapper = str => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const form = document.getElementById('quiz');
  const questionsWrap = document.getElementById('questions');
  const resultat = document.getElementById('resultat');
  const progression = document.getElementById('progression');
  const progressBar = document.getElementById('quiz-bar-fill');
  const timerEl = document.getElementById('quiz-timer');
  const bestEl = document.getElementById('quiz-best');
  const errorBox = document.getElementById('quiz-error');
  const submitBtn = document.getElementById('quiz-submit');
  const historySection = document.getElementById('quiz-history-section');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('clear-history');

  if (!form || !questionsWrap || !resultat) return;

  let currentTheme = 'web';
  let activeQuestions = [];
  let userAnswers = {};
  let submitted = false;
  let elapsedSeconds = 0;
  let timerId = null;

  /* ---------- Stockage record & historique ---------- */
  function bestKey(theme) {
    return `amine_quiz_best_${theme}`;
  }

  function loadBest() {
    try {
      const saved = localStorage.getItem(bestKey(currentTheme));
      const total = activeQuestions.length || THEMES[currentTheme].count;
      if (bestEl) {
        bestEl.textContent = saved !== null ? `Record : ${saved} / ${total}` : 'Record : —';
      }
    } catch (err) {}
  }

  function saveBest(score, total) {
    try {
      const prev = Number(localStorage.getItem(bestKey(currentTheme)) || -1);
      if (score > prev) localStorage.setItem(bestKey(currentTheme), String(score));
      if (bestEl) {
        const best = Math.max(score, prev);
        bestEl.textContent = `Record : ${best} / ${total}`;
      }
    } catch (err) {}
  }

  function getHistory() {
    try {
      const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (err) {
      return [];
    }
  }

  function saveHistory(entry) {
    try {
      const list = [entry, ...getHistory()].slice(0, 5);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
      renderHistory();
    } catch (err) {}
  }

  function renderHistory() {
    if (!historySection || !historyList) return;
    const list = getHistory();
    if (list.length === 0) {
      historySection.classList.add('is-hidden');
      return;
    }
    historySection.classList.remove('is-hidden');
    historyList.innerHTML = list.map(item => `
      <li class="history-item">
        <span><strong>${echapper(item.theme)}</strong> • ${echapper(item.date)}</span>
        <span class="tag ${item.pct >= 80 ? 'tag-gold' : ''}">${item.score}/${item.total} (${item.pct}%) • ${echapper(item.time)}</span>
      </li>
    `).join('');
  }

  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      try { localStorage.removeItem(HISTORY_KEY); } catch (err) {}
      renderHistory();
      if (window.showToast) window.showToast('Historique effacé.');
    });
  }

  /* ---------- Chronomètre ---------- */
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startTimer() {
    clearInterval(timerId);
    elapsedSeconds = 0;
    if (timerEl) timerEl.textContent = '00:00';
    timerId = setInterval(() => {
      if (submitted) return;
      elapsedSeconds++;
      if (timerEl) timerEl.textContent = formatTime(elapsedSeconds);
    }, 1000);
  }

  /* ---------- Progression ---------- */
  function updateProgress() {
    const total = activeQuestions.length;
    const answered = Object.keys(userAnswers).length;
    if (progression) progression.textContent = `${answered} / ${total} réponses`;
    if (progressBar) progressBar.style.width = `${total ? (answered / total) * 100 : 0}%`;
    if (errorBox && answered === total) errorBox.textContent = '';
  }

  function refreshState() {
    if (submitBtn) submitBtn.classList.toggle('is-hidden', submitted);
  }

  /* ---------- Génération du quiz ---------- */
  function buildQuestions(customList) {
    const cfg = THEMES[currentTheme];
    const source = customList || shuffle(cfg.pool()).slice(0, cfg.count);
    activeQuestions = source.map(item => ({
      cat: item.cat,
      q: item.q,
      correct: item.correct || item.options[0],
      options: customList ? shuffle(item.options) : shuffle(item.options),
      explication: item.explication
    }));
  }

  function renderQuiz(customList = null, labelOverride = null) {
    submitted = false;
    userAnswers = {};
    resultat.innerHTML = '';
    if (errorBox) errorBox.textContent = '';

    buildQuestions(customList);

    const total = activeQuestions.length;
    questionsWrap.innerHTML = activeQuestions.map((item, idx) => `
      <fieldset class="quiz-q" data-qindex="${idx}">
        <legend>
          <span class="q-top-row">
            <span class="q-num">Question ${idx + 1} sur ${total}</span>
            <span class="q-cat">${echapper(item.cat)}</span>
          </span>
          <span class="q-text">${echapper(item.q)}</span>
        </legend>
        <div class="quiz-options">
          ${item.options.map((opt, optIdx) => `
            <label class="quiz-opt" data-opt-idx="${optIdx}">
              <span class="quiz-opt-key" aria-hidden="true">${LETTERS[optIdx] || optIdx + 1}</span>
              <input type="radio" name="q${idx}" value="${echapper(opt)}">
              <span>${echapper(opt)}</span>
            </label>
          `).join('')}
        </div>
        <div class="q-feedback is-hidden"></div>
      </fieldset>
    `).join('');

    if (labelOverride && window.showToast) window.showToast(labelOverride);
    loadBest();
    updateProgress();
    refreshState();
    startTimer();
  }

  /* ---------- Événements de sélection ---------- */
  questionsWrap.addEventListener('change', event => {
    const input = event.target;
    if (!input || input.type !== 'radio') return;
    const fs = input.closest('fieldset.quiz-q');
    if (!fs) return;
    const idx = Number(fs.dataset.qindex);
    userAnswers[idx] = input.value;

    fs.querySelectorAll('.quiz-opt').forEach(label => {
      label.classList.toggle('selected', label.querySelector('input').checked);
    });

    updateProgress();
  });

  // Switch de thématique
  document.querySelectorAll('.quiz-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quiz-theme-btn').forEach(b => {
        b.classList.remove('actif');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('actif');
      btn.setAttribute('aria-pressed', 'true');
      currentTheme = btn.dataset.theme || 'web';
      renderQuiz(null, `Thème chargé : ${THEMES[currentTheme].label}`);
    });
  });

  /* ---------- Confettis ---------- */
  function launchConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let canvas = document.getElementById('confetti-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'confetti-canvas';
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#4f46e5', '#0891b2', '#10b981', '#3b82f6', '#8b5cf6', '#f43f5e'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: -2.2 + Math.random() * 4.4,
      vy: 2.5 + Math.random() * 4,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2
    }));
    let frames = 0;
    function frame() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - frames / 160);
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (frames < 160) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Soumission & Corrigé détaillé ---------- */
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (submitted) return;

    const missing = [];
    activeQuestions.forEach((_, idx) => {
      if (userAnswers[idx] === undefined) missing.push(idx + 1);
    });

    if (missing.length > 0) {
      if (errorBox) {
        errorBox.textContent = `Il reste ${missing.length} question${missing.length > 1 ? 's' : ''} sans réponse : n° ${missing.join(', ')}.`;
      }
      const firstFs = questionsWrap.querySelector(`fieldset[data-qindex="${missing[0] - 1}"]`);
      if (firstFs) firstFs.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    submitted = true;
    clearInterval(timerId);
    if (errorBox) errorBox.textContent = '';

    let score = 0;
    const catTotals = {};
    const wrongQuestions = [];
    const reviewItems = [];

    activeQuestions.forEach((item, idx) => {
      const fs = questionsWrap.querySelector(`fieldset[data-qindex="${idx}"]`);
      const userAnswer = userAnswers[idx] || '';
      const isRight = userAnswer === item.correct;
      if (isRight) score++;
      else wrongQuestions.push(item);

      if (!catTotals[item.cat]) catTotals[item.cat] = { ok: 0, total: 0 };
      catTotals[item.cat].total++;
      if (isRight) catTotals[item.cat].ok++;

      fs.classList.remove('juste', 'faux');
      fs.classList.add(isRight ? 'juste' : 'faux');

      fs.querySelectorAll('.quiz-opt').forEach(label => {
        const input = label.querySelector('input');
        input.disabled = true;
        if (input.value === item.correct) label.classList.add('opt-correct');
        else if (input.checked && !isRight) label.classList.add('opt-wrong');
      });

      const fb = fs.querySelector('.q-feedback');
      fb.classList.remove('is-hidden');
      fb.innerHTML = `<strong>${isRight ? 'Bonne réponse !' : 'À revoir :'}</strong> ${echapper(item.explication)}`;

      reviewItems.push({
        idx: idx + 1,
        cat: item.cat,
        q: item.q,
        userAnswer,
        correct: item.correct,
        explication: item.explication,
        isRight
      });
    });

    refreshState();

    const total = activeQuestions.length;
    const pct = Math.round((score / total) * 100);
    const timeStr = formatTime(elapsedSeconds);
    saveBest(score, total);
    saveHistory({
      theme: THEMES[currentTheme].label,
      score,
      total,
      pct,
      time: timeStr,
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    });

    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (pct / 100) * circumference;

    let badge = 'Bon début — réessayez pour progresser !';
    let ringColor = '#dc2626';
    if (pct === 100) {
      badge = 'Score parfait ! Maîtrise remarquable.';
      ringColor = '#10b981';
      launchConfetti();
    } else if (pct >= 80) {
      badge = 'Excellent travail ! Très solides bases.';
      ringColor = '#10b981';
      launchConfetti();
    } else if (pct >= 50) {
      badge = 'Bon niveau ! Quelques points à consolider.';
      ringColor = '#4f46e5';
    }

    const catCardsHtml = Object.entries(catTotals).map(([cat, st]) => {
      const catPct = Math.round((st.ok / st.total) * 100);
      return `
        <div class="cat-stat-card">
          <div class="cat-stat-head">
            <span>${echapper(cat)}</span>
            <span>${st.ok} / ${st.total}</span>
          </div>
          <div class="skill-track"><div class="skill-fill" style="width:${catPct}%"></div></div>
        </div>
      `;
    }).join('');

    resultat.innerHTML = `
      <div class="result-card">
        <div class="result-header">
          <div class="score-ring" aria-label="Score ${score} sur ${total}">
            <svg viewBox="0 0 128 128" aria-hidden="true">
              <circle class="ring-bg" cx="64" cy="64" r="${radius}"></circle>
              <circle class="ring-fg" cx="64" cy="64" r="${radius}"
                style="stroke:${ringColor};stroke-dasharray:${circumference};stroke-dashoffset:${circumference};"></circle>
            </svg>
            <div class="score-ring-text">${score}/${total}</div>
          </div>
          <div style="flex:1 1 260px;">
            <h2>${echapper(badge)}</h2>
            <p class="lead">Taux de réussite : <strong>${pct}%</strong> • Temps : <strong>${timeStr}</strong></p>
            <div class="btn-group" style="margin-top:0.9rem;">
              <button type="button" class="filter-btn actif" data-review="all">Toutes (${total})</button>
              <button type="button" class="filter-btn" data-review="wrong">Erreurs (${wrongQuestions.length})</button>
              ${wrongQuestions.length > 0 ? `<button type="button" id="replay-wrong" class="btn-primary" style="padding:0.46rem 1rem;font-size:0.86rem;">Rejouer mes erreurs</button>` : ''}
            </div>
          </div>
        </div>

        <h3 style="margin-bottom:0.75rem;">Performance par catégorie</h3>
        <div class="cat-stats-grid">${catCardsHtml}</div>

        <h3 style="margin-bottom:0.75rem;">Corrigé détaillé</h3>
        <ul class="corrige-list">
          ${reviewItems.map(r => `
            <li class="corrige-item ${r.isRight ? 'ok' : 'ko'}" data-is-right="${r.isRight}">
              <span><span class="q-cat">${echapper(r.cat)}</span> <strong>${r.idx}. ${echapper(r.q)}</strong></span>
              <span>Votre réponse : <em>${echapper(r.userAnswer)}</em> ${r.isRight ? '✓' : '✗'}</span>
              ${r.isRight ? '' : `<span>Bonne réponse : <strong>${echapper(r.correct)}</strong></span>`}
              <span style="color:var(--encre-douce);font-size:0.86rem;">${echapper(r.explication)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;

    requestAnimationFrame(() => {
      const fg = resultat.querySelector('.ring-fg');
      if (fg) fg.style.strokeDashoffset = String(offset);
    });

    resultat.querySelectorAll('[data-review]').forEach(btn => {
      btn.addEventListener('click', () => {
        resultat.querySelectorAll('[data-review]').forEach(b => b.classList.remove('actif'));
        btn.classList.add('actif');
        const mode = btn.dataset.review;
        resultat.querySelectorAll('.corrige-item').forEach(li => {
          li.classList.toggle('is-hidden', mode === 'wrong' && li.dataset.isRight === 'true');
        });
      });
    });

    const replayBtn = document.getElementById('replay-wrong');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        renderQuiz(wrongQuestions, `Mode révision : ${wrongQuestions.length} erreur(s) à corriger !`);
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    resultat.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.showToast) window.showToast(`Quiz terminé : ${score} / ${total} (${pct}%)`);
  });

  form.addEventListener('reset', event => {
    event.preventDefault();
    renderQuiz(null, 'Quiz réinitialisé avec questions mélangées.');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  renderHistory();
  renderQuiz();
})();
