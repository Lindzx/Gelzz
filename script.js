/* script.js — the logic. You normally don't need to edit this file. */
const DEF = {
  VOICE_URL:"", TRACK_URL:"", ADMIN_CODE:"1313",
  RESULT_PHOTOS:{}, MESSAGES:{A:"",B:"",C:"",D:"",NO:""},
  LETTER_PHOTOS:[], BOARD_PHOTOS:[], BOARD_MUSIC:[],
  BOARD_PHOTOS_TITLE:"My favorite pictures of you.", BOARD_MUSIC_TITLE:"My favorite musics🎧."
};
const C = Object.assign({}, DEF, (typeof CONFIG !== 'undefined' ? CONFIG : {}));
const LABELS = {A:"My birthday",B:"Our 13th months",C:"Christmas",D:"Basta alam ko",NO:"Said no"};
const $ = id => document.getElementById(id);
let current = 's-question', busy = false;
const sid = Math.random().toString(36).slice(2,10);   // anonymous session id
const arr = (a,min) => { a = Array.isArray(a) ? a.slice() : []; while(a.length < min) a.push(''); return a; };

/* ---- screen switching with fade ---- */
function show(id){
  if(busy || !$(id)) return; busy = true;
  $(current).classList.remove('active');
  setTimeout(()=>{ $(id).classList.add('active'); current = id; busy = false; $(id).scrollTop = 0; }, 600);
}

/* ---- tracking ---- */
function track(event, value=""){
  const row = {session:sid, event, value, time:new Date().toISOString()};
  try{ const log = JSON.parse(localStorage.getItem('giftLog')||'[]'); log.push(row); localStorage.setItem('giftLog', JSON.stringify(log)); }catch(e){}
  if(C.TRACK_URL){ try{ fetch(C.TRACK_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(row)}).catch(()=>{}); }catch(e){} }
}

/* ---- photo helper: shows image, or placeholder if empty / broken path ---- */
function setPhoto(el, src, label){
  el.textContent = label;
  if(src){
    const i = new Image(); i.alt = '';
    i.onload = () => { el.textContent = ''; el.appendChild(i); };
    i.src = src;                       // onerror: placeholder simply stays
  }
}

/* ---- quiz flow ---- */
function answerQ(a){
  track('know_the_day', a);
  if(a === 'yes') show('s-options'); else showResult('NO');
}
function pick(k){ track('answer', k+' - '+LABELS[k]); showResult(k); }
function showResult(k){
  $('resMsg').textContent = C.MESSAGES[k] || '';
  setPhoto($('resPhoto'), (C.RESULT_PHOTOS||{})[k], '📷 Your photo here');
  show('s-result');
}

/* ---- gift: shake, then lid pops open ---- */
let opening = false;
function openGift(){
  if(opening || busy) return; opening = true;
  const g = $('gift'); track('opened_gift');
  g.classList.add('rattle');
  setTimeout(()=>g.classList.add('open'), 650);
  setTimeout(()=>{ opening = false; show('s-choice'); }, 1700);
}
function choose(c){
  track('choice', c);
  if(c==='voice'){ window.open(C.VOICE_URL,'_blank','noopener'); } else show('s-letter');
}
function discover(){ track('discover_things'); show('s-board'); }

/* ---- build letter ---- */
const src = $('letter-source');
$('letterText').textContent = src ? src.textContent.replace(/^\s*\n/,'').replace(/\s+$/,'') : '';
const LP = arr(C.LETTER_PHOTOS, 2), half = Math.ceil(LP.length/2);
LP.forEach((p,i)=>{
  const f = document.createElement('div'); f.className='frame';
  f.style.setProperty('--r', ((i%3)-1)*4+'deg'); f.style.setProperty('--d', ((i*0.55)%3)+'s');
  const ph = document.createElement('div'); ph.className='ph'; f.appendChild(ph);
  setPhoto(ph, p, '📷 '+(i+1));
  (i<half ? $('colL') : $('colR')).appendChild(f);
});

/* ---- build board ---- */
$('bTitle1').textContent = C.BOARD_PHOTOS_TITLE; $('bTitle2').textContent = C.BOARD_MUSIC_TITLE;
function card(parent, img, label, i, desc){
  const c = document.createElement('div'); c.className='pcard'; c.style.setProperty('--r', ((i%3)-1)*2.2+'deg');
  const ph = document.createElement('div'); ph.className='ph'; c.appendChild(ph); setPhoto(ph, img, label);
  if(desc !== undefined){
    const d = document.createElement('div'); d.className='desc';
    const lines = String(desc).split('\n'), b = document.createElement('b'); b.textContent = lines.shift();
    d.appendChild(b); if(lines.length){ d.appendChild(document.createElement('br')); d.appendChild(document.createTextNode(lines.join('\n'))); }
    c.appendChild(d);
  }
  parent.appendChild(c);
}
arr(C.BOARD_PHOTOS,6).forEach((p,i)=>card($('gPhotos'), p, '📷', i));
arr(C.BOARD_MUSIC,6).forEach((m,i)=>{
  m = (m && typeof m === 'object') ? m : {img:m, desc:''};
  card($('gMusic'), m.img, '🎵', i, m.desc || '');
});

/* ---- hidden visitor counter: tap the bottom-right corner, enter the code ---- */
track('visit');
$('stats').addEventListener('click', async ()=>{
  const s = $('stats');
  if(s.classList.contains('show')){ s.classList.remove('show'); s.textContent=''; return; }
  if(prompt('Code?') !== String(C.ADMIN_CODE)) return;
  const local = JSON.parse(localStorage.getItem('giftLog')||'[]');
  let txt = 'This device: '+local.filter(r=>r.event==='visit').length+' visits';
  if(C.TRACK_URL){
    try{ const d = await (await fetch(C.TRACK_URL+'?action=stats')).json(); txt = 'Visits: '+d.visits+' | Unique: '+d.unique+' | Answers: '+d.answers; }
    catch(e){ txt += ' (online stats unavailable)'; }
  }
  s.textContent = txt; s.classList.add('show');
});

/* ---- floating background hearts (decoration) ---- */
for(let i=0;i<12;i++){
  const h=document.createElement('div'); h.className='bg-heart'+(i%3===0?' o':''); h.textContent='❤';
  h.style.left=(i*8.5+Math.random()*4)+'vw'; h.style.fontSize=(14+Math.random()*18)+'px';
  h.style.animationDuration=(16+Math.random()*14)+'s'; h.style.animationDelay=(-Math.random()*20)+'s';
  document.body.appendChild(h);
}
