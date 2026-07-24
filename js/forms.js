const SHEETS_CONFIG = {
  EMAIL_ENDPOINT: 'https://script.google.com/macros/s/AKfycbzgv2rsoPN2aB2Eu9WZuldNYkVUNquvETA6EEH_ui_Ugze78L_IbPaVF2s5mN-xKxDslg/exec',
  CONTACT_ENDPOINT: 'https://script.google.com/macros/s/AKfycbzgv2rsoPN2aB2Eu9WZuldNYkVUNquvETA6EEH_ui_Ugze78L_IbPaVF2s5mN-xKxDslg/exec',
};

function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

async function submitToSheet(endpoint, payload) {
  if (!endpoint) {
    // DEMO MODE — no live endpoint configured yet.
    await new Promise(res => setTimeout(res, 550));
    return { ok: true, demo: true };
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors', // Apps Script web apps commonly require no-cors from the browser
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  return { ok: true };
}

function showMessage(el, text, kind) {
  el.textContent = text;
  el.classList.remove('ok', 'err');
  el.classList.add('show', kind);
}

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Home page: email collector ---- */
  const emailForm = document.getElementById('email-collector-form');
  if (emailForm) {
    emailForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = emailForm.querySelector('input[name="email"]');
      const msg = emailForm.querySelector('.form-msg');
      const btn = emailForm.querySelector('button');

      if (!isEmailValid(input.value)) {
        showMessage(msg, 'That email address doesn\u2019t look right \u2014 double-check it.', 'err');
        input.focus();
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Sending\u2026';

      try {
        await submitToSheet(SHEETS_CONFIG.EMAIL_ENDPOINT, {
          type: 'newsletter',
          email: input.value.trim(),
          submittedAt: new Date().toISOString(),
        });
        showMessage(msg, 'You\u2019re on the list. Watch your inbox.', 'ok');
        emailForm.reset();
      } catch (err) {
        showMessage(msg, 'Something went wrong. Please try again shortly.', 'err');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Notify me';
      }
    });
  }

  /* ---- Contact page: contact form ---- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]');
      const email = contactForm.querySelector('[name="email"]');
      const phone = contactForm.querySelector('[name="phone"]');
      const message = contactForm.querySelector('[name="message"]');
      const msg = contactForm.querySelector('.form-msg');
      const btn = contactForm.querySelector('button');

      if (!name.value.trim() || !message.value.trim()) {
        showMessage(msg, 'Please add your name and a short message.', 'err');
        return;
      }
      if (!isEmailValid(email.value)) {
        showMessage(msg, 'That email address doesn\u2019t look right \u2014 double-check it.', 'err');
        email.focus();
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Sending\u2026';

      try {
        await submitToSheet(SHEETS_CONFIG.CONTACT_ENDPOINT, {
          type: 'contact',
          name: name.value.trim(),
          email: email.value.trim(),
          phone: phone.value.trim(),
          message: message.value.trim(),
          submittedAt: new Date().toISOString(),
        });
        showMessage(msg, 'Message sent \u2014 we reply within one business day.', 'ok');
        contactForm.reset();
      } catch (err) {
        showMessage(msg, 'Something went wrong. Please try again shortly.', 'err');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send message';
      }
    });
  }
});
