{
const $=i=>document.getElementById(i), all=q=>[...document.querySelectorAll(q)], body=document.body;

/* menus */
const MENUS={food:FOOD}, at={food:0};
let lang='en';try{lang=localStorage.getItem('menu-lang')==='ro'?'ro':'en'}catch{}
const NOTE={
  en:['Some of our dishes may contain allergens. If you are allergic or intolerant to an ingredient, please check the ingredient list or ask our staff before ordering.','Allergens: eggs, milk, fish, crustaceans, molluscs, peanuts, nuts, sesame seeds, cereals containing gluten, soy, celery, mustard, lupin, sulphur dioxide and sulphites (above 10 ppm).','Allergens and nutrition for every dish'],
  ro:['Unele produse din meniul nostru pot contine alergeni. Daca sunteti intolerant sau alergic la un ingredient, consultati lista de ingrediente sau intrebati personalul inainte de a comanda.','Alergeni: oua, lapte, peste, crustacee, moluste, arahide, nuci, seminte de susan, cereale care contin gluten, soia, telina, mustar, lupin, dioxid de sulf si sulfiti (peste 10 ppm).','Alergeni si valori nutritionale pentru fiecare preparat']};
// Splits a section into as many pages as the frame needs, sharing the dishes out evenly.
const pg={food:0}, cuts={food:[]};
const dish=([n,r,e,g,p])=>{const x=[lang==='ro'?r:e,g.replace(' ','\u00a0')].filter(Boolean).join(', ');return `<li><h3>${n}</h3> <b>${p} lei</b>${x?`<p>${x}</p>`:''}</li>`};
const title=s=>s[lang==='ro'?0:1];
const split=(key,s)=>{
  const box=$('list-'+key), n=s[2].length;
  $('title-'+key).textContent=title(s);
  box.innerHTML=`<ul>${s[2].map(dish).join('')}</ul>`;
  const ul=box.querySelector('ul'), room=box.clientHeight;
  if(room<=0)return [[0,n]];
  const gap=innerWidth>700?17:20, hs=[...ul.children].map(l=>l.getBoundingClientRect().height+gap);
  for(let k=1;k<=n;k++){
    const c=Array.from({length:k},(_,i)=>[Math.round(i*n/k),Math.round((i+1)*n/k)]);
    if(c.every(([x,y])=>hs.slice(x,y).reduce((t,v)=>t+v,0)<=room))return c;
  }
  return hs.map((_,i)=>[i,i+1]);
};
const draw=(key,dir)=>{
  const d=MENUS[key], s=d[at[key]], c=cuts[key]=split(key,s);
  pg[key]=pg[key]<0?c.length-1:Math.min(pg[key],c.length-1);
  const ul=$('list-'+key).querySelector('ul'), [x,y]=c[pg[key]];
  ul.innerHTML=s[2].slice(x,y).map(dish).join('');
  if(dir){ul.style.setProperty('--dir',dir);ul.classList.add('in')}
  $('page-'+key).textContent=c.length>1?`${pg[key]+1} / ${c.length}`:'';
  const nav=$('secs-'+key);
  if(!nav.children.length||nav.dataset.l!==lang){nav.dataset.l=lang;nav.innerHTML=d.map((s,n)=>`<button type="button" data-sec="${n}">${title(s)}</button>`).join('')}
  [...nav.children].forEach((b,n)=>b.setAttribute('aria-pressed',n===at[key]));
  const on=nav.children[at[key]];nav.scrollTo({left:on.offsetLeft-nav.offsetLeft-(nav.clientWidth-on.offsetWidth)/2,behavior:dir?'smooth':'auto'});
};
// Next page; after the last one, the next section. Before the first, the end of the section before.
const step=(key,by)=>{
  const n=MENUS[key].length;pg[key]+=by;
  if(pg[key]>=cuts[key].length){at[key]=(at[key]+1)%n;pg[key]=0}
  else if(pg[key]<0)at[key]=(at[key]+n-1)%n;
  draw(key,by);
};
const drawAll=()=>{
  draw('food');
  const n=NOTE[lang];$('allergy').innerHTML=`<p>${n[0]}</p><p>${n[1]}</p><a href="#nutrition">${n[2]}</a>`;
};
all('[data-menu]').forEach(f=>f.addEventListener('click',e=>{
  const key=f.dataset.menu, s=e.target.closest('[data-sec]'), a=e.target.closest('[data-step]');
  if(s){const to=+s.dataset.sec,dir=to<at[key]?-1:1;at[key]=to;pg[key]=0;draw(key,dir)}
  if(a)step(key,+a.dataset.step);
}));
addEventListener('keydown',e=>{
  const v=document.querySelector('.fview:not([hidden]) .frame');
  if(v&&!panel.classList.contains('open')&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))step(v.dataset.menu,e.key==='ArrowRight'?1:-1);
});
all('.frame').forEach(f=>{let x=0,y=0;
  f.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  f.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>2*Math.abs(dy))step(f.dataset.menu,dx<0?1:-1)},{passive:true});
});
let wide=innerWidth,wait;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{if(innerWidth!==wide){wide=innerWidth;drawAll();if(body.dataset.v==='nutrition')drawNut()}},150)});
document.fonts.ready.then(()=>{drawAll();if(body.dataset.v==='nutrition')drawNut()});


