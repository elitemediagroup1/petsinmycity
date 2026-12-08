'use strict';
const test=require('node:test');const assert=require('node:assert/strict');const {JSDOM}=require('jsdom');const {renderShell,browserClient}=require('../scripts/site-shell');
test('geographic pages use the established logo, navigation, company footer and working mobile menus',()=>{
 const shell=renderShell();const dom=new JSDOM('<!doctype html><body>'+shell.header+'<main></main>'+shell.footer+'</body>',{url:'https://petsinmycity.com/states/texas/',runScripts:'outside-only'});const d=dom.window.document;
 assert.ok(d.querySelector('header .pimc-nav-logo img[src="/assets/logo.png"]'));assert.ok(d.querySelector('footer.pimc-footer a[href="/privacy/"]'));assert.ok(d.querySelector('footer a[href="/editorial-standards/"]'));
 dom.window.eval(browserClient());d.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
 const toggle=d.querySelector('[data-pimc-action="toggle-mobile-nav"]');assert.ok(toggle);toggle.click();assert.ok(d.querySelector('#pimc-mobile-nav').classList.contains('open'));assert.equal(toggle.getAttribute('aria-expanded'),'true');toggle.click();assert.equal(toggle.getAttribute('aria-expanded'),'false');
 const section=d.querySelector('[data-pimc-action="toggle-section"]');assert.ok(section);section.click();assert.ok(d.getElementById(section.getAttribute('data-pimc-target')).classList.contains('open'));dom.window.close();
});
