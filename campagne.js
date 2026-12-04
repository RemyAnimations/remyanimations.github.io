'use strict';
const v = new URLSearchParams(location.search).get('utm_content');
const accepted = new Set(['amboise','chateau-renault','blois']);
if (accepted.has(v)) document.getElementById('campagne-devis').href = 'contact.html?origine=' + v;