/* allergens and nutrition */
const NUT={
  en:['Allergens and nutrition','Tap a dish for its ingredients and nutrition. Underlined ingredients contain allergens. Ingredients marked * come from frozen products. E is the number of additives in the dish. Nutrition values are per 100 g. Ingredients are listed in Romanian. If you have an allergy, please tell our staff before you order.'],
  ro:['Alergeni si valori nutritionale','Atingeti un preparat pentru ingrediente si valori nutritionale. Ingredientele subliniate contin alergeni. Ingredientele marcate cu * provin din produse congelate. E este numarul de aditivi din preparat. Valorile nutritionale sunt pentru 100 g. Daca aveti o alergie, anuntati personalul inainte de a comanda.']};
const drawNut=()=>{
  const l=lang==='ro'?0:1;
  $('nut-h').textContent=NUT[lang][0];$('nut-p').textContent=NUT[lang][1];
  $('nut-secs').innerHTML=NUTRITION.map((s,i)=>`<button type="button" data-n="${i}">${s[l]}</button>`).join('');
  $('nut-list').innerHTML=NUTRITION.map((s,i)=>`<section class="nsec" id="nut-${i}"><h2>${s[l]}</h2><div class="nd">${s[2].map(d=>nutritionDish(d,l)).join('')}</div></section>`).join('');
};
document.querySelector('.nut').addEventListener('click',e=>{
  const b=e.target.closest('[data-n]');
  if(b)$('nut-'+b.dataset.n).scrollIntoView();
});

