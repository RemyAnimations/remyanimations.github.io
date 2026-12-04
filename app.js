"use strict";
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    const close = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    document.addEventListener('click', event => { if (!nav.contains(event.target) && !toggle.contains(event.target)) close(); });
  }
  const form = document.querySelector('#devis-form');
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const villes = {amboise:'Amboise','chateau-renault':'Château-Renault',blois:'Blois'};
  const source = params.get('origine');
  const ville = Object.hasOwn(villes, source) ? villes[source] : '';
  const preset = params.get('prestation');
  const values = {mariage:'Mariage',anniversaire:'Anniversaire',soiree:'Soirée dansante',animation:'Animation / option'};
  if (Object.hasOwn(values, preset)) form.elements.prestation.value = values[preset];
  const feedback = document.getElementById('form-feedback');
  const button = form.querySelector('button[type="submit"]');
  let pending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    if (!form.elements.nom.value.trim() || !form.elements.lieu.value.trim()) {
      feedback.textContent = 'Indiquez votre nom et la commune de votre événement.';
      feedback.focus();
      return;
    }
    const data = new FormData(form);
    data.set('_subject', 'Rémy Animations : demande de devis');
    if (ville) data.set('Origine', 'Écran Pub-locales : ' + ville);
    pending = true;
    button.disabled = true;
    feedback.textContent = 'Envoi en cours…';
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: {Accept:'application/json'}, body: data,
        signal: AbortSignal.timeout(15000)
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Rejected');
      form.reset();
      feedback.textContent = 'Merci ! Votre demande a bien été transmise. Je vous répondrai par e-mail.';
    } catch {
      feedback.textContent = 'L’envoi n’a pas pu être confirmé. Vos informations restent à l’écran. Vous pouvez nous contacter par e-mail ou réessayer.';
    } finally {
      feedback.focus();
      button.disabled = false;
      pending = false;
    }
  });
})();
