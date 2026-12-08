'use strict';
const fs=require('fs');const path=require('path');
function loadEditorial(root){
 const directory=path.join(root,'content/geography/editorial');const records={};
 if(!fs.existsSync(directory))return records;
 for(const file of fs.readdirSync(directory).filter(x=>x.endsWith('.json')).sort()){
  const code=file.split('.')[0];if(!/^[A-Z]{2}$/.test(code))throw Error('Invalid editorial state filename: '+file);
  records[code]||={};const data=JSON.parse(fs.readFileSync(path.join(directory,file),'utf8'));
  for(const [city,r] of Object.entries(data)){if(records[code][city])throw Error('Duplicate editorial record: '+code+' '+city);records[code][city]=r;}
 }
 return records;
}
module.exports={loadEditorial};
