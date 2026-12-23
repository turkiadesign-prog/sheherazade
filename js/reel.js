/* The photo galleries glide to the left without an end. Swipe or drag them, use the arrow keys, or tap once to pause and again to go on.
   One speed is eased all the time, so the strip never starts, stops or changes direction suddenly. */
document.querySelectorAll('.reel').forEach(reel=>{
const film=reel.firstElementChild, off=matchMedia('(prefers-reduced-motion:reduce)'), GLIDE=60; // pixels a second
[...film.children].forEach(f=>{const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');film.append(c)}); // a second copy, so the end runs into the beginning
let x=0,v=0,half=0,last=0,raf=0,seen=false,stopped=false,drag=null;
const size=()=>half=film.scrollWidth/2;
const put=()=>{if(half)x=((x%half)+half)%half;film.style.transform=`translate3d(${-x}px,0,0)`};
const tick=now=>{
  if(!seen){raf=0;last=0;return}
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  if(!drag){const want=stopped||off.matches?0:GLIDE;v+=(want-v)*(1-Math.exp(-dt*(Math.abs(v)>GLIDE*1.5?2.4:3.2)));if(Math.abs(v)>.05){x+=v*dt;put()}}
  raf=requestAnimationFrame(tick);
};
reel.addEventListener('pointerdown',e=>{if(e.button)return;drag={id:e.pointerId,from:e.clientX,x:e.clientX,t:e.timeStamp,moved:false};v=0});
reel.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.moved){if(Math.abs(e.clientX-drag.from)<5)return;drag.moved=true;drag.x=e.clientX;reel.classList.add('drag');reel.setPointerCapture(e.pointerId)}
  const by=drag.x-e.clientX, dt=Math.max(1,e.timeStamp-drag.t)/1000;x+=by;v=v*.6+Math.max(-3000,Math.min(3000,by/dt))*.4;drag.x=e.clientX;drag.t=e.timeStamp;put();
});
const drop=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.moved&&e.type==='pointerup')stopped=!stopped;else if(drag.moved)stopped=false;
  if(e.timeStamp-drag.t>90)v=0;drag=null;reel.classList.remove('drag');
};
['pointerup','pointercancel'].forEach(n=>reel.addEventListener(n,drop));
reel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();v=e.key==='ArrowRight'?900:-900}else if(e.key===' '){e.preventDefault();stopped=!stopped}});
reel.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x+=e.deltaX;put()}},{passive:false});
new ResizeObserver(()=>{size();put()}).observe(film);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){size();if(!raf)raf=requestAnimationFrame(tick)}},{rootMargin:'100px 0px'}).observe(reel);
});
