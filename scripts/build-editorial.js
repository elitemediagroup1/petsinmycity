'use strict';
const fs=require('fs');const path=require('path');
const topics=require('../content/editorial/topics.json').concat(require('../content/editorial/site-pages.json'));
const { insurance, cityLinks } = require('./search-priority-content');
const searchTitles = {
 'pet-insurance': 'Compare Pet Insurance & Get a Quote | PetsInMyCity',
 'online-vet': 'Online Vet Visits: Plans, Availability & What to Expect | PetsInMyCity',
 'adoption': 'Pets for Adoption Near You | Find Local Shelters by ZIP',
 'find-a-vet': 'Find a Vet Near You by ZIP Code | PetsInMyCity',
 'dna-testing': 'Dog DNA Tests: Breed ID vs. Health Screening | PetsInMyCity',
 'supplies': 'Pet Supplies Checklist for Dogs & Cats | PetsInMyCity',
};
function buildTopics({page,write,esc,link,finder,root}){
 const renderCitations=(urls,record)=>urls?.length?'<p class="editorial-citations">'+urls.map(url=>link(url,record.sources.find(s=>s.url===url)?.label||new URL(url).hostname)).join(' · ')+'</p>':'';
 for(const t of topics){
  const route='/'+t.slug+'/';
  const sections=t.sections.map(s=>'<section class="geo-section editorial-topic"><h2>'+esc(s.heading)+'</h2>'+s.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+renderCitations(s.sources,t)+'</section>').join('');
  const questions=t.faqs.length?'<section class="geo-section editorial-topic"><h2>Questions worth asking</h2>'+t.faqs.map(f=>'<details><summary>'+esc(f.question)+'</summary><p>'+esc(f.answer)+'</p>'+renderCitations(f.sources,t)+'</details>').join('')+'</section>':'';
  let localSearch = '';
  if (t.widget === 'partner') {
   localSearch = '<section class="geo-section"><h2>Tell us about your proposal</h2>' + fs.readFileSync(path.join(root, 'content/editorial/partner-form.html'), 'utf8') + '</section>';
  }
  if (t.slug === 'pet-insurance') localSearch = insurance(link);
  if (t.slug === 'adoption') {
   localSearch = finder('shelter', 'Find shelters and rescues by ZIP code', '', '', { categories: ['shelter'] })
    + '<section class="geo-section"><h2>Where can I see dogs and cats available for adoption?</h2><p>Use the shelter’s own adoption page to check current availability, fees, and visit or application requirements.</p><p>' + cityLinks(link, 'local-adoption') + ' · ' + link('https://www.petfinder.com/search/dogs-for-adoption/', 'Find adoptable dogs on Petfinder') + ' · ' + link('https://www.petfinder.com/search/cats-for-adoption/', 'Find adoptable cats on Petfinder') + '</p></section>';
  }
  if (t.slug === 'find-a-vet') {
   localSearch = finder('veterinarian', 'Search practices by ZIP code', '', '', { categories: ['veterinarian', 'emergency-veterinarian'] })
    + '<section class="geo-section"><h2>Find emergency vet contacts</h2><p>Call the hospital directly to confirm it can see your pet. See local phone numbers in ' + cityLinks(link, 'emergency-vets') + '.</p><p>Find routine clinic contacts in ' + cityLinks(link, 'vet-contacts') + '.</p></section>';
  }
  if (['grooming', 'boarding', 'training'].includes(t.slug)) localSearch = finder(t.slug, 'Search local ' + t.slug + ' by ZIP code');
  if (t.slug === 'grooming') localSearch += '<section class="geo-section"><h2>How much does dog grooming cost?</h2><p>Price depends on the dog’s size, coat and service. Ask what is included and whether matting, nail trimming or handling adds a fee.</p><p>' + link('/tools/grooming-calculator/', 'Estimate grooming costs') + '</p></section>';
  const body='<section class="geo-hero"><div class="container"><span class="geo-eyebrow">Practical pet guidance</span><h1>'+esc(t.label)+'</h1><p class="geo-lede">'+esc(t.intro)+'</p></div></section><div class="container">'+localSearch+sections+questions+'<section class="geo-section"><h2>Choose your next step</h2><ul class="geo-inline-list">'+t.related.filter(([url])=>!url.includes("chewy.sjv.io")&&!/embarkvet\.com/.test(url)).map(([url,label])=>'<li>'+(t.affiliate&&url.startsWith('https://')?'<a href="'+esc(url)+'" rel="sponsored noopener">'+esc(label)+'</a>':link(url,label))+'</li>').join('')+'</ul>'+(t.affiliate?'<p class="geo-note">Some retailer or comparison links may earn PetsInMyCity a referral fee. These links are options to investigate, not evidence of an independent product test or a recommendation for every pet. Read current prices and terms on the provider’s own site.</p>':'')+'</section><section class="geo-section geo-provenance"><h2>Sources and editorial approach</h2><p>Written by PetsInMyCity. Sources checked December 8, 2026. Practical questions and examples are editorial guidance. Links identify the sources or site policies relevant to this page; an internal policy is not an independent professional review. This page does not replace veterinary care or determine insurance coverage.</p><ul>'+t.sources.map(s=>'<li>'+link(s.url,s.label)+'</li>').join('')+'</ul><p>'+link('/editorial-standards/','How we research and correct content')+'</p></section></div>';
  write(route,page(route,searchTitles[t.slug]||t.title,t.description,body,[['Home','/'],[t.label,route]]));
 }
 return topics.map(t=>'/'+t.slug+'/');
}
module.exports={buildTopics,topics};
