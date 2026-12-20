(() => {
  // Single subtle hero entrance when reduced motion is not requested
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.body.classList.add('has-anim');
  }

  // Load real project screenshots listed in assets/projects/manifest.json without console 404s
  const slots = Array.from(document.querySelectorAll('[data-shot-slot]'));
  if (slots.length > 0) {
    fetch('assets/projects/manifest.json')
      .then((res) => (res.ok ? res.json() : { available: [] }))
      .then((data) => {
        const available = new Set(Array.isArray(data?.available) ? data.available : []);
        slots.forEach((slot) => {
          const img = slot.querySelector('.shot-img');
          const src = img?.dataset.src;
          if (!img || !src) return;

          const fileName = src.split('/').pop();
          if (!available.has(src) && !available.has(fileName)) return;

          img.addEventListener(
            'load',
            () => {
              if (img.naturalWidth > 0) slot.classList.add('has-shot');
            },
            { once: true }
          );
          img.addEventListener(
            'error',
            () => {
              slot.classList.remove('has-shot');
            },
            { once: true }
          );
          img.src = src;
        });
      })
      .catch(() => {
        // Fallback stays visible if manifest cannot be read (e.g. file:// protocol)
      });
  }

  // Active section state in sticky nav
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible && visible.target.id) {
          setActive(visible.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0.1, 0.25, 0.5]
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
