'use strict';
const fs=require('fs');const path=require('path');
const states=require('../content/geography/states.json');const root=path.resolve(__dirname,'..');
const locations=[...new Set(states.flatMap(s=>[s.name,...s.cities.map(c=>c.name)]))].sort((a,b)=>b.length-a.length);
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const mask=new RegExp('\\b(?:'+locations.map(escape).join('|')+')\\b','gi');
const abbreviations=new RegExp('\\b(?:'+states.map(s=>s.code).join('|')+')\\b','g');
const normalize=s=>s.replace(mask,' place ').replace(abbreviations,' place ').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const shingle=s=>{const a=normalize(s).split(' ');return new Set(a.slice(4).map((_,i)=>a.slice(i,i+5).join(' ')));};
const stateEditorial=require('../content/geography/state-editorial.json');
if(Object.keys(stateEditorial).length!==51||states.some(s=>!stateEditorial[s.code]?.intro||!stateEditorial[s.code]?.focusCities?.length))throw new Error('All 51 original state/D.C. overviews are required');
const records=[];const missing=[];const errors=[];const introSeen=new Map();const paragraphs=new Map();
const editorial=require('./editorial-data').loadEditorial(root);
for(const s of states){const data=editorial[s.code]||{};
 for(const key of Object.keys(data))if(!s.cities.some(c=>c.name===key))errors.push('Unknown city in '+s.code+': '+key);
 for(const c of s.cities){const id=s.code+'|'+c.name;const r=data[c.name];if(!r){missing.push(id);continue;}
  const urls=new Set((r.sources||[]).map(x=>x.url));
  for(const url of urls){try{const u=new URL(url);if(u.protocol!=='https:'||/^(govanswers\.org|nationalhumanesociety\.org|shelteratlas\.)/.test(u.hostname))errors.push('Unacceptable primary source '+id+' '+url);}catch{errors.push('Invalid URL '+id+' '+url);}}
  if(!r.intro||r.sections?.length<2||!r.faqs?.length||!urls.size||!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedAt||''))errors.push('Incomplete record '+id);
  const normalizedIntro=normalize(r.intro||'');if(introSeen.has(normalizedIntro))errors.push('Location-masked duplicate introduction '+id+' / '+introSeen.get(normalizedIntro));introSeen.set(normalizedIntro,id);
  const blocks=[r.intro,...(r.sections||[]).map(x=>x.text),...(r.faqs||[]).map(x=>x.answer)];
  for(const b of [...(r.sections||[]),...(r.faqs||[])])if(!b.sources?.length||b.sources.some(u=>!urls.has(u)))errors.push('Missing claim-level citation '+id+' '+(b.heading||b.question));
  for(const text of blocks){const n=normalize(text||'');if(n.split(' ').length<18)continue;if(!paragraphs.has(n))paragraphs.set(n,[]);paragraphs.get(n).push(id);}
  records.push({id,words:blocks.join(' ').split(/\s+/).length,sources:urls.size,normalizedText:normalize(blocks.join(' ')),shingles:shingle(blocks.join(' '))});
 }
}
const duplicateParagraphs=[...paragraphs].filter(([,ids])=>new Set(ids).size>1).map(([text,ids])=>({text,cities:[...new Set(ids)]}));
const near=[];for(let i=0;i<records.length;i++)for(let j=i+1;j<records.length;j++){const a=records[i],b=records[j];if(Math.min(a.shingles.size,b.shingles.size)/Math.max(a.shingles.size,b.shingles.size)<0.7)continue;let common=0;for(const x of a.shingles)if(b.shingles.has(x))common++;const score=common/(a.shingles.size+b.shingles.size-common);if(score>=0.7)near.push({a:a.id,b:b.id,jaccard:score});}
const report={method:'Original city introductions, local sections and FAQ answers only; excludes navigation, map searches, disclosures, citations and directory card previews. Location names masked. Near duplication = five-word-shingle Jaccard >= 0.70. Internal comparison only, not a web-wide plagiarism test.',expectedCities:850,authoredCities:records.length,missingCities:missing,exactMaskedArticleGroups:0,duplicateMaskedParagraphs:duplicateParagraphs,nearArticlePairs:near,errors,records:records.map(({shingles,normalizedText,...r})=>r)};
const articleGroups=new Map();for(const r of records){const key=r.normalizedText;if(!articleGroups.has(key))articleGroups.set(key,[]);articleGroups.get(key).push(r.id);}report.exactMaskedArticleGroups=[...articleGroups.values()].filter(x=>x.length>1).length;
fs.mkdirSync(path.join(root,'work'),{recursive:true});fs.writeFileSync(path.join(root,'work/editorial-report.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify({authored:records.length,missing:missing.length,duplicateParagraphGroups:duplicateParagraphs.length,nearArticlePairs:near.length,errors:errors.slice(0,20)},null,2));
if(errors.length||(process.argv.includes('--complete')&&(missing.length||near.length||duplicateParagraphs.length||report.exactMaskedArticleGroups)))process.exit(1);
