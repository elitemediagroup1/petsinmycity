'use strict';
const test=require('node:test');const assert=require('node:assert/strict');const fs=require('fs');const path=require('path');const vm=require('vm');const {JSDOM}=require('jsdom');
const states=require('../content/geography/states.json');const {cityRoute}=require('../scripts/build-site');
test('nationwide registry preserves capitals, source boundaries and distinct same-name city routes',()=>{
 assert.equal(states.length,51);const routes=new Set();
 for(const s of states){assert.ok(s.cities.some(c=>c.isCapital),s.name+' capital');for(const c of s.cities){const route=cityRoute(s,c);assert.ok(!routes.has(route),route);routes.add(route);if(c.publicationLevel==='local-resource-guide'){assert.ok(c.resources.length,c.name+' needs a primary local source');for(const r of c.resources){assert.ok(['official-page-fetched','primary-source-web-review'].includes(r.verification));assert.ok(r.checked);}}else assert.equal(c.publicationLevel,'city-finder');}}
 assert.equal(routes.size,850);const portlands=states.flatMap(s=>s.cities.filter(c=>c.name==='Portland').map(c=>cityRoute(s,c)));assert.equal(new Set(portlands).size,2);
});
test('directory search finds an exact city and its state, resets and exposes a no-match pathway',()=>{
 const dom=new JSDOM('<label for="place-search">Find a state or city</label><input id="place-search"><p id="place-status"></p><p id="place-empty" hidden></p><ul><li data-place="Texas TX Dallas Houston"></li><li data-place="Oregon OR Portland"></li></ul><section id="city-results" hidden><li data-city="Dallas Texas TX">Dallas</li><li data-city="Portland Oregon OR">Portland</li></section>',{url:'https://petsinmycity.com/states/?q=Dallas',runScripts:'outside-only'});
 dom.window.eval(fs.readFileSync(path.join(__dirname,'../assets/geography.js'),'utf8'));const d=dom.window.document;const input=d.querySelector('input');assert.equal(input.value,'Dallas');assert.equal(d.querySelector('[data-city="Dallas Texas TX"]').hidden,false);assert.equal(d.querySelector('[data-place="Oregon OR Portland"]').hidden,true);assert.equal(d.querySelector('#city-results').hidden,false);
 input.value='no such place';input.dispatchEvent(new dom.window.Event('input'));assert.equal(d.querySelector('#place-empty').hidden,false);assert.equal(d.querySelector('#city-results').hidden,true);
 input.value='';input.dispatchEvent(new dom.window.Event('input'));assert.ok([...d.querySelectorAll('[data-place]')].every(x=>!x.hidden));assert.equal(d.querySelector('#city-results').hidden,true);dom.window.close();
});
test('the generated form client initializes without sending contact details or external requests',()=>{
 const src=fs.readFileSync(path.join(__dirname,'../assets/script.js'),'utf8');const code=src.slice(src.indexOf('var VET_FORM_ENDPOINT'),src.indexOf('/* Header interactions'));
 const form=fs.readFileSync(path.join(__dirname,'../content/geography/vet-request.html'),'utf8');const dom=new JSDOM(form,{url:'https://petsinmycity.com/cities/texas/dallas/',runScripts:'outside-only'});let calls=0;dom.window.fetch=()=>{calls++;throw new Error('Unexpected contact request');};dom.window.eval(code);dom.window.pimcInitVetForms();assert.equal(dom.window.document.querySelector('form').dataset.pimcVetBound,'1');assert.equal(dom.window.document.querySelector('#vet-consent').checked,false);assert.equal(calls,0);new vm.Script(code);dom.window.close();
});
