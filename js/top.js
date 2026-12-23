/* Tablets and phones: once the header has scrolled away it comes back as a slim bar that stays at the top.
   Every screen: after a long scroll a small arrow goes back up. */
(()=>{
const nav=document.querySelector('.nav'), up=document.getElementById('up'), over=document.querySelector('.over'), small=matchMedia('(max-width:1180px),(pointer:coarse)'), still=matchMedia('(prefers-reduced-motion:reduce)');
const room=document.createElement('div');room.hidden=true;nav.after(room); // keeps the header's place while the bar is loose
const B=document.body;let stuck=false,H=0;
const set=v=>{
  if(v===stuck)return;if(v){H=nav.offsetHeight;room.style.height=H+'px'}
  stuck=v;room.hidden=!v;B.classList.toggle('stuck',v);
};
const look=()=>{
  if(B.classList.contains('lock'))return;
  const y=scrollY;
  if(!small.matches)set(false);else if(!stuck&&y>nav.offsetHeight+4)set(true);else if(stuck&&y<=4)set(false);
  B.classList.toggle('pinned',stuck&&over.offsetHeight>0&&over.getBoundingClientRect().top<=62);
  up.classList.toggle('on',y>Math.max(700,innerHeight)&&B.dataset.v!=='reservations');
};
addEventListener('scroll',look,{passive:true});addEventListener('resize',()=>{set(false);look()});addEventListener('hashchange',()=>requestAnimationFrame(look));
up.addEventListener('click',()=>scrollTo({top:0,behavior:still.matches?'auto':'smooth'}));
// choosing a section from the fixed row brings the top of its frame back into view
over.addEventListener('click',e=>{
  if(!stuck||!e.target.closest('[data-sec]'))return;
  const f=document.getElementById('frame-food').getBoundingClientRect().top, edge=56+over.offsetHeight+8;
  if(f<edge-4)scrollTo({top:scrollY+f-edge,behavior:still.matches?'auto':'smooth'});
});
look();
})();
