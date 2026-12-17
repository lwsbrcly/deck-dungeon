const PARTS = {
  gender: ['Male','Female','NB'],
  skinColor: ['Fair','Peach','Olive','Brown','Deep Brown','Orc Green','Drow Violet','Ice Blue','Demon Red'],
  hairStyle: ['Bald','Short','Medium','Long','Shaggy','Curly','Side Shave','Mohawk','Mullet','Braids'],
  hairColor: ['Chestnut','Blonde','Raven','Crimson','Silver','Emerald','White','Violet'],
  faceAccessory: ['None','Moustache','Full Beard','Stubble','War Paint','Makeup','Eye Patch'],
  clothing: ['Tunic','Leather Armour','Plate Armour','Spiked Pauldrons','Cloak','Furs','Robes','Chainmail'],
  clothingColor: ['UAC Olive','Blood Red','Royal Blue','Shadow Black','Gold','Arcane Purple','Forest Green','Ivory'],
  headwear: ['None','Full Helmet','Half Helmet','Open Helm','Horned Helm','Hood','Mage Hat','Ranger Cap','Feathered Cap','Circlet','Barbarian Helm','Skull Cap','Bandana','Crown','Witch Hat','Turban','Pelt Hood']
};
const SKIN = [
 ['#f3d2c1','#d4a38c'],['#e0a378','#b97a52'],['#c99b70','#9b704d'],['#986342','#68412f'],['#593a32','#39251f'],
 ['#6b8e3b','#3f5d27'],['#625477','#40364f'],['#8fc9df','#548da8'],['#b9473e','#7f2928']
];
const HAIR = [
 ['#5c3a21','#3d2412'],['#eab308','#a16207'],['#1e293b','#09090b'],['#b91c1c','#7f1d1d'],
 ['#e2e8f0','#64748b'],['#15803d','#052e16'],['#f5f5f4','#a8a29e'],['#9333ea','#581c87']
];
const CLOTH = [
 ['#3f4e3c','#657a61'],['#7f1d1d','#b91c1c'],['#1e3a8a','#3b82f6'],['#27272a','#52525b'],
 ['#a16207','#eab308'],['#581c87','#9333ea'],['#166534','#4ade80'],['#d6d3d1','#f5f5f4']
];
const KEYS = Object.keys(PARTS);
const VOWELS = 'AEIOU';
const CONSONANTS = 'BCDFGHJKLMNPRSTVWXYZ';
const VOWEL_PAIRS = ['AI','EA','OO','OU','IE','AE'];
const CONSONANT_PAIRS = ['TH','SH','CH','GR','KR','DR','ST','ND','RK'];
const state = { name:'HERO', appearance:{gender:0,skinColor:0,hairStyle:1,hairColor:0,faceAccessory:0,clothing:1,clothingColor:0,headwear:0} };

