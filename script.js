(() => {
  'use strict';

  /* ---------------------------------------------------------------------
   * Data
   * ------------------------------------------------------------------- */
  const PLACES = {
    Kuwait: { title: 'Kuwait', years: 'Early years', story: "Grew up in Kuwait, where school years in the Gulf's international community built an early ease with different cultures, accents and ways of working.", langs: ['English', 'Hindi', 'Malayalam'] },
    India: { title: 'India', years: '2019 – 2023', story: 'Moved to Kerala for a B.Tech in Civil Engineering at MBCET, led the NATPAC road-safety study that became a Springer publication, then ran supply-chain operations across 38 locations at BDS Global Ventures.', langs: ['Malayalam', 'Hindi', 'Tamil'] },
    USA: { title: 'USA', years: 'Jan – Jul 2024', story: "Postgraduate civil engineering coursework at Florida Institute of Technology, focused on advanced structural analysis and design. Served as a Student Government Association Senator for a diverse student body.", langs: ['English', 'Spanish'] },
    Australia: { title: 'Australia', years: '2025 – now', story: "Now in Adelaide for a Master of Construction Management at the University of Adelaide, working front-of-house in SkyCity's VIP rooms alongside study. Home base.", langs: ['English', 'French'] },
  };

  const SKILLS = {
    hard: [
      ['AutoCAD', 'Certified', 'Certified by Autodesk, March 2021. Used through B.Tech design coursework and academic projects.'],
      ['Revit', 'Certified', 'Certified by L&T EduTech, March 2023, BIM workflows for architecture, engineering, and construction.'],
      ['ANSYS', 'Graduate-trained', "Finite element analysis through the postgraduate civil engineering coursework at Florida Tech."],
      ['Primavera', 'Graduate-trained', 'Project scheduling and lifecycle management, applied in construction management study.'],
      ['ETABS', 'Graduate-trained', 'Structural analysis and design of building systems.'],
      ['STADD Pro', 'Graduate-trained', 'Structural analysis and design across steel and concrete systems.'],
      ['CostX', 'Graduate-trained', 'Cost estimation and quantity takeoff software, quantity estimation for construction management.'],
      ['MS Office', 'In practice', 'Reports, documentation and presentations, from internship project docs to the published NATPAC research.'],
      ['Licenses & Cards', 'Licensed', "Australian White Card (Jul 2025) · Australian Driver's License (Apr 2025) · RSA Certification (Mar 2025) · Barista Certification (Mar 2025)."],
    ],
    soft: [
      ['Client & Vendor Communication', 'Proven', "VIP service to 80–120+ guests per shift at SKY CITY's Grange VIP & Black Room; client–vendor liaison during engineering internships; conference presentation at the Vision Zero Summit, Bhopal."],
      ['Negotiation & Financial Planning', 'Proven', 'Financial planning at BDS Global Ventures improved business efficiency by 8% and cut operational costs by 5%; relationships with 25 retailers and wholesalers.'],
      ['Leadership & Teamwork', 'Proven', 'Team lead of 4 on the NATPAC road-safety study; SGA Senator at Florida Tech; Fundraising Committee Head, ASCE-MBCET Chapter.'],
      ['Innovative Problem-Solving', 'Proven', 'Traffic gap analysis for the published research; streamlining logistics and inventory across 38 locations in Kerala.'],
      ['Adaptability & Time Management', 'Proven', 'Engineering, operations, retail and hospitality across four countries, while studying for a Master of Construction Management.'],
    ],
  };

  const state = { place: 'Australia', hardSkill: 'AutoCAD', softSkill: 'Client & Vendor Communication' };

  /* ---------------------------------------------------------------------
   * Global perspective picker
   * ------------------------------------------------------------------- */
  function renderPlace() {
    const p = PLACES[state.place];
    document.getElementById('placeTitle').textContent = p.title;
    document.getElementById('placeYears').textContent = p.years;
    document.getElementById('placeStory').textContent = p.story;
    const langsWrap = document.getElementById('placeLangs');
    langsWrap.querySelectorAll('.lang-chip').forEach((el) => el.remove());
    p.langs.forEach((lang) => {
      const span = document.createElement('span');
      span.className = 'lang-chip';
      span.textContent = lang;
      langsWrap.appendChild(span);
    });
    document.querySelectorAll('.globe-node').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.place === state.place);
    });
  }

  document.querySelectorAll('.globe-node').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.place = btn.dataset.place;
      renderPlace();
    });
  });
  renderPlace();

  /* ---------------------------------------------------------------------
   * Skill chips
   * ------------------------------------------------------------------- */
  function renderSkillGroup(kind, listKey, stateKey, nameEl, badgeEl, textEl) {
    const wrap = document.getElementById(listKey);
    wrap.innerHTML = '';
    SKILLS[kind].forEach(([name, badge, text]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip' + (state[stateKey] === name ? ' active' : '');
      btn.textContent = name;
      btn.addEventListener('click', () => {
        state[stateKey] = name;
        renderSkillGroup(kind, listKey, stateKey, nameEl, badgeEl, textEl);
      });
      wrap.appendChild(btn);
    });
    const entry = SKILLS[kind].find((s) => s[0] === state[stateKey]) || SKILLS[kind][0];
    document.getElementById(nameEl).textContent = entry[0];
    document.getElementById(badgeEl).textContent = entry[1];
    document.getElementById(textEl).textContent = entry[2];
  }
  renderSkillGroup('hard', 'hardChips', 'hardSkill', 'hardName', 'hardBadge', 'hardText');
  renderSkillGroup('soft', 'softChips', 'softSkill', 'softName', 'softBadge', 'softText');

  /* ---------------------------------------------------------------------
   * Nav: name -> top, blueprint toggle
   * ------------------------------------------------------------------- */
  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('navName').addEventListener('click', goTop);
  document.getElementById('topBtn').addEventListener('click', goTop);

  const bpToggle = document.getElementById('bpToggle');
  bpToggle.addEventListener('click', () => {
    const on = !document.documentElement.classList.contains('blueprint');
    document.documentElement.classList.toggle('blueprint', on);
    bpToggle.classList.toggle('active', on);
    bpToggle.setAttribute('aria-pressed', String(on));
  });

  /* ---------------------------------------------------------------------
   * Clock (Adelaide, ACST/ACDT)
   * ------------------------------------------------------------------- */
  const clockText = document.getElementById('clockText');
  const clockFmt = new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Australia/Adelaide' });
  function tickClock() {
    if (clockText) clockText.textContent = 'ADL ' + clockFmt.format(new Date()) + ' ACST';
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------------------------------------------------------------------
   * Dots rail
   * ------------------------------------------------------------------- */
  const decks = Array.from(document.querySelectorAll('[data-deck]'));
  const dotsRail = document.getElementById('dotsRail');
  const dots = decks.map((deck) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = '<span class="dot"></span><span class="dot-label">' + deck.dataset.deck + '</span>';
    btn.addEventListener('click', () => {
      const y = deck.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
    dotsRail.appendChild(btn);
    return btn;
  });

  /* ---------------------------------------------------------------------
   * Horizontal carousels
   * ------------------------------------------------------------------- */
  document.querySelectorAll('[data-hs]').forEach((row) => {
    const name = row.dataset.hs;
    const prevBtn = document.querySelector('[data-hs-prev="' + name + '"]');
    const nextBtn = document.querySelector('[data-hs-next="' + name + '"]');
    const countEl = document.querySelector('[data-hs-count="' + name + '"]');
    if (!prevBtn || !nextBtn) return;
    const stepW = () => {
      const slides = row.querySelectorAll(':scope > .hs-slide');
      const last = slides[slides.length - 1];
      const w = last ? last.getBoundingClientRect().width + 16 : row.clientWidth * 0.9;
      const mult = window.innerWidth <= 760 ? 1 : parseInt(row.dataset.hsStep || '1', 10);
      return w * mult;
    };
    const clampV = (v) => Math.max(0, Math.min(row.scrollWidth - row.clientWidth, v));
    const sync = () => {
      const max = row.scrollWidth - row.clientWidth;
      const pos = row.scrollLeft;
      prevBtn.disabled = pos <= 4;
      nextBtn.disabled = pos >= max - 4;
      const controls = prevBtn.closest('.hs-controls');
      if (controls) controls.style.visibility = max > 8 ? 'visible' : 'hidden';
      if (countEl && max > 8) {
        const total = Math.round(max / stepW()) + 1;
        const cur = Math.min(total, Math.round(pos / stepW()) + 1);
        countEl.textContent = cur + ' / ' + total;
      }
    };
    const go = (dir) => row.scrollTo({ left: clampV(row.scrollLeft + dir * stepW()), behavior: 'smooth' });
    prevBtn.addEventListener('click', () => go(-1));
    nextBtn.addEventListener('click', () => go(1));
    row.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    setTimeout(sync, 400);
    sync();
  });

  /* ---------------------------------------------------------------------
   * Keyboard deck navigation
   * ------------------------------------------------------------------- */
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'PageDown' && e.key !== 'PageUp') return;
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    e.preventDefault();
    const dir = (e.key === 'ArrowDown' || e.key === 'PageDown') ? 1 : -1;
    const next = Math.max(0, Math.min(decks.length - 1, (window.__activeDeckIdx || 0) + dir));
    const el = decks[next];
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
  });

  /* ---------------------------------------------------------------------
   * Scroll-driven mechanics: gears/belt/rope, nav progress, deck counter,
   * active nav highlight, survey ruler, back-to-top visibility.
   * ------------------------------------------------------------------- */
  const gear1 = document.getElementById('gear1');
  const gear2 = document.getElementById('gear2');
  const gear3 = document.getElementById('gear3');
  const belt = document.getElementById('belt');
  const rope = document.getElementById('rope');
  const navProgress = document.getElementById('navProgress');
  const deckCounter = document.getElementById('deckCounter');
  const navLinks = document.getElementById('navLinks');
  const rulerMark = document.getElementById('rulerMark');
  const rulerLabel = document.getElementById('rulerLabel');
  const rulerWrap = document.getElementById('rulerWrap');
  const topBtn = document.getElementById('topBtn');
  const topGear = document.getElementById('topGear');

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (gear1) gear1.style.transform = 'rotate(' + (y * 0.3) + 'deg)';
    if (belt) belt.style.backgroundPosition = 'left ' + (y * 0.45) + 'px, right ' + (y * 0.45) + 'px';
    if (gear2) gear2.style.transform = 'rotate(' + (y * 0.16) + 'deg)';
    if (gear3) gear3.style.transform = 'rotate(' + (-y * 0.231) + 'deg)';
    if (rope) rope.style.backgroundPosition = '0 ' + (y * 0.45) + 'px';

    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(1, y / max);
    if (navProgress) navProgress.style.width = (pct * 100) + '%';

    let activeIdx = 0;
    decks.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.45) activeIdx = i;
    });
    window.__activeDeckIdx = activeIdx;
    if (deckCounter) deckCounter.textContent = String(activeIdx + 1).padStart(2, '0') + ' / ' + String(decks.length).padStart(2, '0');
    dots.forEach((d, i) => {
      d.querySelector('.dot').classList.toggle('active', i === activeIdx);
      d.querySelector('.dot-label').classList.toggle('active', i === activeIdx);
    });

    if (navLinks) {
      navLinks.querySelectorAll('a[href^="#"]').forEach((a) => {
        const sec = document.querySelector(a.getAttribute('href'));
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        const active = r.top <= window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.45;
        a.classList.toggle('nav-active', active);
      });
    }

    if (rulerMark && rulerWrap) {
      const trackH = rulerWrap.clientHeight - 12;
      rulerMark.style.transform = 'translateY(' + (pct * trackH) + 'px)';
    }
    if (rulerLabel) rulerLabel.textContent = 'RL ' + (pct * (max / 100)).toFixed(1) + ' m';

    if (topBtn) topBtn.classList.toggle('visible', activeIdx >= 2);
    if (topGear) topGear.style.transform = 'rotate(' + (y * 0.2) + 'deg)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------------------------------------------------------------
   * Reveal-on-scroll (deck fade/rise, staggered children) + crane card +
   * titleblock.
   * ------------------------------------------------------------------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('revealed');
      Array.from(el.children).forEach((c, i) => {
        c.style.transitionDelay = (i * 130) + 'ms';
        setTimeout(() => { c.style.transitionDelay = '0ms'; }, i * 130 + 950);
      });
      revealIO.unobserve(el);
    });
  }, { threshold: 0.18 });
  document.querySelectorAll('.deck.reveal').forEach((el) => revealIO.observe(el));

  const craneCard = document.getElementById('craneCard');
  const titleblock = document.getElementById('titleblock');
  const contactIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      if (craneCard) craneCard.classList.add('revealed');
      if (titleblock) titleblock.classList.add('revealed');
      contactIO.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  const contactDeck = document.querySelector('[data-deck="Contact"]');
  if (contactDeck) contactIO.observe(contactDeck);

  /* ---------------------------------------------------------------------
   * Count-up numbers
   * ------------------------------------------------------------------- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      countIO.unobserve(el);
      const target = parseFloat(el.dataset.count);
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1200);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));

  /* ---------------------------------------------------------------------
   * Magnetic tilt on Working Adelaide cards (pointer only)
   * ------------------------------------------------------------------- */
  const isTouch = matchMedia('(pointer: coarse)').matches;
  if (!isTouch) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateX(' + (-y * 3) + 'deg) rotateY(' + (x * 4) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', () => { el.style.transform = 'none'; });
    });
  }

  /* ---------------------------------------------------------------------
   * Respect reduced-motion: drop the load-in animations and scroll-tied
   * gear/rope motion for users who asked for it.
   * ------------------------------------------------------------------- */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('scroll-behavior', 'auto');
    document.querySelectorAll('.fade-up, .fade-up-1, .fade-up-2').forEach((el) => { el.style.animation = 'none'; });
    document.querySelector('.nav').style.animation = 'none';
  }
})();
