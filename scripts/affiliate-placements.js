'use strict';

const offers = {
  trupanion: ['Trupanion', 'Get a Trupanion quote', 'https://trupanion.avo2.net/c/7331487/659116/8654'],
  dutch: ['Dutch Vet', 'See Dutch Vet plans', 'https://dutchpetinc.pxf.io/c/7331487/3958834/49634'],
  embark: ['Embark', 'Compare Embark DNA tests', 'https://embarkvet.sjv.io/c/7331487/3046831/26178'],
  chewy: ['Chewy', 'Shop Chewy', 'https://chewy.sjv.io/c/7331487/3151331/32975'],
};

const placements = {
  '/': ['Find the right option for your pet', 'Explore pet insurance quotes, virtual vet plans, dog DNA tests, and everyday supplies.', ['trupanion', 'dutch', 'embark', 'chewy']],
  '/cities/seattle/': ['What should Seattle pet owners check before buying pet insurance?', 'Get a quote using your Seattle ZIP code and compare the deductible, waiting periods, exclusions, and reimbursement terms. Read our pet insurance guide before choosing a policy.', ['trupanion', 'dutch', 'chewy']],
  '/pet-insurance/': ['How do I get a Trupanion quote?', 'Start with your pet’s details and ZIP code. Review the actual quote, waiting periods, exclusions, and deductible before enrolling. A quote is separate from coverage approval.', ['trupanion']],
  '/online-vet/': ['When is an online vet visit useful?', 'For a non-emergency question, compare visit availability, subscription terms, and services in your state. Use local emergency care for urgent symptoms.', ['dutch']],
  '/find-a-vet/': ['Need help with a routine question from home?', 'Check whether Dutch Vet offers a virtual visit in your state. For urgent or in-person care, use the local search above.', ['dutch']],
  '/dna-testing/': ['Which dog DNA test should I choose?', 'Start with breed identification if you want to understand ancestry. Compare health-screening options if you want additional genetic information to discuss with your veterinarian.', ['embark']],
  '/supplies/': ['What supplies should I buy first?', 'Start with food, bowls, identification, and a secure leash or carrier. Match equipment to your pet’s size and buy refills once you know what works.', ['chewy']],
  '/adoption/': ['Prepare for your new pet’s first week', 'Check the shelter’s feeding and equipment recommendations before stocking up on essentials.', ['chewy']],
  '/dog-care/': ['Shop for everyday dog care', 'Compare supplies that fit your dog’s size, routine, and activity.', ['chewy']],
  '/grooming/': ['Find at-home grooming supplies', 'Compare grooming brushes and tools for your pet’s coat and size.', ['chewy']],
  '/pet-emergency-planner/': ['Build your pet emergency kit', 'After you complete the checklist, fill any gaps in your carrier, identification, or other supplies.', ['chewy']],
  '/tools/breed-matcher/': ['Curious about the breed mix of a dog you already have?', 'A DNA test can help you explore ancestry. Use the breed matcher above to compare traits when choosing a dog.', ['embark']],
  '/tools/calorie-calculator/': ['Compare food and serving information', 'Use the food’s own calorie label and your veterinarian’s guidance when choosing a feeding plan.', ['chewy']],
};

function renderPlacement(route) {
  const local = route.startsWith('/cities/') || route.startsWith('/states/');
  const placement = placements[route] || (local && ['Plan for everyday pet care', 'For ongoing costs, routine questions, and supplies, compare these nationwide options. Check availability and terms for your location.', ['trupanion', 'dutch', 'chewy']]);
  if (!placement) return '';
  const [heading, answer, brands] = placement;
  const buttons = brands.map(brand => {
    const [name, label, url] = offers[brand];
    const tracking = route === '/' ? 'home' : route.slice(1, -1).replaceAll('/', '-');
    const href = new URL(url);
    href.searchParams.set('subId1', tracking);
    return '<a class="affiliate-button" href="' + href.href + '" rel="sponsored noopener" data-affiliate-brand="' + name + '">' + label + '</a>';
  }).join('');
  const guide = route === '/cities/seattle/' ? '<p><a href="/pet-insurance/">Compare pet insurance terms</a></p>' : '';
  return '<section class="affiliate-offers" aria-labelledby="affiliate-heading"><h2 id="affiliate-heading">' + heading + '</h2><p>' + answer + '</p>' + guide + '<p class="affiliate-disclosure">PetsInMyCity may earn a commission if you use these links.</p><div class="affiliate-actions">' + buttons + '</div></section>';
}

module.exports = { renderPlacement };
