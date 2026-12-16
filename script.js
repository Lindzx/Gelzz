/* script.js — the logic. You normally don't need to edit this file. */
const DEF = {
  VOICE_URL:"", TRACK_URL:"", ADMIN_CODE:"1313",
  RESULT_PHOTOS:{},
  MESSAGES:{A:"Aww, it's okay. You tried honey😙❤️.",B:"Yeheyyy!!! You got it honey!😙❤️👏😍.",C:"Aww, it's okay. You tried honey😙❤️.",D:"Sige po boss🗿😝.",NO:"Aww, it's okay. I'll remind you that it's our 13th monthsarry!!!🥳🥰."},
  LETTER_PHOTOS:new Array(10).fill(""), BOARD_PHOTOS:[], BOARD_MUSIC:[],
  BOARD_PHOTOS_TITLE:"My favorite pictures of you.", BOARD_MUSIC_TITLE:"My favorite musics🎧."
};
const C = Object.assign({}, DEF, (typeof CONFIG !== 'undefined' ? CONFIG : {}));
/* ---- if config.js is broken or missing, say so clearly (instead of silently emptying the site) ---- */
window.__scriptLoaded = true;
(function(){
  const errs = window.__cfgErrors || [], missing = (typeof CONFIG === 'undefined');
  if(!errs.length && !missing) return;
  const b = document.createElement('div');
  b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;background:#3a4519;color:#fffdf1;font:600 13px/1.4 Poppins,sans-serif;padding:10px 14px;text-align:center';
  b.textContent = errs.length
    ? '⚠️ config.js has a typo: ' + errs[0] + '. Check for a missing comma or an extra double quote. Showing default content.'
    : '⚠️ config.js was not found. It must be in the same folder as index.html and named exactly config.js. Showing default content.';
  document.body.appendChild(b);
})();
const LABELS = {A:"My birthday",B:"Our 13th months",C:"Christmas",D:"Basta alam ko",NO:"Said no"};
const $ = id => document.getElementById(id);
let current = 's-question', busy = false;
const sid = Math.random().toString(36).slice(2,10);   // anonymous session id
const arr = (a,min) => { a = Array.isArray(a) ? a.slice() : []; while(a.length < min) a.push(''); return a; };

/* ---- screen switching with fade ---- */
function show(id){
  if(busy || !$(id)) return; busy = true; stopMusic();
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
const mk = (tag, cls) => { const e = document.createElement(tag); if(cls) e.className = cls; return e; };
function card(parent, o){
  const c = mk('div', 'pcard' + (o.song ? ' song' : '')); c.style.setProperty('--r', ((o.i%3)-1)*2.2+'deg');
  const ph = mk('div', 'ph'); setPhoto(ph, o.img, o.label);
  if(o.song){                                   // album: square case + vinyl record half sliding out
    const album = mk('div', 'album'), cover = mk('div', 'cover');
    album.innerHTML = '<div class="disc"><div class="spin"><span class="label"></span></div></div>';
    cover.appendChild(ph);
    cover.insertAdjacentHTML('beforeend','<button class="play" aria-label="Play or pause"><svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><svg class="i-pause" viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg></button><div class="eq"><i></i><i></i><i></i></div>');
    album.appendChild(cover); c.appendChild(album);
    c.insertAdjacentHTML('beforeend','<div class="bar"><i></i></div>');
    album.addEventListener('click', () => toggleSong(c, o.audio));
  } else c.appendChild(ph);
  if(o.desc){
    const d = mk('div', 'desc'), lines = String(o.desc).split('\n'), b = mk('b'); b.textContent = lines.shift();
    d.appendChild(b); if(lines.length){ d.appendChild(mk('br')); d.appendChild(document.createTextNode(lines.join('\n'))); }
    c.appendChild(d);
  }
  parent.appendChild(c);
}
const asObj = x => (x && typeof x === 'object') ? x : {img: x || '', desc: ''};
arr(C.BOARD_PHOTOS,6).forEach((p,i)=>{ p = asObj(p); card($('gPhotos'), {img:p.img, label:'📷', i, desc:p.desc}); });
arr(C.BOARD_MUSIC,6).forEach((m,i)=>{ m = asObj(m); card($('gMusic'), {img:m.img, label:'🎵', i, desc:m.desc || ' ', audio:m.audio || '', song:true}); });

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

/* ---- music: play / pause, one song at a time ---- */
let nowCard = null, nowAudio = null, toastT;
function toast(t){ const e=$('toast'); e.textContent=t; e.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>e.classList.remove('show'),2600); }
function stopMusic(){
  if(nowAudio){ nowAudio.pause(); nowAudio.currentTime = 0; }
  if(nowCard){ nowCard.classList.remove('playing'); nowCard.querySelector('.bar i').style.width='0'; }
  nowCard = nowAudio = null;
}
function toggleSong(cardEl, src){
  if(!src){ toast('🎵 No song added yet. Put the file path in config.js'); return; }
  if(nowCard === cardEl && nowAudio){                       // same song: pause / resume
    if(nowAudio.paused){ nowAudio.play(); cardEl.classList.add('playing'); track('music_play', src); }
    else { nowAudio.pause(); cardEl.classList.remove('playing'); }
    return;
  }
  stopMusic();
  const a = new Audio(src); nowAudio = a; nowCard = cardEl;
  a.addEventListener('timeupdate', () => { if(a.duration) cardEl.querySelector('.bar i').style.width = (a.currentTime/a.duration*100)+'%'; });
  a.addEventListener('ended', () => { if(nowAudio === a) stopMusic(); });
  a.addEventListener('error', () => { if(nowAudio === a){ stopMusic(); toast("⚠️ Can't play this file. Check the path (music/name.mp3)"); } });
  a.play().then(() => { if(nowAudio === a){ cardEl.classList.add('playing'); track('music_play', src); } })
          .catch(() => { if(nowAudio === a){ stopMusic(); toast("⚠️ Can't play this file. Check the path (music/name.mp3)"); } });
}
