(() => {
  // Single subtle hero entrance when reduced motion is not requested
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.body.classList.add('has-anim');
  }

  // Graceful fallback if any project screenshot fails to load
  document.querySelectorAll('[data-shot-slot]').forEach((slot) => {
    const img = slot.querySelector('.shot-img');
    if (!img) return;

    const markLoaded = () => {
      if (img.naturalWidth > 0) slot.classList.add('has-shot');
    };
    const markMissing = () => {
      slot.classList.remove('has-shot');
    };

    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
      markMissing();
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markMissing, { once: true });
    }
  });

  // Deterministic scroll-position spy for sticky nav links
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let lockedUntil = 0;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = Boolean(id) && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const updateActiveNav = () => {
    if (sections.length === 0 || Date.now() < lockedUntil) return;

    const headerHeight = header ? header.getBoundingClientRect().height : 64;
    const triggerY = headerHeight + Math.min(140, Math.round(window.innerHeight * 0.2));
    const lastSection = sections[sections.length - 1];

    // Highlight Contact when near bottom of page or Contact is comfortably in view
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
    if (atBottom || lastSection.getBoundingClientRect().top <= window.innerHeight * 0.55) {
      setActive(lastSection.id);
      return;
    }

    // Clear highlight while still in Hero above About
    if (sections[0].getBoundingClientRect().top > triggerY) {
      setActive('');
      return;
    }

    let currentId = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= triggerY) {
        currentId = section.id;
      }
    }
    setActive(currentId);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActiveNav();
      ticking = false;
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href')?.slice(1) || '';
      lockedUntil = Date.now() + 750;
      setActive(targetId);
    });
  });

  // Unlock immediately if user manually scrolls
  const clearLock = () => {
    lockedUntil = 0;
  };
  window.addEventListener('wheel', clearLock, { passive: true });
  window.addEventListener('touchstart', clearLock, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('hashchange', updateActiveNav);
  updateActiveNav();
})();
