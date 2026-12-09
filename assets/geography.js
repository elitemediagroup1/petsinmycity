/* Progressive directory search: every state and city link exists without JavaScript. */
(function(){
 'use strict';
 var input=document.getElementById('place-search');if(!input)return;
 var cards=Array.from(document.querySelectorAll('[data-place]'));
 var status=document.getElementById('place-status');var empty=document.getElementById('place-empty');
 var cities=Array.from(document.querySelectorAll('[data-city]'));var results=document.getElementById('city-results');
 function filter(){var q=input.value.trim().toLocaleLowerCase();var count=0;
  cards.forEach(function(card){var match=card.dataset.place.toLocaleLowerCase().includes(q);card.hidden=!match;if(match)count++;});
  var cityCount=0;cities.forEach(function(city){var match=!!q&&city.dataset.city.toLocaleLowerCase().includes(q);city.hidden=!match;if(match)cityCount++;});if(results)results.hidden=!q||!cityCount;
  var localZip = /^(08005|08006|08008|08050|08087|08092|08731|08753|08755|08757)$/.test(q);
  var regional = document.getElementById('ocean-county-zip');
  if (regional) regional.hidden = !localZip;
  status.textContent=localZip ? 'Ocean County regional guide available' : (q?cityCount+' city '+(cityCount===1?'match':'matches')+' · ':'')+count+' state or district '+(count===1?'match':'matches');empty.hidden=localZip||count!==0||cityCount!==0;
 }
 var initial=new URLSearchParams(window.location.search).get('q');if(initial)input.value=initial;
 else {
  try {
   var saved = sessionStorage.getItem('pimc-local-zip');
   if (/^(08005|08006|08008|08050|08087|08092|08731|08753|08755|08757)$/.test(saved || '')) input.value = saved;
  } catch (error) {}
 }
 input.addEventListener('input',filter);filter();
}());
