const app=require('indesign');
const $=id=>document.getElementById(id);
let captured=null;
const selection=()=>{const d=app.documents.length?app.activeDocument:null;return d&&app.selection.length?Array.from(app.selection):[]};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function readAppearance(o){return{fillColorName:o.fillColor&&o.fillColor.name,fillTint:o.fillTint,strokeColorName:o.strokeColor&&o.strokeColor.name,strokeTint:o.strokeTint,strokeWeight:o.strokeWeight,opacity:o.transparencySettings?o.transparencySettings.blendingSettings.opacity:100};}
function applyAppearance(o,a){try{if(a.fillColorName)o.fillColor=a.fillColorName}catch(e){}try{o.fillTint=a.fillTint}catch(e){}try{if(a.strokeColorName)o.strokeColor=a.strokeColorName}catch(e){}try{o.strokeTint=a.strokeTint}catch(e){}try{o.strokeWeight=a.strokeWeight}catch(e){}try{o.transparencySettings.blendingSettings.opacity=a.opacity}catch(e){}}
function randomBetween(min,max,intensity){const t=Number(intensity)/100;const center=(min+max)/2;const half=(max-min)/2*t;return center+(Math.random()*2-1)*half;}
function remixAppearance(base){const a={...base},i=$('intensity').value;
if($('fillTintOn').checked)a.fillTint=clamp(randomBetween(0,Number($('fillTintRange').value),i),0,100);
if($('strokeWeightOn').checked)a.strokeWeight=clamp(randomBetween(0.25,Number($('strokeWeightRange').value)/100,i),0.25,12);
if($('strokeTintOn').checked)a.strokeTint=clamp(randomBetween(0,Number($('strokeTintRange').value),i),0,100);
if($('opacityOn').checked)a.opacity=clamp(randomBetween(10,Number($('opacityRange').value),i),10,100);
return a;}
function update(){const s=selection();$('status').textContent=s.length?`${s.length} selected`:'No selection';}
$('capture').onclick=()=>{const s=selection();if(!s.length){$('details').textContent='Select a source object first.';return}captured=readAppearance(s[0]);$('details').textContent='Copied appearance from the first selected object.';};
$('remix').onclick=()=>{const s=selection();if(!s.length){$('details').textContent='Select object(s) to remix.';return}const source=captured||readAppearance(s[0]);captured=remixAppearance(source);s.forEach(o=>applyAppearance(o,captured));$('details').textContent=`Remixed ${s.length} object(s) using enabled attributes.`;};
$('apply').onclick=()=>{const s=selection();if(!captured){$('details').textContent='Copy or Remix an appearance first.';return}if(!s.length){$('details').textContent='Select target objects.';return}s.forEach(o=>applyAppearance(o,captured));$('details').textContent=`Applied appearance to ${s.length} selected object(s).`;};
$('surprise').onclick=()=>{$('intensity').value=String(Math.floor(20+Math.random()*80));$('remix').click();};
setInterval(update,500);update();
