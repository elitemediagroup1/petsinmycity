'use strict';

const categories = {
  veterinarian: 'Veterinarians',
  'emergency-veterinarian': 'Emergency veterinary care',
  shelter: 'Animal shelters',
  grooming: 'Grooming',
  boarding: 'Boarding',
  training: 'Dog training',
};

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function finder(category, heading, zip = '', locality = '', optionsConfig = {}) {
  const city = locality.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const canSearchCity = /^[A-Za-z][A-Za-z .'-]{0,47}[A-Za-z.], [A-Z]{2}$/.test(city);
  const local = Boolean(locality);
  const options = Object.entries(categories).filter(([value]) => !optionsConfig.categories || optionsConfig.categories.includes(value)).map(([value, label]) =>
    '<option value="' + value + '"' + (value === category ? ' selected' : '') + '>' + label + '</option>').join('');
  return '<section class="geo-section local-finder" id="local-care"><h2>' + escape(heading) + '</h2>' +
    '<form id="local-search-form" class="local-search-form" novalidate' +
    (local ? ' data-local-city="' + escape(canSearchCity ? city : '') + '"' : '') + '>' +
    '<label for="zip-search-input">' + (canSearchCity ? 'ZIP code (optional)' : 'US ZIP code') + '</label><input id="zip-search-input" placeholder="Enter your ZIP code" inputmode="numeric" maxlength="5" value="' + escape(zip) + '">' +
    '<label for="zip-search-category">Pet service</label><select id="zip-search-category">' + options + '</select>' +
    '<button class="geo-button" id="zip-search-btn" type="submit">' + (category === 'shelter' ? 'Find shelters and rescues' : category === 'veterinarian' && optionsConfig.categories ? 'Find veterinary clinics' : 'Find local services') + '</button></form>' +
    (local ? '<p>Choose a service to see listings here' +
      (canSearchCity ? '. Enter a ZIP code to search closer to a specific address.' : '. Enter the local ZIP code to narrow your search.') +
      ' For urgent care, contact a veterinarian promptly and call ahead to confirm availability.</p>' : '') +
    '<p>Confirm hours and services directly with the provider.</p><div id="zip-search-results" role="status" aria-live="polite"></div>' +
    '<p><a href="/states/">Browse state and city guides</a></p></section>';
}

module.exports = { finder };
