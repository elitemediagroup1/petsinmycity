'use strict';

const { offerLink } = require('./affiliate-placements');

const markets = {
  Seattle: {
    state: 'WA', zip: '98119', phone: '5648884898', address: '1827 15th Avenue West',
    clinic: 'https://www.veg.com/locations/washington/seattle',
    routine: ['Interbay Veterinary Care Center', '3040 16th Avenue West', '98119', '2062821961', 'https://www.interbayvet.com/contact'],
    shelter: 'Seattle Animal Shelter', adoption: 'https://www.seattle.gov/animal-shelter/find-an-animal/adopt',
  },
  Houston: {
    state: 'TX', zip: '77007', phone: '3463556444', address: '2785 Katy Freeway',
    clinic: 'https://www.veg.com/locations/texas/houston',
    routine: ['Heights Veterinary Clinic Northwest', '4107 Sherwood Lane', '77092', '8329822365', 'https://heightsvet.com/new-clients/'],
    shelter: 'Houston BARC', adoption: 'https://www.houstontx.gov/barc/adopt-a-pet',
  },
  Phoenix: {
    state: 'AZ', zip: '85016', phone: '6026710331', address: '2196 East Camelback Road',
    clinic: 'https://www.veg.com/locations/arizona/phoenix',
    routine: ['Camelback Animal Clinic', '1025 E Camelback Road', '85014', '6025954020', 'https://www.camelbackanimalcenterphoenix.com/contact'],
    shelter: 'Maricopa County Animal Care & Control', adoption: 'https://www.maricopa.gov/5268/Animal-Care-and-Control/Arizona',
  },
};

const cityLinks = (link, anchor) => Object.keys(markets).map(city =>
  link('/cities/' + city.toLowerCase() + '/#' + anchor, city)).join(' · ');

function insurance(link) {
  const trupanion = 'https://www.trupanion.com/en-us/pet-insurance-faq/article/what-trupanion-does-not-cover';
  const deductible = 'https://www.trupanion.com/pet-insurance-faq/article/deductibles';
  const pumpkin = 'https://www.pumpkin.care/';
  return `<section class="geo-section" id="compare-plans"><h2>Compare pet insurance coverage side by side</h2>
    <p>Get quotes for the same pet and ZIP code. Compare which costs qualify, how often you pay the deductible, and how much you could owe at the clinic. State-specific policy documents control coverage.</p>
    <p class="geo-note">PetsInMyCity may earn a commission through the Trupanion link.</p>
    <div class="insurance-comparison" role="region" aria-label="Pet insurance comparison" tabindex="0">
    <table><caption>U.S. coverage comparison · Carrier sources checked December 10, 2026</caption>
    <thead><tr><th scope="col">What to compare</th><th scope="col">Trupanion</th><th scope="col">Pumpkin</th></tr></thead>
    <tbody><tr><th scope="row">Deductible</th><td>Lifetime per condition on plans with a deductible. ${link(deductible, 'Deductible details')}</td><td>Annual deductible. ${link('https://www.pumpkin.care/faqs', 'Deductible details')}</td></tr>
    <tr><th scope="row">Exam fees</th><td>Exam fees are excluded. ${link(trupanion, 'Coverage exclusions')}</td><td>Eligible accident and illness exam fees are covered. Check your state policy.</td></tr>
    <tr><th scope="row">Before buying</th><td>Ask if your clinic can use direct payment and confirm applicable waiting periods.</td><td>Confirm reimbursement, annual limit, waiting periods and exclusions on your quote.</td></tr>
    <tr><th scope="row">Quote or policy</th><td>${offerLink('trupanion', 'pet-insurance-comparison', 'geo-button')}</td><td>${link(pumpkin, 'See Pumpkin plans and terms')}</td></tr></tbody></table></div>
    <h3>How much would you pay on a $1,000 vet bill?</h3>
    <p>If $900 is eligible, $200 of deductible remains, and the plan reimburses 80% after the deductible, the illustrative reimbursement is $560. You would pay $440 before any premium. The contract can calculate payment differently.</p>
    <p>${link('/tools/vet-cost-estimator/', 'Estimate a vet visit')} · ${link('/find-a-vet/', 'Find a local clinic')}</p>
    <h3>Does pet insurance cover pre-existing conditions?</h3>
    <p>Coverage depends on the contract’s definition and exclusions. Ask how the insurer treats symptoms before enrollment or during a waiting period, and ask whether the policy makes an exception for a resolved condition.</p>
    <p>Looking for local care resources? ${cityLinks(link, 'local-care')}</p></section>`;
}

function cityContacts(city, esc, link) {
  const market = markets[city];
  if (!market) return '';
  const phone = market.phone.replace(/^(...)(...)(....)$/, '$1-$2-$3');
  const [routineName, routineAddress, routineZip, routinePhone, routineUrl] = market.routine;
  return `<section class="geo-section" id="vet-contacts"><h2>Routine veterinary care in ${esc(city)}</h2>
    <ul class="geo-resources"><li><h3>${link(routineUrl, routineName)}</h3><p>${esc(routineAddress)}, ${esc(city)}, ${market.state} ${routineZip}.</p>
    <a href="tel:+1${routinePhone}" data-local-action="call" data-category="veterinarian">Call ${routinePhone.replace(/^(...)(...)(....)$/, '$1-$2-$3')}</a></li></ul>
    <p>Ask the practice about hours, appointments and services. ${link('/tools/vet-cost-estimator/', 'Estimate visit costs')}</p></section>
    <section class="geo-section" id="emergency-vets"><h2>Emergency veterinary care in ${esc(city)}</h2>
    <ul class="geo-resources"><li><h3>${link(market.clinic, 'VEG ER for Pets')}</h3>
    <p>${esc(market.address)}, ${esc(city)}, ${market.state} ${market.zip} · Provider lists 24/7 emergency care.</p>
    <a href="tel:+1${market.phone}" data-local-action="call" data-category="emergency-veterinarian">Call ${phone}</a></li></ul>
    <p class="geo-note">Clinic details checked December 10, 2026. Call to confirm current availability.</p></section>
    <section class="geo-section" id="local-adoption"><h2>Find adoptable pets in ${esc(city)}</h2>
    <p>${link(market.adoption, market.shelter)} publishes availability and adoption instructions. Check the animal’s listing before traveling. For more nearby shelters, use the finder above.</p></section>`;
}

module.exports = { insurance, cityContacts, cityLinks, markets };
