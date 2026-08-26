const app=require('indesign');
const $=id=>document.getElementById(id);
let captured=null;
function selection(){const d=app.documents.length?app.activeDocument:null;return d&&app.selection.length?Array.from(app.selection):[]}
function rgb(c){try{return [c.space,c.colorValue]}catch(e){return null}}
function readAppearance(o){return {fillColor:rgb(o.fillColor),fillTint:o.fillTint,strokeColor:rgb(o.strokeColor),strokeTint:o.strokeTint,strokeWeight:o.strokeWeight,fillColorName:o.fillColor&&o.fillColor.name,strokeColorName:o.strokeColor&&o.strokeColor.name,transparency:o.transparencySettings?o.transparencySettings.blendingSettings.opacity:100}}
function applyAppearance(o,a){try{if(a.fillColorName)o.fillColor=a.fillColorName}catch(e){}try{o.fillTint=a.fillTint}catch(e){}try{if(a.strokeColorName)o.strokeColor=a.strokeColorName}catch(e){}try{o.strokeTint=a.strokeTint}catch(e){}try{o.strokeWeight=a.strokeWeight}catch(e){}try{o.transparencySettings.blendingSettings.opacity=a.transparency}catch(e){}}
function update(){const s=selection();$('status').textContent=s.length?`${s.length} selected`:'No selection'}
$('capture').onclick=()=>{const s=selection();if(!s.length){$('details').textContent='Select a source object first.';return}captured=readAppearance(s[0]);$('details').textContent='Appearance captured from the first selected object.'};
$('apply').onclick=()=>{const s=selection();if(!captured){$('details').textContent='Capture a source appearance first.';return}if(!s.length){$('details').textContent='Select target objects.';return}s.forEach(o=>applyAppearance(o,captured));$('details').textContent=`Applied appearance to ${s.length} object(s).`};
$('remix').onclick=()=>{const s=selection();if(!s.length){$('details').textContent='Select object(s) to remix.';return}const amount=Number($('intensity').value)/100;s.forEach(o=>{try{o.fillTint=Math.max(0,Math.min(100,Math.random()*100*amount+50*(1-amount)))}catch(e){}try{o.strokeWeight=Math.max(0.25,Math.random()*8*amount+0.25*(1-amount))}catch(e){}});$('details').textContent=`Remixed ${s.length} object(s).`};
$('surprise').onclick=()=>{$('intensity').value=String(Math.floor(15+Math.random()*85));$('remix').click()};
setInterval(update,500);update();
