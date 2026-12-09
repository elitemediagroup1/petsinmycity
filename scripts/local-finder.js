'use strict';

const categories = {
  veterinarian: 'Veterinarians',
  grooming: 'Grooming',
  boarding: 'Boarding',
  training: 'Dog training',
};

function finder(category, heading, zip = '') {
  const options = Object.entries(categories).map(([value, label]) =>
    '<option value="' + value + '"' + (value === category ? ' selected' : '') + '>' + label + '</option>').join('');
  return '<section class="geo-section local-finder"><h2>' + heading + '</h2>' +
    '<form id="local-search-form" class="local-search-form" novalidate>' +
    '<label for="zip-search-input">US ZIP code</label><input id="zip-search-input" placeholder="Enter your ZIP code" inputmode="numeric" maxlength="5" value="' + zip + '">' +
    '<label for="zip-search-category">Pet service</label><select id="zip-search-category">' + options + '</select>' +
    '<button class="geo-button" id="zip-search-btn" type="submit">Find local services</button></form>' +
    '<p>Google provides these listings. Confirm hours and services directly.</p><div id="zip-search-results" role="status" aria-live="polite"></div>' +
    '<p><a href="/states/">Browse state and city guides</a> · <a href="/ocean-county/">Ocean County &amp; LBI pet guide</a></p></section>';
}

module.exports = { finder };
