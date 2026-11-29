const menu = document.querySelector('details.mobile-menu');
if (menu instanceof HTMLDetailsElement) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && !menu.contains(event.target))
      menu.open = false;
  });
  window.matchMedia('(min-width: 48rem)').addEventListener('change', () => {
    menu.open = false;
  });
}

// Older browsers still get the same single-expanded service finder.
const choices = [...document.querySelectorAll('details.finder-item')];
for (const choice of choices) {
  choice.addEventListener('toggle', () => {
    if (!(choice instanceof HTMLDetailsElement) || !choice.open) return;
    for (const other of choices)
      if (other !== choice && other instanceof HTMLDetailsElement)
        other.open = false;
  });
}

const form = document.querySelector('#enquiry');
if (form instanceof HTMLFormElement) {
  const service = form.querySelector('select');
  const selected = new URLSearchParams(location.search).get('service');
  if (
    service &&
    selected &&
    [...service.options].some((option) => option.value === selected)
  ) {
    service.value = selected;
    const options = service.closest('details');
    if (options) options.open = true;
  }

  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.form-status');
  let sending = false;
  form.addEventListener('submit', async (event) => {
    if (
      !(submit instanceof HTMLButtonElement) ||
      !(status instanceof HTMLElement)
    )
      return;
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const name = form.elements.namedItem('name');
    const message = form.elements.namedItem('message');
    for (const field of [name, message]) {
      if (
        (field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement) &&
        !field.value.trim()
      ) {
        field.setCustomValidity('Please add a few words here.');
        field.addEventListener('input', () => field.setCustomValidity(''), {
          once: true,
        });
        field.reportValidity();
        return;
      }
    }
    sending = true;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    status.textContent = '';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const payload = Object.fromEntries(new FormData(form));
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!response.ok) {
        status.textContent =
          response.status === 429
            ? 'There have been several attempts. Please try again later or email hello@starvius.co.uk.'
            : 'Your message couldn’t be sent. Your details are still here. Please try again or email hello@starvius.co.uk.';
      } else {
        form.reset();
        status.textContent =
          'Thanks for getting in touch. Your message has been sent to Starvius.';
      }
    } catch {
      status.textContent =
        'We couldn’t confirm delivery. Your details are still here. You can reach us directly at hello@starvius.co.uk.';
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      submit.disabled = false;
      submit.textContent = 'Send my message';
      status.focus();
    }
  });
}

const till = document.querySelector('[data-till]');
if (till) {
  const controls = till.querySelector('.till-actions');
  const sell = till.querySelector('[data-sell]');
  const reset = till.querySelector('[data-reset]');
  const count = till.querySelector('[data-stock]');
  const total = till.querySelector('[data-total]');
  const status = till.querySelector('[data-till-status]');
  if (
    controls instanceof HTMLElement &&
    sell instanceof HTMLButtonElement &&
    reset &&
    count &&
    total &&
    status
  ) {
    let sold = 0;
    controls.hidden = false;
    const draw = () => {
      count.textContent = String(8 - sold);
      total.textContent = new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP',
      }).format(6 * sold);
      sell.disabled = sold >= 8;
    };
    sell.addEventListener('click', () => {
      if (sold >= 8) return;
      sold++;
      draw();
      status.textContent =
        sold === 8
          ? 'Sold out. Reset the demo to start again.'
          : 'Sale recorded. ' + (8 - sold) + ' packs left.';
    });
    reset.addEventListener('click', () => {
      sold = 0;
      draw();
      status.textContent = 'Demo reset. Eight packs on the shelf.';
    });
  }
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
if (
  hero instanceof HTMLElement &&
  window.matchMedia('(pointer: fine)').matches
) {
  hero.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty(
      '--sx',
      (((event.clientX - bounds.left) / bounds.width) * 12 - 6).toFixed(1) +
        'px',
    );
    hero.style.setProperty(
      '--sy',
      (((event.clientY - bounds.top) / bounds.height) * 8 - 4).toFixed(1) +
        'px',
    );
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--sx');
    hero.style.removeProperty('--sy');
  });
}
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const appear = new IntersectionObserver(
    (items) => {
      for (const item of items) {
        if (!item.isIntersecting) continue;
        item.target.classList.add('is-arriving');
        appear.unobserve(item.target);
      }
    },
    { threshold: 0.16 },
  );
  document
    .querySelectorAll('.project-card, .steps li, .section-intro')
    .forEach((item) => appear.observe(item));
}
