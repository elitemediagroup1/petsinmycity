'use strict';
const fs=require('fs');const path=require('path');
const topics=require('../content/editorial/topics.json').concat(require('../content/editorial/site-pages.json'));
const searchTitles = {
 'pet-insurance': 'Compare Pet Insurance & Get a Quote | PetsInMyCity',
 'online-vet': 'Online Vet Visits: Plans, Availability & What to Expect | PetsInMyCity',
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
  const widget=t.widget==='partner'?'<section class="geo-section"><h2>Tell us about your proposal</h2>'+fs.readFileSync(path.join(root,'content/editorial/partner-form.html'),'utf8')+'</section>':t.widget?'<section class="geo-section"><h2>'+(t.widget==='vet'?'Search practices by ZIP code':'Browse adoption listings')+'</h2><p>'+(t.widget==='vet'?'Google supplies these map results. Confirm services and availability with the practice.':'Petfinder supplies this optional listing widget. Check availability and the adoption process with the organization caring for the animal. If listings do not load, visit Petfinder directly.')+'</p>'+fs.readFileSync(path.join(root,'content/editorial',t.widget==='vet'?'vet-search.html':'adoption-widget.html'),'utf8')+(t.widget==='adoption'?'<p>'+link('https://www.petfinder.com/','Open Petfinder directly')+'</p>':'')+'</section>':'';
  const service = { 'find-a-vet': 'veterinarian', grooming: 'grooming', boarding: 'boarding', training: 'training' }[t.slug];
  const localSearch = service ? finder(service, service === 'veterinarian' ? 'Search practices by ZIP code' : 'Search local ' + t.slug + ' by ZIP code') : widget;
  const body='<section class="geo-hero"><div class="container"><span class="geo-eyebrow">Practical pet guidance</span><h1>'+esc(t.label)+'</h1><p class="geo-lede">'+esc(t.intro)+'</p></div></section><div class="container">'+localSearch+sections+questions+'<section class="geo-section"><h2>Choose your next step</h2><ul class="geo-inline-list">'+t.related.filter(([url])=>!url.includes("chewy.sjv.io")&&!/embarkvet\.com/.test(url)).map(([url,label])=>'<li>'+(t.affiliate&&url.startsWith('https://')?'<a href="'+esc(url)+'" rel="sponsored noopener">'+esc(label)+'</a>':link(url,label))+'</li>').join('')+'</ul>'+(t.affiliate?'<p class="geo-note">Some retailer or comparison links may earn PetsInMyCity a referral fee. These links are options to investigate, not evidence of an independent product test or a recommendation for every pet. Read current prices and terms on the provider’s own site.</p>':'')+'</section><section class="geo-section geo-provenance"><h2>Sources and editorial approach</h2><p>Written by PetsInMyCity. Sources checked December 8, 2026. Practical questions and examples are editorial guidance. Links identify the sources or site policies relevant to this page; an internal policy is not an independent professional review. This page does not replace veterinary care or determine insurance coverage.</p><ul>'+t.sources.map(s=>'<li>'+link(s.url,s.label)+'</li>').join('')+'</ul><p>'+link('/editorial-standards/','How we research and correct content')+'</p></section></div>';
  write(route,page(route,searchTitles[t.slug]||t.title,t.description,body,[['Home','/'],[t.label,route]]));
 }
 return topics.map(t=>'/'+t.slug+'/');
}
module.exports={buildTopics,topics};