/* reservations */
const pad=n=>String(n).padStart(2,'0'), iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`, now=new Date(), date=$('r-date');
const next=new Date(now);next.setDate(now.getDate()+1);date.min=iso(now);date.value=iso(next); // offers tomorrow first
const radios=(name,list,on)=>list.map(([v,t,say])=>`<label><input type="radio" name="${name}" value="${v}" aria-label="${say}" required${v===on?' checked':''}><span aria-hidden="true">${t}</span></label>`).join('');
$('r-guests').innerHTML=radios('guests',[1,2,3,4,5,6,7,8].map(n=>[String(n),n===8?'8+':n,n===8?'8+':n]),'2');
$('slots').innerHTML=radios('time',Array.from({length:11},(_,i)=>[11+i+':00',11+i+':00',11+i+':00']),'20:00'); // open 11 to 22, last table 21:00
const chosen=()=>{const [y,m,d]=date.value.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString(lang==='ro'?'ro-RO':'en-GB',{weekday:'long',day:'numeric',month:'long'}).normalize('NFD').replace(/[\u0300-\u036f,]/g,'').replace(/^./,c=>c.toUpperCase())};
const dayText=()=>{
  $('day').textContent=date.value?chosen():lang==='ro'?'Alege o zi':'Choose a day';
  const today=date.value===iso(new Date()), h=new Date().getHours();
  all('#slots input').forEach(i=>{i.disabled=today&&parseInt(i.value)<=h;if(i.disabled)i.checked=false}); // hours already gone today
};
date.addEventListener('input',dayText);dayText();
date.addEventListener('click',()=>{try{date.showPicker()}catch(e){}});
$('book').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.querySelector('[name=guests]:checked').value, box=$('thanks'), h=box.querySelector('h2');
  h.textContent=(lang==='ro'?'Multumim, ':'Thank you, ')+$('r-name').value.trim();
  const hour=document.querySelector('[name=time]:checked').value;
  box.querySelector('p').textContent=lang==='ro'?`O masa pentru ${n==='1'?'o persoana':n==='8'?'8 sau mai multe persoane':n+' persoane'}, ${chosen().toLowerCase()}, ora ${hour}.`:`A table for ${n==='8'?'8 or more':n}, ${chosen()} at ${hour}.`;
  e.target.hidden=true;box.hidden=false;h.focus({preventScroll:true});scrollTo({top:0,behavior:'smooth'});
});
$('again').addEventListener('click',()=>{$('book').hidden=false;$('thanks').hidden=true;$('bk-h').focus({preventScroll:true})});

/* pages */
const views=all('[data-view]'), names=views.map(v=>v.dataset.view);
// phone buttons: not where the page already offers them, and on the home page only after its own buttons
const tabs=()=>{const n=body.dataset.v;document.querySelector('.tabs').hidden=['reservations','menu','nutrition','contact','story'].includes(n)||(n==='home'&&scrollY<620)};
addEventListener('scroll',tabs,{passive:true});
// the menu's bird frame is fetched and unpacked early, so it is there when the page opens
const big=matchMedia('(min-width:701px)'), tab=matchMedia('(pointer:coarse)').matches, art=new Image();
// tablets and computers: a real picture inside the frame. Tablets get a lighter copy; if a file does not arrive or cannot be unpacked, the next one is tried
const files=tab?['frame-tablet.webp','frame-tablet.webp?again','frame.png','frame.png?again']:['frame.webp','frame.webp?again','frame.png'];let nth=0;
const other=()=>{if(++nth<files.length)setTimeout(()=>{art.src='img/'+files[nth]},nth*400)};
const hang=()=>{if(big.matches&&!art.isConnected){art.alt='';art.className='art-f';art.onerror=other;art.src='img/'+files[nth];document.getElementById('frame-food').prepend(art)}};
hang();big.addEventListener('change',hang);if(!big.matches)art.src='img/frame-phone.webp';
// opening the menu, or coming back to the tab or a connection, gives a frame that failed another chance
const recheck=()=>{if(art.isConnected&&art.complete&&!art.naturalWidth){nth=0;art.src='img/'+files[0]+'?'+Date.now()}};
['hashchange','online','pageshow'].forEach(e=>addEventListener(e,recheck));document.addEventListener('visibilitychange',recheck);
const ready=art.decode().catch(()=>{});
const show=first=>{
  const h=location.hash.slice(1).replace(/^food$/,'menu'), n=names.includes(h)?h:'home';
  views.forEach(v=>v.hidden=v.dataset.view!==n);
  all('[data-only]').forEach(e=>e.style.display=e.dataset.only===n?'':'none');
  all('.nav a,#menu-panel a').forEach(a=>a.getAttribute('href')==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  body.dataset.v=n;
  body.classList.toggle('olive',n==='menu'||n==='nutrition');
  drawAll();if(n==='nutrition')drawNut();
  tabs();
  if(!first){scrollTo(0,0);tabs();document.querySelector(`[data-view="${n}"] h1`).focus({preventScroll:true})}
};
addEventListener('hashchange',()=>show());show(true);

/* letters: [text, left %, top %] */
const PLAY={
  table:[['A',49,12,'O'],['Table',49,24.5,'masa'],['Full',13.5,43,'plina'],['of',85.5,43,'de'],['S',11.2,78,'P'],['T',23.2,62.5,'O'],['o',36.1,78,'V'],['r',48.9,93.5,'E'],['i',61.8,78,'S'],['e',74.7,62.5,'T'],['s',86.8,78,'I']]
};
all('[data-play]').forEach(box=>box.innerHTML=PLAY[box.dataset.play].map(([t,l,y,r])=>`<span aria-hidden="true" data-ro="${r}" style="--l:${l};--t:${y}">${t}</span>`).join(''));

/* two languages: the fixed texts are swapped in place, the menu and the allergen list redraw themselves */
const LIVE='#list-food,#title-food,#page-food,#secs-food,#allergy,#sheets,#nut-list,#nut-secs,.nh,#day,#thanks h2,#thanks p:first-of-type,#slots,#r-guests,.tongue,[data-ro]';
const fixed=[];
all('#site,#menu-panel,#loader').forEach(root=>{
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  for(let n;n=w.nextNode();){const s=n.data.trim().replace(/\s+/g,' ');if(s&&WORDS[s]&&!n.parentElement.closest(LIVE))fixed.push(l=>n.data=l==='ro'?WORDS[s]:s)}
  root.querySelectorAll('[aria-label],[alt],[title]').forEach(e=>['aria-label','alt','title'].forEach(a=>{const s=e.getAttribute(a);if(s&&WORDS[s])fixed.push(l=>e.setAttribute(a,l==='ro'?WORDS[s]:s))}));
});
all('[data-ro]').forEach(e=>{const s=e.textContent;fixed.push(l=>e.textContent=l==='ro'?e.dataset.ro:s)});
const speak=(l,first)=>{
  lang=l;document.documentElement.lang=l;try{if(!first)localStorage.setItem('menu-lang',l)}catch{}
  if(l==='ro'||!first)fixed.forEach(f=>f(l));
  all('.tongue button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));dayText();
  if(!first){drawAll();if(body.dataset.v==='nutrition')drawNut()}
};
document.querySelector('.tongue').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b&&b.dataset.l!==lang)speak(b.dataset.l)});
speak(lang,true);

/* phone menu */
const panel=$('menu-panel');
const set=(v,back)=>{panel.classList.toggle('open',v);$('open').setAttribute('aria-expanded',v);body.classList.toggle('lock',v);$('site').inert=v;if(v)$('close').focus();else if(back)$('open').focus()};
$('open').addEventListener('click',()=>set(true));$('close').addEventListener('click',()=>set(false,true));
panel.addEventListener('click',e=>{ // the light blue line draws under the choice, then the page opens
  const a=e.target.closest('a');if(!a)return;e.preventDefault();const nav=a.parentNode;if(nav.classList.contains('go'))return;
  nav.classList.add('go');a.classList.add('pick');
  const pause=ms=>new Promise(r=>setTimeout(r,ms));
  Promise.all([pause(420),a.hash==='#menu'?Promise.race([ready,pause(2500)]):0]).then(()=>{set(false);if(a.hash===location.hash)scrollTo(0,0);else location.hash=a.hash;setTimeout(()=>{nav.classList.remove('go');a.classList.remove('pick')},700)});
});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(panel.classList.contains('open'))set(false,true);else if(!$('loader').hidden)leave()}});

/* intro: the letter grid, with the name inked letter by letter */
const loader=$('loader'), N=11; let timers=[];
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const leave=()=>{timers.forEach(clearTimeout);timers=[];loader.classList.add('out');body.classList.remove('lock');later(()=>loader.hidden=true,1100)};
const intro=()=>{
  timers.forEach(clearTimeout);timers=[];loader.hidden=false;loader.classList.remove('done','out');body.classList.add('lock');
  const w=innerWidth,h=innerHeight,s=Math.max(30,Math.min(h*.073,w*.095))/95,tw=475*s,th=1121.81*s,ox=w/2-320.5*s,oy=h/2-553*s,max=Math.hypot(w,h)/2;
  const uses=Array.from({length:N},(_,i)=>`<use href="#L${i}"/>`).join('');let out='',top='';
  for(let r=-Math.ceil(oy/th)-1;r<=Math.ceil((h-oy)/th);r++)for(let c=-Math.ceil((ox+320*s)/tw)-1;c<=Math.ceil((w-ox)/tw)+1;c++){
    const x=ox+c*tw,y=oy+r*th,me=!r&&!c,d=Math.hypot(x+320*s-w/2,(y+553*s-h/2)*.6)/max,tr=`transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})"`;
    if(me)top=`<g class="h" ${tr}>${uses}</g>`;
    out+=`<g class="f${me?' c':''}" style="--d:${(d*.7).toFixed(2)}s;--d2:${(d*.6).toFixed(2)}s" ${tr}>${uses}</g>`;
  }
  $('grid').innerHTML=out+top;
  all('#grid .h use').forEach((u,i)=>later(()=>u.classList.add('on'),500+i*170));
  later(()=>loader.classList.add('done'),2700);later(leave,4000);
};
loader.addEventListener('click',leave);$('replay').addEventListener('click',intro);
// it plays on every visit to the home page and on every reload of any page; a direct link to a page (the menu QR code, for example) opens at once
if(document.documentElement.classList.contains('wait')){history.scrollRestoration='manual';scrollTo(0,0);intro();document.documentElement.classList.remove('wait')}
}
