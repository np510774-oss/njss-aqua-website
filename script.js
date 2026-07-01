(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const statusEl = document.getElementById('formStatus');
  const form = document.getElementById('quoteForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      // This is a frontend-only demo submit. Replace with your backend/WhatsApp endpoint if needed.
      if (statusEl) {
        statusEl.textContent = 'Sending request...';
      }

      setTimeout(() => {
        const name = payload.name || 'there';
        if (statusEl) {
          statusEl.textContent = `Thanks, ${name}! Your request has been captured. We will contact you soon.`;
        }
        form.reset();
      }, 650);
    });
  }

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (toggle && mobileMenu) {
    const setExpanded = (v) => {
      toggle.setAttribute('aria-expanded', String(v));
      mobileMenu.hidden = !v;
    };

    setExpanded(false);

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      setExpanded(!expanded);
    });

    mobileMenu.addEventListener('click', (e) => {
      const target = e.target;
      if (target && target.tagName === 'A') setExpanded(false);
    });
  }
})();

