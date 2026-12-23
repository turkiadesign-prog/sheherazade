/* Opening film behind the logo. The still first frame is there at once; the film fades in over it when it can play.
   Phones held upright get their own vertical cut. No film for people who asked for less motion or to save data. */
(()=>{
const box=document.getElementById('hero'), v=box.querySelector('video'), hold=document.getElementById('hold');
const tall=matchMedia('(max-width:700px) and (orientation:portrait)'), calm=matchMedia('(prefers-reduced-motion:reduce)');
let seen=false,stopped=false;
const file=()=>'video/'+(tall.matches?'hero-phone':'hero')+'.mp4';
const run=()=>{
  if(calm.matches||navigator.connection?.saveData){v.pause();box.classList.remove('on');hold.hidden=true;return}
  if(v.getAttribute('src')!==file()){box.classList.remove('on');v.setAttribute('src',file())}
  if(seen&&!stopped)v.play().catch(()=>{});else v.pause();
};
v.muted=true;v.addEventListener('playing',()=>{box.classList.add('on');hold.hidden=false});
hold.addEventListener('click',()=>{stopped=!stopped;hold.setAttribute('aria-pressed',stopped);run()});
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen||v.src)run()}).observe(box);
[tall,calm].forEach(m=>m.addEventListener('change',()=>{if(seen)run()}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&seen)run()});
})();
