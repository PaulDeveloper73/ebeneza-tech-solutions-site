(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Mobile navigation and dropdowns
  const menuToggle = $('[data-menu-toggle]');
  const mainNav = $('[data-main-nav]');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      menuToggle.innerHTML = isOpen ? '&times;' : '&#9776;';
    });
  }

  $$('[data-dropdown-toggle]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const item = trigger.closest('.nav-item');
      const willOpen = !item.classList.contains('open');
      $$('.nav-item.open').forEach((openItem) => openItem.classList.remove('open'));
      item.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-item')) {
      $$('.nav-item.open').forEach((item) => item.classList.remove('open'));
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      $$('.nav-item.open').forEach((item) => item.classList.remove('open'));
      mainNav?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
  });
  $$('[data-main-nav] a').forEach((link) => link.addEventListener('click', () => {
    if (window.innerWidth <= 850 && !link.hasAttribute('data-dropdown-toggle')) {
      mainNav?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      if (menuToggle) menuToggle.innerHTML = '&#9776;';
    }
  }));

  // FAQ accordion
  $$('.faq-question').forEach((button) => button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  }));

  // Form submissions are routed to the company's WhatsApp number.
  // This makes a static HTML deployment usable without pretending a backend exists.
  const whatsappNumber = '256774185964';
  const toWhatsApp = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  $$('[data-whatsapp-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const heading = form.dataset.messageTitle || 'New enquiry from Ebeneza Tech Solutions website';
      const lines = [heading, ''];
      for (const [key, value] of data.entries()) {
        const cleanValue = String(value).trim();
        if (cleanValue) lines.push(`${key.replace(/[_-]/g, ' ')}: ${cleanValue}`);
      }
      const message = lines.join('\n');
      const status = $('[data-form-status]', form);
      if (status) {
        status.textContent = 'Your message is ready. WhatsApp will open so you can review and send it to Ebeneza Tech Solutions Ltd.';
        status.classList.add('show');
      }
      window.open(toWhatsApp(message), '_blank', 'noopener,noreferrer');
    });
  });

  // Newsletter UI is front-end only until a mailing-list provider is connected.
  $$('[data-newsletter-form]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = $('[data-form-status]', form);
    if (status) {
      status.textContent = 'Thanks for your interest. Newsletter subscriptions will be enabled when the mailing-list service is connected.';
      status.classList.add('show');
    }
    form.reset();
  }));

  // Lightweight project brief helper: captures scope and sends the brief to WhatsApp.
  const estimator = $('[data-project-estimator]');
  if (estimator) {
    estimator.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!estimator.reportValidity()) return;
      const data = new FormData(estimator);
      const lines = ['Project brief request — Ebeneza Tech Solutions Ltd', ''];
      for (const [key, value] of data.entries()) lines.push(`${key.replace(/[_-]/g, ' ')}: ${value}`);
      lines.push('', 'Please review these requirements and provide a tailored quotation.');
      const result = $('[data-estimator-result]');
      if (result) {
        result.hidden = false;
        result.classList.add('show');
        result.innerHTML = '<strong>Your project brief is ready.</strong><br>We will open WhatsApp with your selected requirements so you can send them for a tailored quotation. This is not an automated price quote.';
      }
      window.open(toWhatsApp(lines.join('\n')), '_blank', 'noopener,noreferrer');
    });
  }

  // Prefill enquiry form fields from package/service links and prevent past consultation dates.
  const params = new URLSearchParams(window.location.search);
  const serviceField = $('#contact-service');
  const messageField = $('#contact-message');
  if (serviceField && params.has('service')) {
    const requestedService = params.get('service');
    const matchingOption = [...serviceField.options].find(option => option.text.toLowerCase() === requestedService.toLowerCase());
    if (matchingOption) serviceField.value = matchingOption.value;
    else if (requestedService) {
      const option = [...serviceField.options].find(item => item.text.toLowerCase().includes(requestedService.toLowerCase()));
      if (option) serviceField.value = option.value;
    }
  }
  if (messageField && (params.has('package') || params.has('type') || params.has('industry'))) {
    const details = [
      params.has('package') ? `Package of interest: ${params.get('package')}` : '',
      params.has('type') ? `Enquiry type: ${params.get('type')}` : '',
      params.has('industry') ? `Industry: ${params.get('industry')}` : ''
    ].filter(Boolean).join('\n');
    if (details) messageField.value = `${details}\n\nPlease contact me to discuss the requirements.`;
  }
  const dateField = $('#meeting-date');
  if (dateField) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateField.min = localToday;
  }

  // Back-to-top control
  const backTop = $('[data-back-top]');
  const updateBackTop = () => backTop?.classList.toggle('show', window.scrollY > 500);
  window.addEventListener('scroll', updateBackTop, { passive: true });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Automatically mark current navigation item using page metadata.
  const currentPage = document.body.dataset.page;
  if (currentPage) {
    $$('[data-page-link]').forEach((link) => {
      if (link.dataset.pageLink === currentPage) link.classList.add('active');
    });
  }
})();
