'use strict';
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab, focus = false) { tabs.forEach(item => { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; document.getElementById(item.getAttribute('aria-controls')).hidden = !selected; }); if (focus) tab.focus(); }
tabs.forEach((tab, index) => { tab.addEventListener('click', () => activateTab(tab)); tab.addEventListener('keydown', event => { let next; if (event.key === 'ArrowRight') next = (index + 1) % tabs.length; if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length; if (event.key === 'Home') next = 0; if (event.key === 'End') next = tabs.length - 1; if (next !== undefined) { event.preventDefault(); activateTab(tabs[next], true); } }); });
document.getElementById('year').textContent = new Date().getFullYear();
const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) {
  const nameField = enquiryForm.elements.namedItem('name');
  const messageField = enquiryForm.elements.namedItem('message');
  const status = document.getElementById('form-status');

  enquiryForm.addEventListener('input', event => {
    if (event.target === nameField || event.target === messageField) {
      event.target.setCustomValidity('');
    }
    status.textContent = '';
  });
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameField.value.trim();
    const message = messageField.value.trim();
    nameField.setCustomValidity(name ? '' : 'Enter your name.');
    messageField.setCustomValidity(message ? '' : 'Enter a short message about your enquiry.');
    if (!enquiryForm.reportValidity()) return;

    const data = new FormData(enquiryForm);
    const interest = data.get('interest');
    const email = data.get('email').trim();
    const company = data.get('organisation').trim() || 'Not provided';
    const subject = `${interest} enquiry — ${name}`;
    const body = `Hello Orenthia team,\n\n${message}\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nInterested in: ${interest}\n`;
    status.textContent = 'Email draft requested. Review and send it in your email app. If no app opens, email contact@orenthia.in directly.';
    window.location.href = `mailto:contact@orenthia.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
const privacyDialog = document.getElementById('privacy-dialog');
document.querySelector('.privacy-trigger').addEventListener('click', () => privacyDialog.showModal());
document.querySelector('.dialog-close').addEventListener('click', () => privacyDialog.close());
privacyDialog.addEventListener('click', event => { if (event.target === privacyDialog) { const rect = privacyDialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) privacyDialog.close(); } });
