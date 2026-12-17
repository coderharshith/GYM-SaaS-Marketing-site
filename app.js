(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themeButton = $('#theme-toggle');
  const menuButton = $('#mobile-menu-toggle');
  const nav = $('#main-nav');

  const closingModel = $('.closing-model');
  if (closingModel) {
    const hostedModelSource = closingModel.dataset.modelSrc;
    const setModelSource = (source) => {
      if (source) closingModel.setAttribute('src', source);
    };
    if (location.protocol === 'file:') {
      const embeddedModelScript = document.createElement('script');
      embeddedModelScript.src = 'assets/togym-dumbbell-data.js';
      embeddedModelScript.onload = () => setModelSource(window.TOGYM_DUMBBELL_DATA_URL || hostedModelSource);
      embeddedModelScript.onerror = () => setModelSource(hostedModelSource);
      document.head.append(embeddedModelScript);
    } else {
      setModelSource(hostedModelSource);
    }
  }

  function setTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = next;
    body.dataset.theme = next;
    themeButton?.setAttribute('aria-label', `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`);
    const label = $('.theme-label');
    if (label) label.textContent = next === 'dark' ? 'Light' : 'Dark';
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = next === 'dark' ? '#09090c' : '#f5f3f7';
    try { localStorage.setItem('togym-theme', next); } catch (_) { /* Keep this session usable without storage. */ }
  }
  let initialTheme = 'dark';
  try { initialTheme = localStorage.getItem('togym-theme') || 'dark'; } catch (_) { /* Dark is the default. */ }
  setTheme(initialTheme);
  themeButton?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  function closeMenu() {
    nav?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  }
  menuButton?.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('is-open', opening);
  });
  $$('#main-nav a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', (event) => {
    if (nav?.classList.contains('is-open') && !nav.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => { if (innerWidth > 760) closeMenu(); }, { passive: true });

  let scrollStateFrame = 0;
  const updateHeaderScrollState = () => {
    if (scrollStateFrame) return;
    scrollStateFrame = requestAnimationFrame(() => {
      body.classList.toggle('is-scrolling', window.scrollY > 12);
      scrollStateFrame = 0;
    });
  };
  updateHeaderScrollState();
  window.addEventListener('scroll', updateHeaderScrollState, { passive: true });

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const gsapReady = Boolean(window.gsap && window.ScrollTrigger);
  if (gsapReady && !reduceMotion.matches) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    body.classList.add('gsap-ready', 'story-enhanced');

    const heroIntro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroIntro.from('.hero-copy .eyebrow', { y: 12, autoAlpha: 0, duration: .42 })
      .from('.hero h1', { y: 34, autoAlpha: 0, duration: .72 }, '-=.18')
      .from('.hero-lede, .hero-actions, .hero-meta', { y: 16, autoAlpha: 0, duration: .46, stagger: .1 }, '-=.3')
      .from('.athlete-photo', { x: 24, autoAlpha: 0, duration: .85 }, '-=.55');

    gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .2 } });
    gsap.utils.toArray('.gsap-reveal').forEach((element) => {
      gsap.fromTo(element, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .65, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: element, start: 'top 89%', once: true } });
    });

    gsap.to('.athlete-photo', { yPercent: 2.6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 } });

    const storySteps = $$('.story-step');
    const storyValues = {
      members: { label: 'MEMBERSHIP OVERVIEW', callout: 'MEMBERS', value: '248', detail: 'Active members · example workspace', count: '01 / 03', progress: '33.333%' },
      operations: { label: 'DAILY OPERATIONS', callout: 'CHECK-INS', value: '312', detail: 'Visits today · example workspace', count: '02 / 03', progress: '66.666%' },
      insights: { label: 'BUSINESS VIEW', callout: 'REVENUE', value: '₹1.28L', detail: 'Collections · example workspace', count: '03 / 03', progress: '100%' }
    };
    function activateStory(step) {
      const key = step?.dataset.story;
      const data = storyValues[key];
      if (!data) return;
      storySteps.forEach((item) => {
        const active = item === step;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
      const stage = $('#story-stage');
      const stageLabel = $('#story-stage-label');
      const callout = $('#story-callout');
      const status = $('#story-status');
      const count = $('#story-count');
      const progress = $('#story-progress');
      gsap.to(callout, { y: 5, autoAlpha: .55, duration: .14, onComplete: () => {
        stage?.setAttribute('data-story', key);
        if (stageLabel) stageLabel.textContent = data.label;
        $('#story-callout-label').textContent = data.callout;
        $('#story-callout-value').textContent = data.value;
        $('#story-callout-detail').textContent = data.detail;
        if (status) status.textContent = data.label;
        if (count) count.textContent = data.count;
        if (progress) progress.style.width = data.progress;
        gsap.to(callout, { y: 0, autoAlpha: 1, duration: .28, ease: 'power2.out' });
      }});
    }
    storySteps.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 53%',
        end: 'bottom 47%',
        onEnter: () => activateStory(step),
        onEnterBack: () => activateStory(step)
      });
    });
    gsap.to('.story-screen > img', { scale: 1.018, ease: 'none', scrollTrigger: { trigger: '.product-story', start: 'top bottom', end: 'bottom top', scrub: 1.15 } });
    ScrollTrigger.refresh();
  }

  reduceMotion.addEventListener?.('change', () => {
    if (reduceMotion.matches && gsapReady) {
      window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      window.gsap.killTweensOf('*');
      body.classList.remove('gsap-ready', 'story-enhanced');
      window.gsap.set('.gsap-reveal,.hero-copy > *, .athlete-photo', { clearProps: 'all' });
      $$('.story-step').forEach((step) => step.classList.add('is-active'));
    }
  });
})();
