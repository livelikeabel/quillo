// Beta sign-up: checks the email in the page only. There is no backend yet,
// so nothing is sent or stored — wire the submit to a real endpoint before launch.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('join-form');
  if (!form) return;
  const input = form.querySelector('#email');
  const msg = form.querySelector('#email-msg');

  const show = (text, kind) => {
    msg.textContent = text;
    msg.className = 'field-msg' + (kind ? ' is-' + kind : '');
  };

  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true' && input.validity.valid) {
      input.removeAttribute('aria-invalid');
      show('');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      input.setAttribute('aria-invalid', 'true');
      show('Enter your email to join the beta.', 'error');
      input.focus();
      return;
    }
    if (!input.validity.valid) {
      input.setAttribute('aria-invalid', 'true');
      show('That email looks incomplete. Check it and try again.', 'error');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    show('Thanks — you’re on the list for the beta, which opens on 3 March.', 'ok');
    form.reset();
  });
});
