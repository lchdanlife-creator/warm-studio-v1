document.addEventListener('DOMContentLoaded', () => {
  const C = BRAND;

  // ── SEO ───────────────────────────────────────
  document.title = C.seo.title;
  document.querySelector('meta[name="description"]')
    ?.setAttribute('content', C.seo.description);
  document.querySelector('meta[property="og:title"]')
    ?.setAttribute('content', C.seo.title);
  document.querySelector('meta[property="og:description"]')
    ?.setAttribute('content', C.seo.description);

  // ── Nav ───────────────────────────────────────
  setText('nav-logo', C.brand.name);

  // ── Hero ──────────────────────────────────────
  setText('hero-line1', C.hero.line1);
  setText('hero-line2', C.hero.line2);
  setText('hero-desc',  C.hero.description);
  setText('hero-cta',   C.hero.cta);

  // ── Intro ─────────────────────────────────────
  setText('intro-label',   C.intro.label);
  setText('intro-heading', C.intro.heading);
  setText('intro-body',    C.intro.body);

  // ── Services ──────────────────────────────────
  setText('svc-label',   C.services.label);
  setText('svc-heading', C.services.heading);

  const svcList = document.getElementById('svc-list');
  C.services.items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'svc__item';
    li.innerHTML = `
      <span class="svc__number">${item.number}</span>
      <h3 class="svc__title">${item.title}</h3>
      <p class="svc__desc">${item.description}</p>
    `;
    svcList.appendChild(li);
  });

  // ── Philosophy ────────────────────────────────
  setText('phil-label',  C.philosophy.label);
  setText('phil-quote',  C.philosophy.quote);
  setText('phil-author', C.philosophy.quoteAuthor);
  setText('phil-body',   C.philosophy.body);

  // ── Work ──────────────────────────────────────
  setText('work-label',   C.work.label);
  setText('work-heading', C.work.heading);

  const workList = document.getElementById('work-list');
  C.work.items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'work__item';
    li.innerHTML = `
      <div class="work__item-img">
        <div class="work__item-img-inner">
          <span class="work__item-img-ph">Image</span>
        </div>
      </div>
      <div class="work__item-meta">
        <div class="work__item-info">
          <h3 class="work__item-title">${item.title}</h3>
          <p class="work__item-cat">${item.category}</p>
        </div>
        <span class="work__item-year">${item.year}</span>
      </div>
    `;
    workList.appendChild(li);
  });

  // ── Contact ───────────────────────────────────
  setText('contact-label',   C.contact.label);
  setText('contact-line1',   C.contact.line1);
  setText('contact-accent',  C.contact.lineAccent);
  setText('contact-desc',    C.contact.description);
  setText('contact-cta',     C.contact.cta);
  setText('contact-alt-text', C.contact.ctaAlt + ' ');

  const emailLink = document.getElementById('contact-email-link');
  if (emailLink) {
    emailLink.textContent = C.brand.email;
    emailLink.href = `mailto:${C.brand.email}`;
  }

  // ── Footer ────────────────────────────────────
  setText('footer-logo', C.brand.name);
  setText('footer-copy', C.footer.copyright);


  // ── Nav: scroll effect ────────────────────────
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  // ── Nav: mobile menu ──────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');

  hamburger?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  mobileNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-label', 'Open menu');
    });
  });


  // ── Scroll reveal ─────────────────────────────
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


  // ── Contact form ──────────────────────────────
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('contact-success');
  const submitBtn = document.getElementById('contact-cta');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    try {
      // [CONNECT ENDPOINT HERE]
      // Formspree 예시:
      // const res = await fetch('https://formspree.io/f/YOUR_ID', {
      //   method: 'POST',
      //   body: new FormData(form),
      //   headers: { Accept: 'application/json' },
      // });
      // if (!res.ok) throw new Error('failed');

      await new Promise(r => setTimeout(r, 800)); // 개발용 딜레이 — 배포 시 제거

      form.style.display = 'none';
      success.hidden = false;
    } catch {
      submitBtn.textContent = C.contact.cta;
      submitBtn.disabled = false;
      alert('Something went wrong. Please try again or email us directly.');
    }
  });


  // ── Utility ───────────────────────────────────
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
});