function pick(chars) { return chars[Math.floor(Math.random()*chars.length)]; }
function randomName() {
  const len = 3 + Math.floor(Math.random()*7);
  let name = pick(CONSONANTS) + pick(VOWELS);
  while (name.length < len) {
    const remaining = len-name.length;
    const pool = Math.random()<.14 && remaining>=2 ? (VOWEL_PAIRS.concat(CONSONANT_PAIRS)) : null;
    name += pool ? pick(pool) : (VOWELS.includes(name[name.length-1]) ? pick(CONSONANTS) : pick(VOWELS));
  }
  return name.slice(0,9);
}
function drawPortrait(canvas, appearance) {
  const ctx=canvas.getContext('2d'); ctx.imageSmoothingEnabled=false; ctx.clearRect(0,0,64,64);
  const a=appearance, skin=SKIN[a.skinColor], hair=HAIR[a.hairColor], cloth=CLOTH[a.clothingColor];
  const female=a.gender===1, nb=a.gender===2;
  const left=female?13:(nb?11:9), right=female?51:(nb?53:55), width=right-left;
  ctx.fillStyle='#141418'; ctx.fillRect(0,0,64,64);
  // shoulders and clothing silhouette
  ctx.fillStyle=cloth[0]; ctx.fillRect(left,48,width,16); ctx.fillStyle=cloth[1]; ctx.fillRect(left+3,49,width-6,3);
  if(a.clothing===1 || a.clothing===3 || a.clothing===7) {
    ctx.fillStyle='#292018'; ctx.fillRect(left+3,49,10,9); ctx.fillRect(right-13,49,10,9);
    ctx.fillStyle=cloth[1]; ctx.fillRect(left+5,50,6,4); ctx.fillRect(right-11,50,6,4);
  }
  if(a.clothing===2) { ctx.fillStyle='#94a3b8'; ctx.fillRect(left,47,15,12); ctx.fillRect(right-15,47,15,12); ctx.fillStyle='#cbd5e1'; ctx.fillRect(left+2,48,11,3); ctx.fillRect(right-13,48,11,3); }
  if(a.clothing===4) { ctx.fillStyle='#1c1917'; ctx.fillRect(13,48,38,16); ctx.fillStyle=cloth[1]; ctx.fillRect(29,50,6,14); }
  if(a.clothing===5) { ctx.fillStyle='#78350f'; ctx.fillRect(9,49,46,15); ctx.fillStyle='#d6b58c'; ctx.fillRect(12,48,8,7); ctx.fillRect(44,48,8,7); }
  if(a.clothing===6) { ctx.fillStyle=cloth[1]; ctx.fillRect(22,49,20,15); ctx.fillStyle='#e9d5ff'; ctx.fillRect(29,49,6,15); }
  // neck, ears and face
  ctx.fillStyle=skin[1]; ctx.fillRect(27,39,10,13); ctx.fillStyle=skin[0]; ctx.fillRect(17,17,30,28);
  ctx.fillStyle=skin[1]; ctx.fillRect(17,31,4,9); ctx.fillRect(43,31,4,9); ctx.fillRect(21,40,22,4);
  // hairstyle
  ctx.fillStyle=hair[0];
  const styles=[
    ()=>{},()=>{ctx.fillRect(18,9,28,8);ctx.fillRect(16,14,5,12);ctx.fillRect(43,14,5,12);},
    ()=>{ctx.fillRect(17,9,30,8);ctx.fillRect(15,14,5,22);ctx.fillRect(44,14,5,22);},
    ()=>{ctx.fillRect(16,8,32,9);ctx.fillRect(14,14,6,32);ctx.fillRect(44,14,6,32);},
    ()=>{ctx.fillRect(16,8,32,9);ctx.fillRect(13,14,7,17);ctx.fillRect(44,14,7,17);ctx.fillRect(25,13,7,7);},
    ()=>{ctx.fillRect(20,9,24,8);[[17,12],[22,7],[29,6],[36,7],[43,11],[15,18],[45,18]].forEach(([x,y])=>ctx.fillRect(x,y,6,6));},
    ()=>{ctx.fillRect(19,8,29,8);ctx.fillRect(42,16,7,20);ctx.fillStyle=hair[1];ctx.fillRect(16,15,3,13);},
    ()=>{ctx.fillRect(27,4,10,14);ctx.fillRect(29,2,6,4);ctx.fillStyle=hair[1];ctx.fillRect(18,14,4,9);ctx.fillRect(42,14,4,9);},
    ()=>{ctx.fillRect(18,9,28,8);ctx.fillRect(16,14,5,16);ctx.fillRect(43,14,5,16);},
    ()=>{ctx.fillRect(17,9,30,8);ctx.fillRect(14,26,6,19);ctx.fillRect(44,26,6,19);}
  ];
  styles[a.hairStyle]();
  // headwear drawn over the hair
  if(a.headwear!==0) {
    const helmet=[1,2,3,4,10,11].includes(a.headwear);
    ctx.fillStyle=helmet?'#64748b':(a.headwear===5||a.headwear===16?'#292524':cloth[0]);
    if(a.headwear===6||a.headwear===14) { ctx.fillRect(10,12,44,4);ctx.fillRect(18,8,28,5);ctx.beginPath();ctx.moveTo(32,0);ctx.lineTo(18,12);ctx.lineTo(46,12);ctx.fill(); }
    else if(a.headwear===13) {ctx.fillRect(17,9,30,7);ctx.fillRect(17,5,5,8);ctx.fillRect(29,2,6,11);ctx.fillRect(42,5,5,8);ctx.fillStyle='#facc15';ctx.fillRect(17,12,30,3);}
    else {ctx.fillRect(17,6,30,11);ctx.fillRect(14,13,36,4);if(a.headwear===4||a.headwear===10){ctx.fillRect(9,1,6,7);ctx.fillRect(49,1,6,7);}}
  }
  // eyes, nose and expression
  ctx.fillStyle=hair[1]; ctx.fillRect(21,20,8,2);ctx.fillRect(35,20,8,2);
  ctx.fillStyle='#fff';ctx.fillRect(22,24,7,4);ctx.fillRect(35,24,7,4);
  ctx.fillStyle=SKIN[a.skinColor][0];ctx.fillRect(24,24,3,4);ctx.fillRect(37,24,3,4);
  ctx.fillStyle=skin[1];ctx.fillRect(female?31:30,28,female?2:4,7);
  ctx.fillStyle='#451a03';ctx.fillRect(24,37,16,4);ctx.fillStyle='#fff';ctx.fillRect(25,38,14,2);
  // selected face details
  if(a.faceAccessory===1||a.faceAccessory===2){ctx.fillStyle=hair[1];ctx.fillRect(22,34,7,3);ctx.fillRect(27,33,10,5);ctx.fillRect(35,34,7,3);if(a.faceAccessory===2)ctx.fillRect(20,39,24,9);}
  if(a.faceAccessory===3){ctx.fillStyle=hair[1];[[22,36],[26,39],[30,37],[35,39],[40,36],[24,42],[35,43]].forEach(([x,y])=>ctx.fillRect(x,y,2,1));}
  if(a.faceAccessory===4){ctx.fillStyle='#991b1b';ctx.fillRect(18,29,9,2);ctx.fillRect(37,33,9,2);}
  if(a.faceAccessory===5){ctx.fillStyle='#a21caf';ctx.fillRect(21,22,9,2);ctx.fillRect(34,22,9,2);}
  if(a.faceAccessory===6){ctx.fillStyle='#292524';ctx.fillRect(17,21,31,2);ctx.fillRect(20,22,12,9);ctx.fillStyle='#a8a29e';ctx.fillRect(22,25,7,3);}
  // portrait border and small highlight
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(0,0,64,1);ctx.fillRect(0,0,1,64);
}
function refresh() {
  KEYS.forEach(key=>{const label=document.getElementById('opt-'+key);if(label)label.textContent=PARTS[key][state.appearance[key]];});
  document.getElementById('portrait-label').textContent=state.name;
  drawPortrait(document.getElementById('splash-portrait-canvas'),state.appearance);
}
export function initCharacterCreator({onEnter} = {}) {
  const options=document.getElementById('appearance-options');
  options.innerHTML=KEYS.map(key=>`<div class="appearance-row"><span class="appearance-name">${({skinColor:'Skin Colour',hairStyle:'Hair Style',hairColor:'Hair Colour',faceAccessory:'Face Details',clothingColor:'Clothing Colour'}[key]||key.replace(/[A-Z]/g,m=>' '+m).replace(/^./,m=>m.toUpperCase()))}</span><span class="appearance-value" id="opt-${key}"></span><span class="cycle-controls"><button class="doom-btn cycle-btn" type="button" data-part="${key}" data-dir="-1" aria-label="Previous ${key}">‹</button><button class="doom-btn cycle-btn" type="button" data-part="${key}" data-dir="1" aria-label="Next ${key}">›</button></span></div>`).join('');
  const nameInput=document.getElementById('hero-name-input');
  nameInput.addEventListener('input',()=>{state.name=nameInput.value.toUpperCase().replace(/[^A-Z0-9 -]/g,'').slice(0,9);nameInput.value=state.name;refresh();});
  document.getElementById('random-name-btn').addEventListener('click',()=>{state.name=randomName();nameInput.value=state.name;refresh();});
  document.getElementById('splash-random-btn').addEventListener('click',()=>{KEYS.forEach(key=>state.appearance[key]=Math.floor(Math.random()*PARTS[key].length));refresh();});
  options.addEventListener('click',event=>{const btn=event.target.closest('[data-part]');if(!btn)return;const key=btn.dataset.part;const len=PARTS[key].length;state.appearance[key]=(state.appearance[key]+Number(btn.dataset.dir)+len)%len;refresh();});
  document.getElementById('enter-dungeon-btn').addEventListener('click',()=>{if(onEnter)onEnter({name:state.name,appearance:{...state.appearance}});document.getElementById('splash-modal').classList.add('creator-hidden');});
  refresh();
  return {getCharacter:()=>({name:state.name,appearance:{...state.appearance}}),randomiseAppearance:()=>{KEYS.forEach(key=>state.appearance[key]=Math.floor(Math.random()*PARTS[key].length));refresh();},randomiseName:()=>{state.name=randomName();nameInput.value=state.name;refresh();}};
}
