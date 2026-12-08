'use strict';
const fs=require('fs');const path=require('path');const vm=require('vm');
const source=fs.readFileSync(path.join(__dirname,'../assets/script.js'),'utf8');
function between(start,end){const a=source.indexOf(start);const b=source.indexOf(end,a);if(a<0||b<0)throw new Error('Shared site shell boundary missing: '+start);return source.slice(a,b);}
function renderShell(){
 // Use the established site's exact branded HTML as the source of truth.
 const functions=between('function buildHeader(){','var CITY_MAP');
 return vm.runInNewContext(functions+';({header:buildHeader(),footer:buildFooter()});',Object.create(null),{timeout:1000});
}
function browserClient(){
 const binding=between('function bindHeaderActions(){','function mount(){');
 const toggles=between('window.toggleMobileNav =','/* Load standardized analytics framework */');
 return '(function(){\"use strict\";\n'+toggles+'\n'+binding+'\nfunction init(){setActiveNav();bindHeaderActions();}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",init);else init();\n})();\n';
}
module.exports={renderShell,browserClient};
